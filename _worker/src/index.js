// The ConsentAuth waiting list.
// The form on https://fise.tech/consentauth/ posts here. This Worker saves the email address
// in the D1 database and sends the person back to fise.tech.
// It keeps no IP address and sets no cookie.

import { NOTICE_VERSION, isValidEmail, normalizeEmail, redirect } from "./lib.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const site = env.SITE_ORIGIN; // https://fise.tech
    const allowedOrigins = String(env.ALLOWED_ORIGINS ?? site).split(",").map((o) => o.trim());

    if (url.pathname !== "/join") {
      return new Response("Not found", { status: 404 });
    }
    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
    }
    // Only the form on fise.tech may post here. Browsers send the page's origin with a form post.
    if (!allowedOrigins.includes(request.headers.get("Origin") ?? "")) {
      return new Response("Forbidden", { status: 403 });
    }

    let form;
    try {
      form = await request.formData();
    } catch {
      return redirect(site, "/consentauth/join-error/");
    }

    // A field people never see. Bots that fill in every field get the normal
    // "You are on the list" page, so they learn nothing, but nothing is saved.
    if (String(form.get("website") ?? "") !== "") {
      return redirect(site, "/consentauth/joined/");
    }

    const email = normalizeEmail(form.get("email"));
    if (!isValidEmail(email)) {
      return redirect(site, "/consentauth/join-error/");
    }

    // One row per address. Joining again changes nothing and shows the same page,
    // so the form does not reveal who is already on the list.
    await env.DB.prepare(
      "INSERT INTO signups (email, created_at, notice_version) VALUES (?1, ?2, ?3) ON CONFLICT(email) DO NOTHING"
    )
      .bind(email, new Date().toISOString(), NOTICE_VERSION)
      .run();

    return redirect(site, "/consentauth/joined/");
  },
};
