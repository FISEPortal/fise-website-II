# ConsentAuth waiting list (Cloudflare Worker)

The form on https://fise.tech/consentauth/ posts to this Worker. The Worker saves the email address in a Cloudflare D1 database called `fise-waitlist`, then sends the person to `/consentauth/joined/`, or to `/consentauth/join-error/` if the address is not valid. It keeps no IP address and sets no cookie. Its Cloudflare request logs are off (`observability` in `wrangler.toml`).

This folder starts with `_`, so GitHub Pages does not publish it.

## Spam protection
- **A hidden field** (`website`). People never see it. A request with that field filled in gets the normal page, but nothing is saved.
- **Origin check.** Only form posts from https://fise.tech are accepted.
- **Address check.** The address must look like an email address and be at most 254 characters.
- **One row per address.** Joining again changes nothing and shows the same page, so the form does not reveal who is on the list.

## Set up (once)
1. **Create a Cloudflare account** (Free plan).
2. **Open Workers & Pages** and note your `workers.dev` subdomain. In `consentauth/index.html`, the form's `action` must be `https://fise-waitlist.<that subdomain>.workers.dev/join`.
3. **Create the database.** In Storage & Databases, D1, create a database named `fise-waitlist`, then copy its database ID.
4. **Create an API token** (the key GitHub uses to deploy):
   1. In the Cloudflare dashboard, open **Manage account › Account API tokens** and select **Create token**.
   2. **Token name:** `GitHub deploy: fise-waitlist`.
   3. **Permissions:** add two rows, both under **Account**:
      - **Workers Scripts**, set to **Edit**;
      - **D1**, set to **Edit**.
      If the page offers a template, **Edit Cloudflare Workers** is fine, but check that **D1 › Edit** is in the list and add it if not.
   4. **Account:** this account only.
   5. **Expiry:** leave it as the default (no end date), or set one and make a new token when it ends.
   6. Select **Review token**, or **Continue to summary**, then **Create token**.
   7. **Copy the token now.** Cloudflare shows it only once. Paste it straight into GitHub (step 5), never into a chat or a file.
5. **Add the settings in GitHub.** In this repository, open Settings, Secrets and variables, Actions:
   - secret `CLOUDFLARE_API_TOKEN`: the token;
   - variable `CLOUDFLARE_ACCOUNT_ID`: the account ID, shown on the Workers & Pages overview;
   - variable `CLOUDFLARE_D1_DATABASE_ID`: the database ID.

When a change to `_worker/` reaches `main`, `.github/workflows/waiting-list.yml` runs the tests, creates the table if needed and deploys the Worker.

## See the list
In Cloudflare, open Storage & Databases, D1, `fise-waitlist`, Console, and run:

    SELECT email, created_at, notice_version FROM signups ORDER BY created_at;

## Opt-out or removal request
Run the following in the same console, with the person's address in lower case:

    DELETE FROM signups WHERE email = 'person@example.com';

## Changing the wording next to the form
Change `NOTICE_VERSION` in `src/lib.js` in the same PR, so each sign-up records which wording the person saw.

## Tests
    npm ci
    npm test
