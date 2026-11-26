// The site's Worker (E8). Every page is still a static file from out/ (Workers Static Assets); this script only runs
// for /api/* and /admin (wrangler.jsonc, run_worker_first):
//   GET  /api/locuri          seats left per upcoming group workshop (the site shows „Sold out” live)
//   POST /api/rezervare       hold a seat for 48 hours, to be paid by bank transfer
//   POST /api/stripe/webhook  Stripe confirms a card payment
//   POST /api/cereri          a copy of a Contact / „Cere o ofertă” message (its email goes through Web3Forms)
//   GET/POST /admin           Alessia's page (behind Cloudflare Access): transfers paid / cancelled, seats added by hand,
//                             the messages from the forms
// and once an hour (cron) it frees the transfer holds whose 48 hours have passed and deletes year-old messages.
import { accessEmail } from "./access";
import { adminPage, bookingsCsv, participantsPage, type WorkshopLabel } from "./admin";
import {
  addManual,
  bookingsFor,
  expireHolds,
  holdSeat,
  openWorkshops,
  pastWithBookings,
  recordCardPayment,
  seatsLeft,
  settle,
  takenOutsideStripe,
  workshop,
  type Db,
} from "./bookings";
import { markSeen, parseRequest, purgeRequests, recentRequests, saveRequest } from "./requests";
import { cardPaymentFrom, syncLinkLimit, verifyStripeSignature } from "./stripe";

export interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  DB: Db;
  /** Cloudflare's rate limiter: a few reservations per minute per visitor, so nobody can hold every seat. */
  RESERVE_LIMIT?: { limit(o: { key: string }): Promise<{ success: boolean }> };
  STRIPE_SECRET_KEY?: string; // a restricted key: Payment Links write, nothing else
  STRIPE_WEBHOOK_SECRET?: string; // whsec_… of the webhook endpoint
  ACCESS_TEAM?: string; // Zero Trust team name
  ACCESS_AUD?: string; // Access application audience tag
}
type Ctx = { waitUntil(p: Promise<unknown>): void };

const SECURITY = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000",
  "X-Robots-Tag": "noindex, nofollow",
};
const json = (data: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...SECURITY, ...extra },
  });
const newId = () => crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase(); // also the transfer reference

/** After a seat taken outside Stripe changes, the Payment Link may sell only the rest. Never blocks the request. */
async function syncLink(env: Env, workshopId: string, now: number) {
  const a = workshop(workshopId);
  if (!a?.stripe || !env.STRIPE_SECRET_KEY) return;
  const holds = await takenOutsideStripe(env.DB, a.id, now);
  const card = await env.DB.prepare(
    `SELECT SUM(status = 'paid') AS paid, SUM(status = 'cancelled') AS freed
     FROM bookings WHERE workshop_id = ? AND method = 'card'`,
  )
    .bind(a.id)
    .first<{ paid: number | null; freed: number | null }>();
  await syncLinkLimit({
    linkId: a.stripe.linkId,
    seats: a.seats,
    holds,
    cardPaid: card?.paid ?? 0,
    cardFreed: card?.freed ?? 0,
    secretKey: env.STRIPE_SECRET_KEY,
  });
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function reserve(req: Request, env: Env, ctx: Ctx, now: number): Promise<Response> {
  if (env.RESERVE_LIMIT) {
    const { success } = await env.RESERVE_LIMIT.limit({ key: req.headers.get("CF-Connecting-IP") ?? "?" });
    if (!success) return json({ ok: false, reason: "busy" }, 429);
  }
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return json({ ok: false, reason: "invalid" }, 400);
  if (b.botcheck) return json({ ok: true, reference: newId(), expiresAt: now }); // a bot: pretend, hold nothing
  const str = (k: string, max: number) => (typeof b[k] === "string" ? (b[k] as string).trim().slice(0, max) : "");
  const h = {
    workshopId: str("workshopId", 80),
    name: str("name", 120),
    email: str("email", 200),
    phone: str("phone", 40),
    address: str("address", 300),
    photoConsent: b.photoConsent === true,
  };
  if (!h.name || !EMAIL.test(h.email) || !h.phone || !h.address || b.terms !== true)
    return json({ ok: false, reason: "invalid" }, 400);
  const booking = await holdSeat(env.DB, h, now, newId());
  if (!booking) return json({ ok: false, reason: "full" }, 409);
  ctx.waitUntil(syncLink(env, booking.workshop_id, now).catch((e) => console.error(e)));
  return json({ ok: true, reference: booking.id, amountLei: booking.amount_lei, expiresAt: booking.expires_at });
}

/** A copy of a form message. The visitor already sees Web3Forms' answer, so this one only says saved or not. */
async function formRequest(req: Request, env: Env, now: number): Promise<Response> {
  if (env.RESERVE_LIMIT) {
    const { success } = await env.RESERVE_LIMIT.limit({ key: `form:${req.headers.get("CF-Connecting-IP") ?? "?"}` });
    if (!success) return json({ ok: false, reason: "busy" }, 429);
  }
  const r = parseRequest(await req.json().catch(() => null));
  if (!r) return json({ ok: false, reason: "invalid" }, 400);
  await saveRequest(env.DB, { id: newId(), ...r }, now);
  return json({ ok: true }, 201);
}

async function stripeWebhook(req: Request, env: Env, ctx: Ctx, now: number): Promise<Response> {
  const raw = await req.text();
  const ok = await verifyStripeSignature(
    raw,
    req.headers.get("Stripe-Signature"),
    env.STRIPE_WEBHOOK_SECRET ?? "",
    Math.floor(now / 1000),
  );
  if (!ok) return json({ ok: false }, 400);
  const payment = cardPaymentFrom(JSON.parse(raw));
  if (payment && (await recordCardPayment(env.DB, payment, now, newId()))) {
    ctx.waitUntil(syncLink(env, payment.workshopId, now).catch((e) => console.error(e)));
  }
  return json({ ok: true }); // 200 for every verified event, so Stripe doesn't retry ones we ignore
}

async function admin(req: Request, env: Env, ctx: Ctx, now: number): Promise<Response> {
  const email = await accessEmail(
    req.headers.get("Cf-Access-Jwt-Assertion"),
    env.ACCESS_TEAM,
    env.ACCESS_AUD,
    Math.floor(now / 1000),
  );
  if (!email) return new Response("Acces interzis.", { status: 403, headers: SECURITY });
  // ?lista=<id>: the list for the day of the workshop; ?export=<id>: its sign-ups as a table for Excel
  const q = new URL(req.url).searchParams;
  const listId = q.get("lista") ?? q.get("export");
  if (req.method === "GET" && listId) {
    const w = label(listId.slice(0, 80));
    const all = await bookingsFor(env.DB, [w.id]);
    if (q.has("export"))
      return new Response(bookingsCsv(all), {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="inscrieri-${w.id.replace(/[^a-z0-9-]/gi, "")}.csv"`,
          "Cache-Control": "no-store",
          ...SECURITY,
        },
      });
    return htmlPage(participantsPage(w, all));
  }
  let notice: string | undefined;
  if (req.method === "POST") {
    // a form on this very page only (another site can't make her browser press the buttons)
    if (req.headers.get("Origin") !== new URL(req.url).origin) return new Response("Cerere refuzată.", { status: 403 });
    const form = await req.formData();
    const action = form.get("action");
    const field = (k: string, max: number) =>
      String(form.get(k) ?? "")
        .trim()
        .slice(0, max);
    if (action === "paid" || action === "cancelled") {
      const b = await settle(env.DB, field("id", 40), action);
      notice = b
        ? `${b.name}: ${action === "paid" ? "marcat plătit" : "anulat, locul s-a eliberat"}.`
        : "Înscrierea nu se mai poate schimba (poate a expirat).";
      if (b) ctx.waitUntil(syncLink(env, b.workshop_id, now).catch((e) => console.error(e)));
    }
    if (action === "seen") await markSeen(env.DB, field("id", 40), now);
    if (action === "add") {
      const h = {
        workshopId: field("workshop", 80),
        name: field("name", 120),
        email: field("email", 200),
        phone: field("phone", 40),
        address: field("address", 300),
        photoConsent: form.get("photo") === "on",
      };
      if (!h.name || (h.email && !EMAIL.test(h.email))) {
        notice = "Scrie numele (și un email corect, dacă îl ai).";
      } else {
        const b = await addManual(env.DB, h, now, newId());
        notice = b ? `${b.name}: adăugat(ă), locul e ocupat.` : "Atelierul e plin, nu mai e niciun loc.";
        if (b) ctx.waitUntil(syncLink(env, b.workshop_id, now).catch((e) => console.error(e)));
      }
    }
  }
  const workshops = openWorkshops(now);
  const past = await pastWithBookings(env.DB, now);
  const html = adminPage({
    email,
    workshops,
    left: await seatsLeft(env.DB, now),
    bookings: await bookingsFor(
      env.DB,
      workshops.map((a) => a.id),
    ),
    requests: await recentRequests(env.DB),
    past: past.map((p) => ({ ...label(p.id), paid: p.paid })),
    notice,
  });
  return htmlPage(html);
}

/** A workshop's name and day from ateliere.ts; one already removed from the file shows its id. */
function label(id: string): WorkshopLabel {
  const a = workshop(id);
  return a ? { id, title: a.title, date: a.date, time: a.time } : { id, title: id, date: null, time: null };
}

function htmlPage(html: string): Response {
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Security-Policy":
        "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
      ...SECURITY,
    },
  });
}

const worker = {
  async fetch(req: Request, env: Env, ctx: Ctx): Promise<Response> {
    const { pathname } = new URL(req.url);
    const now = Date.now();
    try {
      if (pathname === "/api/locuri" && req.method === "GET") {
        return json({ seats: await seatsLeft(env.DB, now) }, 200, { "Cache-Control": "no-store" });
      }
      if (pathname === "/api/rezervare" && req.method === "POST") return await reserve(req, env, ctx, now);
      if (pathname === "/api/cereri" && req.method === "POST") return await formRequest(req, env, now);
      if (pathname === "/api/stripe/webhook" && req.method === "POST") return await stripeWebhook(req, env, ctx, now);
      if (pathname === "/admin") return await admin(req, env, ctx, now);
      if (pathname.startsWith("/api/")) return json({ ok: false }, 404);
    } catch (e) {
      console.error(e);
      return json({ ok: false, reason: "error" }, 500);
    }
    return env.ASSETS.fetch(req);
  },

  async scheduled(_c: unknown, env: Env, ctx: Ctx): Promise<void> {
    const now = Date.now();
    for (const id of await expireHolds(env.DB, now))
      ctx.waitUntil(syncLink(env, id, now).catch((e) => console.error(e)));
    ctx.waitUntil(purgeRequests(env.DB, now).catch((e) => console.error(e)));
  },
};

export default worker;
