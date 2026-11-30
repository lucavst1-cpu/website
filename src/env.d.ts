/// <reference types="astro/client" />

/**
 * Minimal D1 and binding types.
 *
 * @cloudflare/workers-types is a large package and this project uses four methods of
 * it, so the shapes are declared here instead. If the backend ever grows beyond this,
 * install the real types and delete these.
 */

interface D1Result<T = Record<string, unknown>> {
  results: T[];
  success: boolean;
  meta: Record<string, unknown>;
}

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<D1Result>;
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>;
  first<T = unknown>(column?: string): Promise<T | null>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

/**
 * Bindings and secrets. Astro 7 removed `locals.runtime.env`; bindings now come from
 * this virtual module, which only resolves inside the worker runtime.
 */
declare module "cloudflare:workers" {
  export const env: {
    /** D1, created with an EU location hint (D28) */
    DB?: D1Database;
    /** Turnstile server-side secret. Absent locally, so the check is skipped. */
    TURNSTILE_SECRET?: string;
    /** Brevo, for the notification and the confirmation. Absent locally. */
    BREVO_API_KEY?: string;
    /** The monitored shared inbox (D30) */
    MAIL_TO?: string;
    /** A verified sender on the project's own domain */
    MAIL_FROM?: string;
    /** Bearer token for reading submissions */
    ADMIN_TOKEN?: string;
  };
}
