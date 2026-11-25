-- A copy of every message sent from the site's forms (Contact, „Cere o ofertă”), next to the email Web3Forms sends:
-- if an email is lost or lands in spam, Alessia still finds the request on her page. Deleted after 12 months (cron).
CREATE TABLE requests (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('contact', 'oferta')),
  fields TEXT NOT NULL, -- JSON object: label → answer, as in the email
  created_at INTEGER NOT NULL
);
CREATE INDEX requests_created ON requests (created_at);
