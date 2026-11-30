# The form backend

What exists, how to set it up, and what it deliberately does not do.

## What it is

Two endpoints, running on Cloudflare Workers alongside the static site. Everything else on the site is prerendered; only these two are rendered on demand.

| Route | Method | Who can call it | What it does |
| --- | --- | --- | --- |
| `/api/contact` | POST | anyone | Validates, verifies the bot check, stores the submission in D1, emails the team, confirms to the sender |
| `/api/submissions` | GET | bearer token only | Returns the stored submissions as JSON, or as CSV with `?format=csv` |

## The rule the endpoint is built around

The brief forbids a form that appears to submit and does nothing. So `/api/contact` never reports success for something it did not store. If the database binding is missing it returns 503, if the insert fails it returns 500, and in both cases the message says plainly that nothing was recorded and gives the person another way to reach you.

The order of work matters. The record is written first, the emails are sent afterwards and are best effort. A failing mail provider loses a notification, never somebody's enquiry.

## What is stored, and what is not

Name, organisation, role, email, message, which of the three doors they came through, and the language they used.

Also the exact consent wording they agreed to and its version. Consent has to be demonstrable rather than merely claimed, so if anyone ever asks what they agreed to, the answer is in the record.

Not stored: IP address, user agent, any tracking identifier. Every field kept is a field that has to be protected, disclosed on request and deleted on request.

## Retention is enforced, not promised

The privacy notice says 24 months. Every write also deletes anything older than 24 months, so the limit is something the code does rather than something somebody has to remember. It costs one cheap delete per submission and needs no scheduled job.

## Setup, once

Sign in to the Cloudflare account that will own this.

```bash
npx wrangler login
```

Create the database in the EU. The location hint is what keeps submissions inside the EU, so do not leave it out.

```bash
npx wrangler d1 create cooldown --location weur
```

Astro enables sessions through KV whether the site uses them or not, and a binding without an id fails the deploy.

```bash
npx wrangler kv namespace create SESSION
```

Paste both printed ids into `wrangler.jsonc`, replacing `PASTE_DATABASE_ID_HERE` and `PASTE_KV_NAMESPACE_ID_HERE`.

Create the table on the real database.

```bash
npx wrangler d1 migrations apply cooldown --remote
```

Set the secrets. Each command prompts for the value and nothing is written to the repository.

```bash
npx wrangler secret put ADMIN_TOKEN
```

```bash
npx wrangler secret put TURNSTILE_SECRET
```

```bash
npx wrangler secret put BREVO_API_KEY
```

```bash
npx wrangler secret put MAIL_TO
```

```bash
npx wrangler secret put MAIL_FROM
```

`ADMIN_TOKEN` is whatever long random string you generate; it is the only thing standing between the outside world and other people's contact details, so make it long. `MAIL_TO` is the shared inbox from D30, and somebody has to actually read it. `MAIL_FROM` has to be a sender address verified with Brevo on your own domain.

## Deploy

```bash
npm run build
```

```bash
npx wrangler deploy --config dist/server/wrangler.json
```

The build writes a resolved config into `dist/server/`, which is what the deploy uses.

## Two accounts to open first

**Turnstile**, in the Cloudflare dashboard. It gives a site key and a secret. The secret goes in `TURNSTILE_SECRET`; the site key is public and goes into the contact form when that is built. With no secret set the bot check is skipped, which is what makes local development work without one.

**Brevo**, for email. French, so the mail stays in the EU, which is why it was chosen over the usual American options. Verify your sending domain before expecting anything to arrive. Swapping provider means changing one function, `sendMail` in `src/pages/api/contact.ts`, and the provider's name in the privacy notice.

## Local development

The local database is separate from the real one and lives in `.wrangler/`, which is not committed.

```bash
npx wrangler d1 execute cooldown --local --file=db/migrations/0001_create_submissions.sql
```

```bash
npm run dev
```

`.dev.vars` holds local secrets and is not committed. It deliberately leaves Turnstile and Brevo unset, so local development exercises the store-and-skip-email path.

## Reading the submissions

```bash
curl -H "authorization: Bearer YOUR_ADMIN_TOKEN" "https://YOUR_DOMAIN/api/submissions?format=csv" -o submissions.csv
```

There is no admin page, on purpose. A page holding other people's personal data that is only safe once somebody remembers to configure access control is a breach waiting for a quiet week. If a browsable view is wanted later, put `/admin` behind Cloudflare Access rather than inventing a login.

## Still to do

- Fill in the real contact address in `src/lib/consent.ts`, which currently says `hello@example.invalid`
- Set the real domain in `astro.config.mjs`
- Build the contact form itself, which is the next increment
- Have the privacy notice reviewed, and name Brevo in it as the processor
