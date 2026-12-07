// Unit tests for the waiting list Worker. Only example.com addresses.
import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";
import { NOTICE_VERSION, isValidEmail, normalizeEmail } from "../src/lib.js";

// A stand-in for D1 that keeps rows in memory and behaves like the real INSERT ... ON CONFLICT DO NOTHING.
function fakeDb() {
  const rows = new Map();
  return {
    rows,
    prepare(sql) {
      assert.match(sql, /INSERT INTO signups/);
      return {
        bind(email, createdAt, notice) {
          return {
            async run() {
              if (!rows.has(email)) rows.set(email, { email, created_at: createdAt, notice_version: notice });
            },
          };
        },
      };
    },
  };
}

const env = (db) => ({ DB: db, SITE_ORIGIN: "https://fise.tech", ALLOWED_ORIGINS: "https://fise.tech" });

function post(fields, { origin = "https://fise.tech", path = "/join" } = {}) {
  const headers = { "Content-Type": "application/x-www-form-urlencoded" };
  if (origin) headers.Origin = origin;
  return new Request("https://fise-waitlist.example.workers.dev" + path, {
    method: "POST",
    headers,
    body: new URLSearchParams(fields).toString(),
  });
}

test("saves a new address and sends the person to the joined page", async () => {
  const db = fakeDb();
  const res = await worker.fetch(post({ email: "person@example.com", website: "" }), env(db));
  assert.equal(res.status, 303);
  assert.equal(res.headers.get("Location"), "https://fise.tech/consentauth/joined/");
  const row = db.rows.get("person@example.com");
  assert.equal(row.notice_version, NOTICE_VERSION);
  assert.ok(!Number.isNaN(Date.parse(row.created_at)));
  assert.deepEqual(Object.keys(row).sort(), ["created_at", "email", "notice_version"]);
});

test("stores the address trimmed and in lower case", async () => {
  const db = fakeDb();
  await worker.fetch(post({ email: "  Person@Example.COM " }), env(db));
  assert.ok(db.rows.has("person@example.com"));
});

test("joining twice keeps one row and shows the same page", async () => {
  const db = fakeDb();
  await worker.fetch(post({ email: "person@example.com" }), env(db));
  const first = db.rows.get("person@example.com").created_at;
  const res = await worker.fetch(post({ email: "PERSON@example.com" }), env(db));
  assert.equal(res.headers.get("Location"), "https://fise.tech/consentauth/joined/");
  assert.equal(db.rows.size, 1);
  assert.equal(db.rows.get("person@example.com").created_at, first);
});

test("a filled-in hidden field saves nothing but shows the joined page", async () => {
  const db = fakeDb();
  const res = await worker.fetch(post({ email: "bot@example.com", website: "https://example.com" }), env(db));
  assert.equal(res.status, 303);
  assert.equal(res.headers.get("Location"), "https://fise.tech/consentauth/joined/");
  assert.equal(db.rows.size, 0);
});

test("a bad address goes to the error page and saves nothing", async () => {
  for (const email of ["", "not-an-email", "a@b", "two words@example.com", "a".repeat(250) + "@example.com"]) {
    const db = fakeDb();
    const res = await worker.fetch(post({ email }), env(db));
    assert.equal(res.headers.get("Location"), "https://fise.tech/consentauth/join-error/", email);
    assert.equal(db.rows.size, 0);
  }
});

test("posts from other sites, or with no origin, are refused", async () => {
  for (const origin of ["https://example.com", "https://fise.tech.example.com", null]) {
    const db = fakeDb();
    const res = await worker.fetch(post({ email: "person@example.com" }, { origin }), env(db));
    assert.equal(res.status, 403, String(origin));
    assert.equal(db.rows.size, 0);
  }
});

test("only POST /join is answered", async () => {
  const db = fakeDb();
  assert.equal((await worker.fetch(new Request("https://w.example.workers.dev/join"), env(db))).status, 405);
  assert.equal((await worker.fetch(new Request("https://w.example.workers.dev/"), env(db))).status, 404);
  assert.equal((await worker.fetch(post({ email: "person@example.com" }, { path: "/list" }), env(db))).status, 404);
  assert.equal(db.rows.size, 0);
});

test("responses set no cookie", async () => {
  const res = await worker.fetch(post({ email: "person@example.com" }), env(fakeDb()));
  assert.equal(res.headers.get("Set-Cookie"), null);
});

test("email checks", () => {
  assert.equal(normalizeEmail(" A@Example.com "), "a@example.com");
  assert.ok(isValidEmail("a@example.com"));
  assert.ok(!isValidEmail("a@example"));
});
