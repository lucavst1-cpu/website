/**
 * Who the data controllers are (D30), in one place.
 *
 * The three team members are joint controllers personally, because no company exists
 * yet. When one is incorporated, responsibility transfers and this file plus the notice
 * both have to change.
 *
 * Until the names and the shared address are filled in, `PRIVACY_READY` stays false.
 * That keeps the privacy page out of the footer, out of the sitemap, and behind a
 * visible draft banner. A privacy notice with placeholders in it is worse than no
 * link at all, and this makes it impossible to publish one by accident.
 */

import { CONTACT_EMAIL } from "./consent";

/** The three joint controllers. Full names, no home addresses. */
export const CONTROLLERS: string[] = [
  // "First Last",
  // "First Last",
  // "First Last",
];

/** Where data subject requests go. Must be monitored by someone. */
export const PRIVACY_EMAIL = CONTACT_EMAIL;

/** The Belgian supervisory authority. Address to be verified before launch. */
export const DPA = {
  name: "Gegevensbeschermingsautoriteit / Autorité de protection des données",
  site: "gegevensbeschermingsautoriteit.be",
};

export const RETENTION_MONTHS = 24;

/** The notice is publishable only once it names real people at a real address. */
export const PRIVACY_READY =
  CONTROLLERS.length > 0 && !PRIVACY_EMAIL.includes("example.invalid");
