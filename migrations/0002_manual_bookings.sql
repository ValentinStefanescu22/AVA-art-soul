-- Alessia can add a seat by hand on her page (someone paid cash, booked by phone or on Instagram): method 'manual'.
-- SQLite can't change a CHECK constraint in place, so the table is rebuilt with the same columns and rows.
CREATE TABLE bookings_new (
  id TEXT PRIMARY KEY,
  workshop_id TEXT NOT NULL,
  method TEXT NOT NULL CHECK (method IN ('card', 'transfer', 'manual')),
  status TEXT NOT NULL CHECK (status IN ('paid', 'pending', 'expired', 'cancelled')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  photo_consent INTEGER NOT NULL DEFAULT 0,
  amount_lei INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER,
  stripe_session TEXT UNIQUE
);
INSERT INTO bookings_new SELECT * FROM bookings;
DROP TABLE bookings;
ALTER TABLE bookings_new RENAME TO bookings;
CREATE INDEX bookings_workshop ON bookings (workshop_id, status);
