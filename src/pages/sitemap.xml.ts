/**
 * The sitemap, written by hand rather than by an integration.
 *
 * A handful of pages does not justify a dependency, and this way the hreflang pairs are
 * explicit: each entry declares both language versions of itself, which is what tells a
 * search engine that / and /nl/ are the same page rather than duplicates competing with
 * each other.
 *
 * Add a page to PAGES when one is added. Nothing in the build will notice if it is
 * forgotten.
 */

import type { APIRoute } from "astro";
import { LANGS, pathFor } from "../i18n";
import { PRIVACY_READY } from "../lib/org";

/** A page, as the path that follows the language prefix. "" is the home page. */
const PAGES: string[] = ["", ...(PRIVACY_READY ? ["privacy/"] : [])];

export const GET: APIRoute = ({ site }) => {
  const origin = site?.href.replace(/\/$/, "") ?? "";
  const today = new Date().toISOString().slice(0, 10);

  const urls: string[] = [];

  for (const page of PAGES) {
    // Every language version of a page lists every other version of the same page.
    const alternates = LANGS.map(
      (l) =>
        `      <xhtml:link rel="alternate" hreflang="${l}" href="${origin}${pathFor(l)}${page}" />`
    )
      .concat(
        `      <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${pathFor("en")}${page}" />`
      )
      .join("\n");

    for (const lang of LANGS) {
      urls.push(
        [
          "  <url>",
          `    <loc>${origin}${pathFor(lang)}${page}</loc>`,
          `    <lastmod>${today}</lastmod>`,
          alternates,
          "  </url>",
        ].join("\n")
      );
    }
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: { "content-type": "application/xml; charset=utf-8" },
  });
};
