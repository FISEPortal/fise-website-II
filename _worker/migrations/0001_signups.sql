-- The ConsentAuth waiting list: one row per email address. No IP address or other data.
-- notice_version: which wording the person saw next to the form (see NOTICE_VERSION in src/index.js).
CREATE TABLE IF NOT EXISTS signups (
  email TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  notice_version TEXT NOT NULL
);
