/**
 * robots.txt as an endpoint, so the sitemap line carries the real domain as soon as
 * one is set rather than a placeholder somebody has to remember to change.
 *
 * /api/ is disallowed. Nothing there is useful to a crawler, and the submissions
 * endpoint should not appear in anybody's index even though it refuses them.
 */

import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const origin = site?.href.replace(/\/$/, "") ?? "";

  const body = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
    origin ? `Sitemap: ${origin}/sitemap.xml` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return new Response(body + "\n", {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
};
