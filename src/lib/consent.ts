/**
 * The consent wording, in one place.
 *
 * The form shows this text and the endpoint stores it with the submission, so what
 * somebody agreed to is a matter of record rather than of memory. If the wording
 * changes, bump the version. Old records keep the wording they were given.
 *
 * Consent is never bundled with terms and conditions (D28). This checkbox covers the
 * data processing and nothing else, it is unticked by default, and the form will not
 * submit without it.
 */

// TODO before launch: the real shared address, monitored by the team (D30).
export const CONTACT_EMAIL = "hello@example.invalid";

export const CONSENT_VERSION = "2026-11-20";

export const CONSENT_TEXT: Record<string, string> = {
  en:
    `I agree that the Cool Down team may store these details and contact me about a ` +
    `pilot partnership. I can withdraw this at any time by emailing ${CONTACT_EMAIL}.`,
  nl:
    `Ik ga ermee akkoord dat het Cool Down-team deze gegevens bewaart en mij contacteert ` +
    `over een pilootpartnerschap. Ik kan dit altijd intrekken via ${CONTACT_EMAIL}.`,
};

/** The short, specific promise shown beside the form. Vague reassurance persuades nobody. */
export const PROTECTION_NOTE: Record<string, string> = {
  en: "Stored in the EU. Used only to reply to you about a pilot partnership. Never shared or sold. Deleted on request, or after 24 months.",
  nl: "Opgeslagen in de EU. Alleen gebruikt om u te antwoorden over een pilootpartnerschap. Nooit gedeeld of verkocht. Verwijderd op verzoek, of na 24 maanden.",
};

/** How long a submission is kept (D28). Enforced in the endpoint, not just promised. */
export const RETENTION_MONTHS = 24;
