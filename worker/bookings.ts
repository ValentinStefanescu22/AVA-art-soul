// The seats of the group workshops, in the D1 database (migrations/). Pure logic over a small
// database interface, so tests run it on Node's built-in SQLite (tests/unit/worker-bookings.test.ts).
import { ATELIERE, type Atelier } from "../src/content/ateliere";
import { todayInBucharest } from "../src/lib/dates";

/** The part of Cloudflare's D1 we use (D1Database fits it). */
export interface Stmt {
  bind(...values: unknown[]): Stmt;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<{ meta: { changes: number } }>;
}
export interface Db {
  prepare(sql: string): Stmt;
}

export const HOLD_MS = 48 * 60 * 60 * 1000; // a bank-transfer hold (CLAUDE.md, „Înscrieri și plăți”; to be approved)

export type Booking = {
  id: string;
  workshop_id: string;
  /** manual: added by Alessia on her page (cash, a phone call, a message on Instagram). */
  method: "card" | "transfer" | "manual";
  status: "paid" | "pending" | "expired" | "cancelled";
  name: string;
  email: string;
  phone: string;
  /** Billing address, for the invoice; '' when not given. */
  address: string;
  photo_consent: number;
  amount_lei: number;
  created_at: number;
  expires_at: number | null;
  stripe_session: string | null;
};

/** A seat is taken while paid, or while a transfer hold hasn't expired. */
const TAKEN = `(status = 'paid' OR (status = 'pending' AND expires_at > ?))`;

export function workshop(id: string): Atelier | undefined {
  return ATELIERE.find((a) => a.id === id);
}

/** Workshops people can still sign up for: from today on (Bucharest). */
export function openWorkshops(now: number): Atelier[] {
  const today = todayInBucharest(new Date(now));
  return ATELIERE.filter((a) => a.date >= today);
}

/** Seats left per upcoming workshop: { "2026-12-06-craciun": 5, … }. A workshop marked soldOut by hand counts 0. */
export async function seatsLeft(db: Db, now: number): Promise<Record<string, number>> {
  const { results } = await db
    .prepare(`SELECT workshop_id, COUNT(*) AS n FROM bookings WHERE ${TAKEN} GROUP BY workshop_id`)
    .bind(now)
    .all<{ workshop_id: string; n: number }>();
  const taken = new Map(results.map((r) => [r.workshop_id, r.n]));
  return Object.fromEntries(
    openWorkshops(now).map((a) => [a.id, a.soldOut ? 0 : Math.max(0, a.seats - (taken.get(a.id) ?? 0))]),
  );
}

/** Seats taken without Stripe (transfer holds, manual bookings): they lower the Stripe link's limit. */
export async function takenOutsideStripe(db: Db, workshopId: string, now: number): Promise<number> {
  const row = await db
    .prepare(`SELECT COUNT(*) AS n FROM bookings WHERE workshop_id = ? AND method != 'card' AND ${TAKEN}`)
    .bind(workshopId, now)
    .first<{ n: number }>();
  return row?.n ?? 0;
}

export type NewHold = {
  workshopId: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  photoConsent: boolean;
};

/**
 * Holds a seat for a bank transfer, for 48 hours. One SQL statement checks the seats left and inserts, so two people
 * can't both take the last seat. Returns the booking, or null when the workshop is full (or unknown, or past).
 */
export function holdSeat(db: Db, h: NewHold, now: number, id: string): Promise<Booking | null> {
  return takeSeat(db, h, now, id, "transfer");
}

/** Alessia adds someone by hand on her page: the seat is taken and paid at once. Null when full (or unknown, past). */
export function addManual(db: Db, h: NewHold, now: number, id: string): Promise<Booking | null> {
  return takeSeat(db, h, now, id, "manual");
}

async function takeSeat(
  db: Db,
  h: NewHold,
  now: number,
  id: string,
  method: "transfer" | "manual",
): Promise<Booking | null> {
  const a = openWorkshops(now).find((w) => w.id === h.workshopId);
  if (!a || a.soldOut) return null;
  const hold = method === "transfer";
  const { meta } = await db
    .prepare(
      `INSERT INTO bookings (id, workshop_id, method, status, name, email, phone, address, photo_consent, amount_lei, created_at, expires_at)
       SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
       WHERE (SELECT COUNT(*) FROM bookings WHERE workshop_id = ? AND ${TAKEN}) < ?`,
    )
    .bind(
      id,
      a.id,
      method,
      hold ? "pending" : "paid",
      h.name,
      h.email,
      h.phone,
      h.address,
      h.photoConsent ? 1 : 0,
      a.priceLei,
      now,
      hold ? now + HOLD_MS : null,
      a.id,
      now,
      a.seats,
    )
    .run();
  if (meta.changes !== 1) return null;
  return db.prepare(`SELECT * FROM bookings WHERE id = ?`).bind(id).first<Booking>();
}

export type CardPayment = {
  sessionId: string;
  workshopId: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  photoConsent: boolean;
  amountLei: number;
};

/**
 * Records a card payment confirmed by Stripe. Stripe may send the same event twice: the session id is unique, so the
 * second time changes nothing. Returns true when it was new.
 */
export async function recordCardPayment(db: Db, p: CardPayment, now: number, id: string): Promise<boolean> {
  const { meta } = await db
    .prepare(
      `INSERT INTO bookings (id, workshop_id, method, status, name, email, phone, address, photo_consent, amount_lei, created_at, stripe_session)
       VALUES (?, ?, 'card', 'paid', ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT (stripe_session) DO NOTHING`,
    )
    .bind(id, p.workshopId, p.name, p.email, p.phone, p.address, p.photoConsent ? 1 : 0, p.amountLei, now, p.sessionId)
    .run();
  return meta.changes === 1;
}

/**
 * Alessia's buttons on her page: a transfer arrived (paid) or the person gave up (cancelled), for pending transfer
 * holds; and freeing a paid seat she added by hand or one paid by card (after she refunds it in Stripe, or moves the
 * person to another workshop: the money itself is handled in Stripe, not here).
 */
export async function settle(db: Db, id: string, to: "paid" | "cancelled"): Promise<Booking | null> {
  const { meta } = await db
    .prepare(
      `UPDATE bookings SET status = ?, expires_at = NULL WHERE id = ?
       AND ((method = 'transfer' AND status = 'pending') OR (? = 'cancelled' AND method IN ('manual', 'card') AND status = 'paid'))`,
    )
    .bind(to, id, to)
    .run();
  if (meta.changes !== 1) return null;
  return db.prepare(`SELECT * FROM bookings WHERE id = ?`).bind(id).first<Booking>();
}

/** Marks the holds whose 48 hours have passed; returns the workshops affected (their Stripe limit goes back up). */
export async function expireHolds(db: Db, now: number): Promise<string[]> {
  const { results } = await db
    .prepare(`SELECT DISTINCT workshop_id FROM bookings WHERE status = 'pending' AND expires_at <= ?`)
    .bind(now)
    .all<{ workshop_id: string }>();
  await db
    .prepare(`UPDATE bookings SET status = 'expired' WHERE status = 'pending' AND expires_at <= ?`)
    .bind(now)
    .run();
  return results.map((r) => r.workshop_id);
}

/** Everything for Alessia's page: the upcoming workshops' bookings, newest first. */
export async function bookingsFor(db: Db, workshopIds: string[]): Promise<Booking[]> {
  if (workshopIds.length === 0) return [];
  const { results } = await db
    .prepare(
      `SELECT * FROM bookings WHERE workshop_id IN (${workshopIds.map(() => "?").join(",")}) ORDER BY created_at DESC`,
    )
    .bind(...workshopIds)
    .all<Booking>();
  return results;
}

/** Workshops already held that had sign-ups, newest first, with how many paid. */
export async function pastWithBookings(db: Db, now: number): Promise<{ id: string; paid: number }[]> {
  const open = new Set(openWorkshops(now).map((a) => a.id));
  const { results } = await db
    .prepare(
      `SELECT workshop_id AS id, SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) AS paid FROM bookings GROUP BY workshop_id`,
    )
    .all<{ id: string; paid: number }>();
  // ids start with the date (YYYY-MM-DD-…), so sorting them puts the newest first
  return results.filter((r) => !open.has(r.id)).sort((a, b) => b.id.localeCompare(a.id));
}
