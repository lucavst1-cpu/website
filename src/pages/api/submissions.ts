/**
 * GET /api/submissions
 *
 * Reading the enquiries. This holds other people's personal data, so there is no
 * public admin page anywhere in this project: a page that is only safe once somebody
 * remembers to configure access control is a breach waiting for a quiet week.
 *
 * Access is a bearer token set as a secret. For a browsable interface later, put
 * /admin behind Cloudflare Access rather than inventing a login here.
 *
 * ?format=csv returns a spreadsheet instead of JSON.
 */

import type { APIRoute } from "astro";
// Astro 7 removed locals.runtime.env. Bindings come from the worker runtime directly.
import { env } from "cloudflare:workers";

export const prerender = false;

const deny = () =>
  new Response(JSON.stringify({ ok: false, error: "Not authorised." }), {
    status: 401,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "www-authenticate": "Bearer",
    },
  });

/** Constant-time-ish compare, so the token cannot be guessed a character at a time. */
function same(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

const csvCell = (v: unknown) => {
  const s = v == null ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export const GET: APIRoute = async ({ request, url }) => {
  // No token configured means no access at all, never open access.
  if (!env.ADMIN_TOKEN) return deny();

  const header = request.headers.get("authorization") || "";
  const presented = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!presented || !same(presented, env.ADMIN_TOKEN)) return deny();

  if (!env.DB) {
    return new Response(JSON.stringify({ ok: false, error: "No database bound." }), {
      status: 503,
      headers: { "content-type": "application/json; charset=utf-8" },
    });
  }

  const { results } = await env.DB.prepare(
    `SELECT id, created_at, kind, name, organisation, role, email, message, locale,
            consent_version
       FROM submissions
      ORDER BY created_at DESC
      LIMIT 1000`
  ).all();

  if (url.searchParams.get("format") === "csv") {
    const cols = [
      "created_at", "kind", "name", "organisation", "role", "email", "message",
      "locale", "consent_version", "id",
    ];
    const body = [
      cols.join(","),
      ...(results as Record<string, unknown>[]).map((r) =>
        cols.map((c) => csvCell(r[c])).join(",")
      ),
    ].join("\n");

    return new Response(body, {
      headers: {
        "content-type": "text/csv; charset=utf-8",
        "content-disposition": 'attachment; filename="cooldown-submissions.csv"',
        "cache-control": "no-store",
      },
    });
  }

  return new Response(JSON.stringify({ ok: true, count: results.length, results }, null, 2), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
};
