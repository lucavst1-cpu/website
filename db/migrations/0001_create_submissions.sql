-- Pilot partner submissions (D28).
--
-- Deliberately few columns. Every field stored is a field that has to be protected,
-- disclosed on request and deleted on request, so the table holds what is needed to
-- reply to someone about a pilot partnership and nothing else.
--
-- No IP address, no user agent, no tracking identifiers.

CREATE TABLE IF NOT EXISTS submissions (
  id              TEXT    PRIMARY KEY,
  created_at      TEXT    NOT NULL,           -- ISO 8601, UTC
  kind            TEXT    NOT NULL,           -- 'site' | 'data' | 'other'
  name            TEXT    NOT NULL,
  organisation    TEXT    NOT NULL,
  role            TEXT,
  email           TEXT    NOT NULL,
  message         TEXT,
  locale          TEXT    NOT NULL DEFAULT 'en',

  -- Consent has to be demonstrable, not merely claimed. We store the exact wording
  -- the person agreed to and the version of it, so that if anyone ever asks what
  -- they consented to, the answer is in the record rather than in someone's memory.
  consent         INTEGER NOT NULL CHECK (consent = 1),
  consent_version TEXT    NOT NULL,
  consent_text    TEXT    NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_submissions_created_at ON submissions (created_at);
