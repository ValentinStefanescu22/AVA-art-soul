// Stripe, without Stripe's library (it is large, and we need three small things): check that a webhook really comes
// from Stripe, read the paid Checkout Session out of it, and change a Payment Link's seat limit.
import { ATELIERE } from "../src/content/ateliere";
import type { CardPayment } from "./bookings";

const enc = new TextEncoder();
const TOLERANCE_S = 5 * 60; // Stripe's own default: older signatures are refused (a replayed request)

async function hmacHex(secret: string, payload: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(payload)));
  return [...sig].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Same length, every character compared: no early exit an attacker could time. */
function equal(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/**
 * The `Stripe-Signature` header is "t=<unix time>,v1=<hex hmac>[,v1=…]": an HMAC-SHA256 of "<t>.<raw body>" with the
 * endpoint's signing secret (whsec_…). True only for a fresh, matching signature.
 */
export async function verifyStripeSignature(
  rawBody: string,
  header: string | null,
  secret: string,
  nowS: number,
): Promise<boolean> {
  if (!header || !secret) return false;
  const parts = header.split(",").map((p) => p.trim().split("=") as [string, string]);
  const t = Number(parts.find(([k]) => k === "t")?.[1]);
  const sigs = parts.filter(([k]) => k === "v1").map(([, v]) => v);
  if (!Number.isFinite(t) || sigs.length === 0 || Math.abs(nowS - t) > TOLERANCE_S) return false;
  const expected = await hmacHex(secret, `${t}.${rawBody}`);
  return sigs.some((s) => equal(s, expected));
}

type Session = {
  id: string;
  payment_link: string | null;
  payment_status: string;
  amount_total: number | null;
  customer_details: {
    name: string | null;
    email: string | null;
    phone: string | null;
    address?: Partial<Record<"line1" | "line2" | "postal_code" | "city" | "state" | "country", string | null>> | null;
  } | null;
  custom_fields?: { key: string; dropdown?: { value: string | null } | null }[];
};

/** Stripe's billing address on one line, for the invoice: „Str. X 1, 010101 București, B, RO”. */
function addressLine(a: NonNullable<Session["customer_details"]>["address"]): string {
  if (!a) return "";
  const city = [a.postal_code, a.city].filter(Boolean).join(" ");
  return [a.line1, a.line2, city, a.state, a.country].filter(Boolean).join(", ");
}

/** The photo-consent custom field on the Payment Link: key "acordfoto", a dropdown whose value "da" means yes. */
export const PHOTO_FIELD = "acordfoto";

/**
 * A webhook event → the card payment to record, or null for anything else (other events, unpaid sessions, links that
 * aren't one of our workshops). Handles the instant case (checkout.session.completed, paid) and the delayed one.
 */
export function cardPaymentFrom(event: { type: string; data: { object: Session } }): CardPayment | null {
  if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.async_payment_succeeded") {
    return null;
  }
  const s = event.data.object;
  if (s.payment_status !== "paid" || !s.payment_link) return null;
  const a = ATELIERE.find((w) => w.stripe?.linkId === s.payment_link);
  if (!a) return null;
  const consent = s.custom_fields?.find((f) => f.key === PHOTO_FIELD)?.dropdown?.value;
  return {
    sessionId: s.id,
    workshopId: a.id,
    name: s.customer_details?.name ?? "",
    email: s.customer_details?.email ?? "",
    phone: s.customer_details?.phone ?? "",
    address: addressLine(s.customer_details?.address),
    photoConsent: consent === "da",
    amountLei: s.amount_total !== null ? Math.round(s.amount_total / 100) : a.priceLei,
  };
}

/**
 * Keeps a workshop's Payment Link in step with the seats: card buyers may take `seats` minus the transfer holds.
 * When that is no more than the card payments already made, the link is switched off (Stripe then shows „no longer
 * available”); otherwise it is on, with that limit. Stripe's limit counts every checkout ever completed on the link,
 * refunded ones too, so card seats Alessia freed on her page are added back (`cardFreed`). Returns what was sent.
 */
export async function syncLinkLimit(
  opts: { linkId: string; seats: number; holds: number; cardPaid: number; cardFreed: number; secretKey: string },
  fetchImpl: typeof fetch = fetch,
): Promise<{ active: boolean; limit?: number }> {
  const limit = opts.seats - opts.holds + opts.cardFreed;
  const body = new URLSearchParams();
  const active = opts.seats - opts.holds > opts.cardPaid;
  body.set("active", String(active));
  if (active) body.set("restrictions[completed_sessions][limit]", String(limit));
  const res = await fetchImpl(`https://api.stripe.com/v1/payment_links/${encodeURIComponent(opts.linkId)}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${opts.secretKey}`, "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) throw new Error(`Stripe payment_links update failed: ${res.status} ${await res.text()}`);
  return active ? { active, limit } : { active };
}
