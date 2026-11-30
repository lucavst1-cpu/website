/**
 * Validation for a pilot partner submission.
 *
 * Runs on the server. The browser also checks, but browser checks are a convenience
 * for the person filling the form, not a guarantee about what arrives.
 *
 * Messages come back in the language the form was in. A Dutch page that answers in
 * English the moment something goes wrong is not really bilingual.
 */

export const KINDS = ["site", "data", "other"] as const;
export type Kind = (typeof KINDS)[number];

export interface Submission {
  kind: Kind;
  name: string;
  organisation: string;
  role: string;
  email: string;
  message: string;
  locale: string;
  consent: boolean;
}

export type Errors = Partial<Record<keyof Submission, string>>;

const LIMITS = {
  name: 120,
  organisation: 160,
  role: 120,
  email: 254,
  message: 4000,
};

const MESSAGES = {
  en: {
    kind: "Choose what you would be bringing.",
    name: "Please give us a name to reply to.",
    organisation: "Please tell us where you work.",
    emailMissing: "We need an email address to reply to.",
    emailInvalid: "That does not look like an email address.",
    consent: "We need your agreement before we can store this.",
    tooLong: (max: number) => `Please keep this under ${max} characters.`,
    turnstile: "That check did not pass. Please try again.",
  },
  nl: {
    kind: "Kies wat u zou meebrengen.",
    name: "Geef ons een naam om aan te antwoorden.",
    organisation: "Laat ons weten waar u werkt.",
    emailMissing: "We hebben een e-mailadres nodig om te antwoorden.",
    emailInvalid: "Dat lijkt geen e-mailadres te zijn.",
    consent: "We hebben uw akkoord nodig voor we dit mogen bewaren.",
    tooLong: (max: number) => `Houd dit onder ${max} tekens.`,
    turnstile: "Die controle lukte niet. Probeer het opnieuw.",
  },
};

export const messages = (locale: string) =>
  locale === "nl" ? MESSAGES.nl : MESSAGES.en;

// Deliberately permissive. The job of this check is to catch a typo or a junk value,
// not to adjudicate the email specification. Delivery is the real test.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function parse(raw: Record<string, unknown>): {
  value: Submission;
  errors: Errors;
} {
  const consentRaw = raw.consent;
  const value: Submission = {
    kind: (KINDS as readonly string[]).includes(str(raw.kind))
      ? (str(raw.kind) as Kind)
      : ("" as Kind),
    name: str(raw.name),
    organisation: str(raw.organisation),
    role: str(raw.role),
    email: str(raw.email),
    message: str(raw.message),
    locale: str(raw.locale) === "nl" ? "nl" : "en",
    consent: consentRaw === true || consentRaw === "true" || consentRaw === "on",
  };

  const m = messages(value.locale);
  const errors: Errors = {};

  if (!value.kind) errors.kind = m.kind;
  if (!value.name) errors.name = m.name;
  if (!value.organisation) errors.organisation = m.organisation;
  if (!value.email) errors.email = m.emailMissing;
  else if (!EMAIL.test(value.email)) errors.email = m.emailInvalid;

  for (const [field, max] of Object.entries(LIMITS) as [keyof typeof LIMITS, number][]) {
    if (value[field].length > max) errors[field] = m.tooLong(max);
  }

  // Without consent there is no lawful basis, so there is nothing to store (D28).
  if (!value.consent) errors.consent = m.consent;

  return { value, errors };
}
