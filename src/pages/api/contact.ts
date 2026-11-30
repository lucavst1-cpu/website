/**
 * POST /api/contact
 *
 * The brief forbids a form that appears to submit and does nothing, so this endpoint
 * has one rule above all others: if the submission is not stored, the caller is told
 * so. It never returns success for something it did not save.
 *
 * Order of work matters. The record is written first, then the notification is sent.
 * Email is best effort: a failing mail provider must never lose somebody's enquiry.
 */

import type { APIRoute } from "astro";
// Astro 7 removed locals.runtime.env. Bindings come from the worker runtime directly.
import { env } from "cloudflare:workers";
import { parse, messages } from "../../lib/submission";
import { CONSENT_TEXT, CONSENT_VERSION, RETENTION_MONTHS } from "../../lib/consent";

export const prerender = false;

type Env = typeof env;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });

/**
 * A browser posting the form without JavaScript expects a page, not JSON. It gets a
 * redirect back to the contact section with the outcome in the query string, so the
 * form still works with scripting off instead of dumping JSON at the visitor.
 */
const wantsHtml = (request: Request) =>
  (request.headers.get("accept") || "").includes("text/html");

const redirect = (to: string) =>
  new Response(null, { status: 303, headers: { location: to } });

async function readBody(request: Request): Promise<Record<string, unknown>> {
  const type = request.headers.get("content-type") || "";
  if (type.includes("application/json")) {
    return (await request.json().catch(() => ({}))) as Record<string, unknown>;
  }
  const form = await request.formData();
  return Object.fromEntries(form.entries());
}

/** Cloudflare Turnstile. Privacy-preserving, and it does not profile the visitor. */
async function passesTurnstile(secret: string, token: string): Promise<boolean> {
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ secret, response: token }),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

/**
 * Brevo, which is French and therefore keeps the mail inside the EU. Swapping provider
 * means changing this one function and the name in the privacy notice.
 */
async function sendMail(env: Env, subject: string, to: string, text: string) {
  if (!env.BREVO_API_KEY || !env.MAIL_FROM) return;
  await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": env.BREVO_API_KEY,
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      sender: { email: env.MAIL_FROM, name: "Cool Down" },
      to: [{ email: to }],
      subject,
      textContent: text,
    }),
  });
}

export const POST: APIRoute = async ({ request }) => {
  const raw = await readBody(request);
  const { value, errors } = parse(raw);
  // A no-JavaScript submit must come back to the page it was sent from.
  const base = value.locale === "nl" ? "/nl/" : "/";

  if (Object.keys(errors).length) {
    if (wantsHtml(request)) return redirect(`${base}?sent=invalid#contact`);
    return json({ ok: false, errors }, 400);
  }

  if (env.TURNSTILE_SECRET) {
    const token = typeof raw["cf-turnstile-response"] === "string" ? raw["cf-turnstile-response"] : "";
    if (!(await passesTurnstile(env.TURNSTILE_SECRET, token))) {
      if (wantsHtml(request)) return redirect(`${base}?sent=invalid#contact`);
      return json({ ok: false, errors: { consent: messages(value.locale).turnstile } }, 400);
    }
  }

  // No database means no record. Say so rather than thanking somebody for nothing.
  if (!env.DB) {
    console.error("contact: D1 binding DB is missing, submission not stored");
    if (wantsHtml(request)) return redirect(`${base}?sent=failed#contact`);
    return json(
      {
        ok: false,
        error:
          "We could not save your message. Nothing was recorded. Please email us directly instead.",
      },
      503
    );
  }

  const now = new Date();
  const id = crypto.randomUUID();
  const consentText = CONSENT_TEXT[value.locale] ?? CONSENT_TEXT.en;

  try {
    await env.DB.prepare(
      `INSERT INTO submissions
         (id, created_at, kind, name, organisation, role, email, message, locale,
          consent, consent_version, consent_text)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`
    )
      .bind(
        id,
        now.toISOString(),
        value.kind,
        value.name,
        value.organisation,
        value.role || null,
        value.email,
        value.message || null,
        value.locale,
        CONSENT_VERSION,
        consentText
      )
      .run();
  } catch (err) {
    console.error("contact: insert failed", err);
    if (wantsHtml(request)) return redirect(`${base}?sent=failed#contact`);
    return json(
      {
        ok: false,
        error:
          "We could not save your message. Nothing was recorded. Please email us directly instead.",
      },
      500
    );
  }

  /**
   * Retention, enforced rather than promised (D28). Running it here costs one cheap
   * delete per submission and needs no scheduled worker, so the 24 month limit in the
   * privacy notice is something the code actually does.
   */
  try {
    const cutoff = new Date(now);
    cutoff.setMonth(cutoff.getMonth() - RETENTION_MONTHS);
    await env.DB.prepare(`DELETE FROM submissions WHERE created_at < ?`)
      .bind(cutoff.toISOString())
      .run();
  } catch (err) {
    console.error("contact: retention sweep failed", err);
  }

  // Best effort from here. The enquiry is already safe.
  const kindLabel = { site: "a site to measure", data: "data or expertise", other: "something else" }[
    value.kind
  ];

  if (env.MAIL_TO) {
    await sendMail(
      env,
      `Pilot partner enquiry: ${value.organisation}`,
      env.MAIL_TO,
      [
        `${value.name}, ${value.role || "role not given"} at ${value.organisation}`,
        `Brings: ${kindLabel}`,
        `Email: ${value.email}`,
        "",
        value.message || "(no message)",
        "",
        `Received ${now.toISOString()} · record ${id}`,
      ].join("\n")
    ).catch((err) => console.error("contact: notification failed", err));
  }

  await sendMail(
    env,
    "We have your message",
    value.email,
    [
      `Thank you for getting in touch about a pilot partnership.`,
      ``,
      `Someone from the team will reply to you directly. We have stored your name,`,
      `organisation, role and email address for that purpose only, in the EU, and we`,
      `will delete them on request or after ${RETENTION_MONTHS} months.`,
      ``,
      `Cool Down`,
    ].join("\n")
  ).catch((err) => console.error("contact: confirmation failed", err));

  if (wantsHtml(request)) return redirect(`${base}?sent=ok#contact`);
  return json({ ok: true, id });
};

export const ALL: APIRoute = () =>
  json({ ok: false, error: "Use POST." }, 405);
