#!/usr/bin/env bash
# Checks the HTTPS certificate and DNS of each host given as an argument.
# Prints one line per check. Exits 1 if anything needs attention.
# GitHub Pages renews a certificate about 30 days before it expires, so fewer
# than MIN_DAYS left means that the renewal is stuck.
set -uo pipefail

MIN_DAYS="${MIN_DAYS:-21}"
problems=0
problem() { echo "- PROBLEM: $*"; problems=$((problems + 1)); }

# HTTPS_PROXY is only set in some development environments, not on GitHub.
proxy=()
if [ -n "${HTTPS_PROXY:-}" ]; then p="${HTTPS_PROXY#*://}"; proxy=(-proxy "${p%/}"); fi

for host in "$@"; do
  # DNS, through a resolver that validates DNSSEC. Let's Encrypt validates it too.
  if ! dns=$(curl -fsS --retry 3 --max-time 20 "https://dns.google/resolve?name=$host&type=A"); then
    problem "$host: could not run the DNS check"
  elif [ "$(jq -r .Status <<<"$dns")" != 0 ]; then
    problem "$host: DNS lookup fails. $(jq -r '.Comment // "No details given"' <<<"$dns")"
  elif [ "$(jq '[.Answer[]? | select(.type == 1)] | length' <<<"$dns")" = 0 ]; then
    problem "$host: DNS has no address (A record)"
  else
    echo "- OK: $host: DNS resolves"
  fi

  # Certificate, with up to three attempts in case of a network fault.
  cert=""
  for attempt in 1 2 3; do
    tls=$(timeout 30 openssl s_client ${proxy[@]+"${proxy[@]}"} -connect "$host:443" \
      -servername "$host" -verify_hostname "$host" </dev/null 2>&1)
    cert=$(openssl x509 2>/dev/null <<<"$tls") && [ -n "$cert" ] && break
    [ "$attempt" = 3 ] || sleep 5
  done
  if [ -z "$cert" ]; then problem "$host: could not get a certificate"; continue; fi

  end=$(openssl x509 -noout -enddate <<<"$cert" | cut -d= -f2)
  days=$(( ($(date -d "$end" +%s) - $(date +%s)) / 86400 ))
  verify=$(grep -m1 -oE 'Verify return code: .*' <<<"$tls")
  if [ "$(date -d "$end" +%s)" -le "$(date +%s)" ]; then
    problem "$host: the certificate expired on $end"
  elif [ "$verify" != "Verify return code: 0 (ok)" ]; then
    problem "$host: browsers will reject the certificate. ${verify:-No verification result}"
  elif [ "$days" -lt "$MIN_DAYS" ]; then
    problem "$host: the certificate expires in $days days ($end) and has not been renewed"
  else
    echo "- OK: $host: certificate valid for $days more days"
  fi
done

[ "$problems" = 0 ]
