// Helpers for the waiting list Worker. Kept out of index.js, because the Workers runtime
// accepts only request handlers as named exports of the main file.

// Change NOTICE_VERSION whenever the wording next to the form changes, so each sign-up
// records which wording the person saw.
export const NOTICE_VERSION = "2026-12-07";

const MAX_EMAIL_LENGTH = 254;
// Something@something.something, with no spaces. The browser checks the format too.
const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function redirect(site, path) {
  return new Response(null, { status: 303, headers: { Location: site + path } });
}

export function normalizeEmail(value) {
  return String(value ?? "").trim().toLowerCase();
}

export function isValidEmail(email) {
  return email.length > 0 && email.length <= MAX_EMAIL_LENGTH && EMAIL_FORMAT.test(email);
}
