-- The billing address, for Alessia's invoices (Oblio): typed in the transfer form, given to Stripe's checkout
-- (Payment Link → „Collect customers' addresses”) or added by hand on her page. Empty for older sign-ups.
ALTER TABLE bookings ADD COLUMN address TEXT NOT NULL DEFAULT '';
