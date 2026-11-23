-- E8: seats of the group workshops (Ateliere de grup). One row per seat taken, paid by card (Stripe) or held for a
-- bank transfer. A transfer hold lasts 48 hours unless Alessia marks it paid; then it expires and the seat is free.
-- Apply: npx wrangler d1 migrations apply ava-bookings --remote   (locally: --local)
CREATE TABLE bookings (
  id TEXT PRIMARY KEY,                 -- random, also the transfer reference shown to the client
  workshop_id TEXT NOT NULL,           -- id from src/content/ateliere.ts
  method TEXT NOT NULL CHECK (method IN ('card', 'transfer')),
  status TEXT NOT NULL CHECK (status IN ('paid', 'pending', 'expired', 'cancelled')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  photo_consent INTEGER NOT NULL DEFAULT 0,
  amount_lei INTEGER NOT NULL,
  created_at INTEGER NOT NULL,         -- ms since epoch
  expires_at INTEGER,                  -- transfer holds only
  stripe_session TEXT UNIQUE           -- card payments: the Checkout Session id (a webhook may arrive twice)
);
CREATE INDEX bookings_workshop ON bookings (workshop_id, status);
