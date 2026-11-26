import { createHmac } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { ATELIERE } from "@/content/ateliere";
import {
  expireHolds,
  holdSeat,
  HOLD_MS,
  recordCardPayment,
  seatsLeft,
  addManual,
  bookingsFor,
  pastWithBookings,
  settle,
  takenOutsideStripe,
  type Db,
  type Stmt,
} from "../../worker/bookings";
import { adminPage, bookingsCsv, participantsPage } from "../../worker/admin";
import { markSeen, parseRequest, purgeRequests, recentRequests, saveRequest } from "../../worker/requests";
import { cardPaymentFrom, syncLinkLimit, verifyStripeSignature } from "../../worker/stripe";
import { keepOpen } from "./open-workshop";

// E8: the payment Worker's logic, on Node's built-in SQLite with the real migration (D1 is SQLite too).

// every migration, in order, like `wrangler d1 migrations apply`
const DIR = path.resolve(import.meta.dirname, "../../migrations");
const MIGRATIONS = readdirSync(DIR)
  .filter((f) => f.endsWith(".sql"))
  .sort()
  .map((f) => readFileSync(path.join(DIR, f), "utf8"));

function testDb(): Db {
  const sqlite = new DatabaseSync(":memory:");
  for (const m of MIGRATIONS) sqlite.exec(m);
  const stmt = (sql: string, values: unknown[] = []): Stmt => {
    const s = sqlite.prepare(sql);
    const v = values as never[];
    return {
      bind: (...more) => stmt(sql, more),
      first: async <T>() => ((s.get(...v) as T | undefined) ?? null) as T | null,
      all: async <T>() => ({ results: s.all(...v) as T[] }),
      run: async () => ({ meta: { changes: Number(s.run(...v).changes) } }),
    };
  };
  return { prepare: (sql) => stmt(sql) };
}

const craciun = keepOpen("2026-12-06-craciun");
const NOW = Date.parse("2026-11-24T10:00:00Z");
const person = {
  workshopId: craciun.id,
  name: "Ana Pop",
  email: "ana@example.ro",
  phone: "0700000000",
  address: "Str. Lalelelor 1, București",
  photoConsent: true,
};
let n = 0;
const id = () => `b${++n}`;

describe("seats (Worker + D1)", () => {
  it("start full and go down with every hold or payment; past workshops aren't listed", async () => {
    const db = testDb();
    expect((await seatsLeft(db, NOW))[craciun.id]).toBe(craciun.seats);
    expect(await seatsLeft(db, NOW)).not.toHaveProperty("2026-11-15-socializare");
    await holdSeat(db, person, NOW, id());
    await recordCardPayment(
      db,
      {
        sessionId: "cs_1",
        workshopId: craciun.id,
        name: "B",
        email: "b@x.ro",
        phone: "",
        address: "",
        photoConsent: false,
        amountLei: 200,
      },
      NOW,
      id(),
    );
    expect((await seatsLeft(db, NOW))[craciun.id]).toBe(craciun.seats - 2);
  });

  it("a transfer hold lasts 48 hours, then the seat is free again", async () => {
    const db = testDb();
    const b = (await holdSeat(db, person, NOW, id()))!;
    expect(b).toMatchObject({ method: "transfer", status: "pending", amount_lei: craciun.priceLei, photo_consent: 1 });
    expect(b.expires_at).toBe(NOW + HOLD_MS);
    expect(await takenOutsideStripe(db, craciun.id, NOW)).toBe(1);
    const later = NOW + HOLD_MS + 1;
    expect((await seatsLeft(db, later))[craciun.id]).toBe(craciun.seats); // free even before the cron runs
    expect(await expireHolds(db, later)).toEqual([craciun.id]);
    expect(await takenOutsideStripe(db, craciun.id, later)).toBe(0);
  });

  it("never sells more seats than the workshop has", async () => {
    const db = testDb();
    const results = await Promise.all(Array.from({ length: craciun.seats + 3 }, () => holdSeat(db, person, NOW, id())));
    expect(results.filter(Boolean)).toHaveLength(craciun.seats);
    expect((await seatsLeft(db, NOW))[craciun.id]).toBe(0);
  });

  it("refuses unknown and past workshops", async () => {
    const db = testDb();
    expect(await holdSeat(db, { ...person, workshopId: "nu-exista" }, NOW, id())).toBeNull();
    expect(await holdSeat(db, { ...person, workshopId: "2026-11-15-socializare" }, NOW, id())).toBeNull();
  });

  it("Alessia marks a transfer paid (it stays) or cancelled (the seat frees); only pending holds", async () => {
    const db = testDb();
    const a = (await holdSeat(db, person, NOW, id()))!;
    const b = (await holdSeat(db, person, NOW, id()))!;
    expect(await settle(db, a.id, "paid")).toMatchObject({ status: "paid", expires_at: null });
    expect(await settle(db, b.id, "cancelled")).toMatchObject({ status: "cancelled" });
    expect(await settle(db, a.id, "cancelled")).toBeNull(); // already settled
    const later = NOW + HOLD_MS + 1;
    expect((await seatsLeft(db, later))[craciun.id]).toBe(craciun.seats - 1); // the paid one stays taken
  });

  it("Alessia adds someone by hand: paid at once, counted outside Stripe, cancellable, never past the seats", async () => {
    const db = testDb();
    const m = (await addManual(db, { ...person, email: "", photoConsent: false }, NOW, id()))!;
    expect(m).toMatchObject({ method: "manual", status: "paid", expires_at: null, amount_lei: craciun.priceLei });
    expect((await seatsLeft(db, NOW))[craciun.id]).toBe(craciun.seats - 1);
    expect(await takenOutsideStripe(db, craciun.id, NOW + 10 * HOLD_MS)).toBe(1); // it never expires
    expect(await settle(db, m.id, "paid")).toBeNull(); // only cancelling applies to it
    expect(await settle(db, m.id, "cancelled")).toMatchObject({ status: "cancelled" });
    expect((await seatsLeft(db, NOW))[craciun.id]).toBe(craciun.seats);
    for (let i = 0; i < craciun.seats; i++) expect(await addManual(db, person, NOW, id())).not.toBeNull();
    expect(await addManual(db, person, NOW, id())).toBeNull();
  });

  it("a card seat can be freed on Alessia's page (after a refund in Stripe), but not marked paid again", async () => {
    const db = testDb();
    const card = {
      sessionId: "cs_9",
      workshopId: craciun.id,
      name: "C",
      email: "c@x.ro",
      phone: "",
      address: "",
      photoConsent: false,
      amountLei: 200,
    };
    await recordCardPayment(db, card, NOW, "card1");
    expect((await seatsLeft(db, NOW))[craciun.id]).toBe(craciun.seats - 1);
    expect(await settle(db, "card1", "paid")).toBeNull();
    expect((await settle(db, "card1", "cancelled"))?.status).toBe("cancelled");
    expect((await seatsLeft(db, NOW))[craciun.id]).toBe(craciun.seats);
    expect(await settle(db, "card1", "cancelled")).toBeNull(); // twice: nothing more to free
    expect(await takenOutsideStripe(db, craciun.id, NOW)).toBe(0);
  });

  it("the same Stripe event twice records one payment", async () => {
    const db = testDb();
    const p = {
      sessionId: "cs_9",
      workshopId: craciun.id,
      name: "C",
      email: "c@x.ro",
      phone: "",
      address: "",
      photoConsent: false,
      amountLei: 200,
    };
    expect(await recordCardPayment(db, p, NOW, id())).toBe(true);
    expect(await recordCardPayment(db, p, NOW, id())).toBe(false);
    expect((await seatsLeft(db, NOW))[craciun.id]).toBe(craciun.seats - 1);
  });
});

describe("migrations", () => {
  it("0002 keeps the bookings already made when it widens the methods", () => {
    const sqlite = new DatabaseSync(":memory:");
    sqlite.exec(MIGRATIONS[0]!);
    sqlite.exec(
      `INSERT INTO bookings (id, workshop_id, method, status, name, email, amount_lei, created_at) VALUES ('x', 'w', 'card', 'paid', 'A', 'a@x.ro', 200, 1)`,
    );
    for (const m of MIGRATIONS.slice(1)) sqlite.exec(m);
    expect(sqlite.prepare("SELECT id, method FROM bookings").all()).toEqual([{ id: "x", method: "card" }]);
  });
});

describe("Alessia's page", () => {
  it("offers adding someone to the workshops with seats left; a seat added by hand can only be cancelled", async () => {
    const db = testDb();
    const m = (await addManual(db, { ...person, name: "Ana <b>" }, NOW, "m1"))!;
    const html = adminPage({
      email: "a@x.ro",
      workshops: [craciun],
      left: { [craciun.id]: 7 },
      bookings: [m],
      requests: [],
    });
    expect(html).toContain(`<option value="${craciun.id}">`);
    expect(html).toContain("Ana &lt;b&gt;"); // escaped
    expect(html).toContain("adăugat de tine");
    expect(html).toContain('value="cancelled"');
    expect(html).not.toContain('value="paid"');
    expect(
      adminPage({ email: "a@x.ro", workshops: [craciun], left: { [craciun.id]: 0 }, bookings: [], requests: [] }),
    ).not.toContain('name="action" value="add"');
  });

  it("frees a card seat only behind a second tap, with the reminder to refund in Stripe first", async () => {
    const db = testDb();
    const p = { ...person, sessionId: "cs_1", amountLei: 200 };
    await recordCardPayment(db, p, NOW, "c1");
    const html = adminPage({
      email: "a@x.ro",
      workshops: [craciun],
      left: { [craciun.id]: 7 },
      bookings: await bookingsFor(db, [craciun.id]),
      requests: [],
    });
    expect(html).toContain("<summary>Eliberează locul</summary>");
    expect(html).toContain("refund în Stripe");
    expect(html).toContain('value="cancelled" class="ghost">Da, eliberează locul');
    expect(html).not.toContain('value="paid"');
  });
});

describe("form messages (a copy of the emails)", () => {
  it("accepts only a known form with short text answers", () => {
    expect(parseRequest({ kind: "oferta", fields: { Nume: "Ana", email: "a@x.ro" } })).toEqual({
      kind: "oferta",
      fields: { Nume: "Ana", email: "a@x.ro" },
    });
    expect(parseRequest({ kind: "spam", fields: { a: "b" } })).toBeNull();
    expect(parseRequest({ kind: "contact", fields: {} })).toBeNull();
    expect(parseRequest({ kind: "contact", fields: { a: 1 } })).toBeNull();
    expect(
      parseRequest({ kind: "contact", fields: Object.fromEntries(Array.from({ length: 16 }, (_, i) => [i, "x"])) }),
    ).toBeNull();
    expect(parseRequest({ kind: "contact", fields: { Mesaj: "x".repeat(9000) } })!.fields.Mesaj).toHaveLength(5000);
    expect(parseRequest(null)).toBeNull();
  });

  it("keeps them newest first, deletes them after 12 months, and shows them escaped on Alessia's page", async () => {
    const db = testDb();
    const year = 365 * 24 * 3600 * 1000;
    await saveRequest(db, { id: "r1", kind: "contact", fields: { Nume: "Old" } }, NOW - year - 1);
    await saveRequest(
      db,
      { id: "r2", kind: "oferta", fields: { Nume: "Ana <b>", Firmă: "SRL", email: "a@x.ro" } },
      NOW,
    );
    expect((await recentRequests(db)).map((r) => r.id)).toEqual(["r2", "r1"]);
    await purgeRequests(db, NOW);
    const left = await recentRequests(db);
    expect(left.map((r) => r.id)).toEqual(["r2"]);
    const html = adminPage({ email: "a@x.ro", workshops: [], left: {}, bookings: [], requests: left });
    expect(html).toContain("Cerere de ofertă");
    expect(html).toContain("Ana &lt;b&gt; · SRL");
    expect(html).toContain('href="mailto:a@x.ro"');
  });

  it("a new message waits for „Marchează ca văzut”, then shows when it was seen", async () => {
    const db = testDb();
    await saveRequest(db, { id: "r1", kind: "contact", fields: { Nume: "Ana" } }, NOW);
    let [r] = await recentRequests(db);
    expect(r!.seen_at).toBeNull();
    let html = adminPage({ email: "a@x.ro", workshops: [], left: {}, bookings: [], requests: [r!] });
    expect(html).toContain('value="seen"');
    expect(html).toMatch(/Mesaje din formulare <i class="tag">1 nou<\/i>/);
    expect(await markSeen(db, "r1", NOW + 1000)).toBe(true);
    expect(await markSeen(db, "r1", NOW + 2000)).toBe(false); // already seen: the first time stays
    [r] = await recentRequests(db);
    expect(r!.seen_at).toBe(NOW + 1000);
    html = adminPage({ email: "a@x.ro", workshops: [], left: {}, bookings: [], requests: [r!] });
    expect(html).not.toContain('value="seen"');
    expect(html).toContain("văzut ");
  });
});

describe("the day-of list, the archive and the table for Excel", () => {
  it("lists who paid, alphabetically, with phone and photo consent; transfers still waiting apart", async () => {
    const db = testDb();
    await addManual(db, { ...person, name: "Zoe", photoConsent: true }, NOW, "m1");
    await addManual(db, { ...person, name: "Ana <b>", photoConsent: false }, NOW, "m2");
    await holdSeat(db, { ...person, name: "Ion" }, NOW, "t1");
    const html = participantsPage(
      { id: craciun.id, title: craciun.title, date: craciun.date, time: craciun.time },
      await bookingsFor(db, [craciun.id]),
    );
    expect(html.indexOf("Ana &lt;b&gt;")).toBeLessThan(html.indexOf("Zoe")); // alphabetical, escaped
    expect(html).toContain("2 participanți · 1 cu acord foto");
    expect(html).toContain("Așteaptă transferul");
    expect(html).toContain("Ion");
  });

  it("writes a CSV that Excel opens with diacritics, and never as a formula", async () => {
    const db = testDb();
    await addManual(db, { ...person, name: "=HYPERLINK(1)", phone: "+40 700" }, NOW, "m1");
    const csv = bookingsCsv(await bookingsFor(db, [craciun.id]));
    expect(csv.startsWith("\uFEFFNume;Email;Telefon;Adresa de facturare;Acord foto")).toBe(true);
    expect(csv).toContain(";Str. Lalelelor 1, București;");
    expect(csv).toContain("'=HYPERLINK(1);");
    expect(csv).toContain(";'+40 700;");
  });

  it("keeps workshops already held in an archive, newest first", async () => {
    const db = testDb();
    const later = Date.parse("2026-12-20T10:00:00Z");
    await addManual(db, person, NOW, "m1"); // Crăciun, 6 Dec
    expect(await pastWithBookings(db, NOW)).toEqual([]); // still upcoming on 24 Nov
    expect(await pastWithBookings(db, later)).toEqual([{ id: craciun.id, paid: 1 }]);
    const html = adminPage({
      email: "a@x.ro",
      workshops: [],
      left: {},
      bookings: [],
      requests: [],
      past: [{ id: craciun.id, title: craciun.title, date: craciun.date, time: craciun.time, paid: 1 }],
    });
    expect(html).toContain("Ateliere trecute");
    expect(html).toContain(`/admin?lista=${craciun.id}`);
    expect(html).toContain(`/admin?export=${craciun.id}`);
  });
});

describe("Stripe webhook signature", () => {
  const secret = "whsec_test_secret";
  const body = JSON.stringify({ id: "evt_1", type: "checkout.session.completed" });
  const t = 1_800_000_000;
  const sign = (payload: string, key = secret) => createHmac("sha256", key).update(payload).digest("hex");

  it("accepts Stripe's signature and refuses everything else", async () => {
    const good = `t=${t},v1=${sign(`${t}.${body}`)}`;
    expect(await verifyStripeSignature(body, good, secret, t + 10)).toBe(true);
    expect(await verifyStripeSignature(body + " ", good, secret, t + 10)).toBe(false); // body changed
    expect(await verifyStripeSignature(body, `t=${t},v1=${sign(`${t}.${body}`, "whsec_other")}`, secret, t)).toBe(
      false,
    );
    expect(await verifyStripeSignature(body, good, secret, t + 301)).toBe(false); // too old: a replay
    expect(await verifyStripeSignature(body, null, secret, t)).toBe(false);
    expect(await verifyStripeSignature(body, "garbage", secret, t)).toBe(false);
    expect(await verifyStripeSignature(body, good, "", t)).toBe(false); // not configured: refuse
  });
});

describe("reading a paid Checkout Session", () => {
  const withLink = { ...craciun, stripe: { url: "https://buy.stripe.com/test_x", linkId: "plink_test_craciun" } };
  beforeAll(() => {
    ATELIERE.splice(ATELIERE.indexOf(craciun), 1, withLink);
  });
  afterAll(() => {
    ATELIERE.splice(ATELIERE.indexOf(withLink), 1, craciun);
  });
  const session = {
    id: "cs_test_1",
    payment_link: "plink_test_craciun",
    payment_status: "paid",
    amount_total: 20000,
    customer_details: {
      name: "Ana Pop",
      email: "ana@example.ro",
      phone: "+40700000000",
      address: { line1: "Str. Lalelelor 1", line2: null, postal_code: "010101", city: "București", country: "RO" },
    },
    custom_fields: [{ key: "acordfoto", dropdown: { value: "da" } }],
  };

  it("maps the link to its workshop, with the client's details and the photo consent", () => {
    expect(cardPaymentFrom({ type: "checkout.session.completed", data: { object: session } })).toEqual({
      sessionId: "cs_test_1",
      workshopId: craciun.id,
      name: "Ana Pop",
      email: "ana@example.ro",
      phone: "+40700000000",
      address: "Str. Lalelelor 1, 010101 București, RO",
      photoConsent: true,
      amountLei: 200,
    });
  });

  it("ignores unpaid sessions, other events and links that aren't ours", () => {
    const ev = (type: string, o: object) => cardPaymentFrom({ type, data: { object: { ...session, ...o } } });
    expect(ev("checkout.session.completed", { payment_status: "unpaid" })).toBeNull();
    expect(ev("checkout.session.expired", {})).toBeNull();
    expect(ev("checkout.session.completed", { payment_link: "plink_someone_else" })).toBeNull();
    expect(ev("checkout.session.async_payment_succeeded", {})).not.toBeNull();
  });
});

describe("the Payment Link's limit follows the transfer holds", () => {
  const calls: { url: string; body: string }[] = [];
  const fakeFetch = (async (url: string, init: RequestInit) => {
    calls.push({ url, body: String(init.body) });
    return new Response("{}", { status: 200 });
  }) as unknown as typeof fetch;

  it("lowers the limit by the holds, and switches the link off when the card seats are gone", async () => {
    const base = { linkId: "plink_1", seats: 8, cardFreed: 0, secretKey: "rk_test" };
    expect(await syncLinkLimit({ ...base, holds: 2, cardPaid: 3 }, fakeFetch)).toEqual({ active: true, limit: 6 });
    expect(calls.at(-1)!.url).toBe("https://api.stripe.com/v1/payment_links/plink_1");
    expect(decodeURIComponent(calls.at(-1)!.body)).toContain("restrictions[completed_sessions][limit]=6");
    expect(await syncLinkLimit({ ...base, holds: 3, cardPaid: 5 }, fakeFetch)).toEqual({ active: false });
    expect(calls.at(-1)!.body).toBe("active=false");
  });

  it("gives back to the link the card seats Alessia freed (Stripe still counts their checkouts)", async () => {
    const base = { linkId: "plink_1", seats: 8, holds: 0, secretKey: "rk_test" };
    // 8 seats, 8 card checkouts, 1 refunded and freed: one seat open again, so Stripe must allow a 9th checkout
    expect(await syncLinkLimit({ ...base, cardPaid: 7, cardFreed: 1 }, fakeFetch)).toEqual({ active: true, limit: 9 });
    expect(await syncLinkLimit({ ...base, cardPaid: 8, cardFreed: 1 }, fakeFetch)).toEqual({ active: false });
  });
});

describe("Alessia's page: the Cloudflare Access token", () => {
  const team = "ava-test";
  const aud = "aud-tag-123";
  const b64 = (o: object | Uint8Array) =>
    Buffer.from(o instanceof Uint8Array ? o : JSON.stringify(o)).toString("base64url");
  let keys: CryptoKeyPair;
  let certsFetch: typeof fetch;
  beforeAll(async () => {
    keys = (await crypto.subtle.generateKey(
      { name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" },
      true,
      ["sign", "verify"],
    )) as CryptoKeyPair;
    const jwk = { ...(await crypto.subtle.exportKey("jwk", keys.publicKey)), kid: "k1" };
    certsFetch = (async () => new Response(JSON.stringify({ keys: [jwk] }))) as unknown as typeof fetch;
  });
  const token = async (claims: object, kid = "k1") => {
    const h = b64({ alg: "RS256", kid });
    const p = b64(claims);
    const sig = new Uint8Array(
      await crypto.subtle.sign("RSASSA-PKCS1-v1_5", keys.privateKey, new TextEncoder().encode(`${h}.${p}`)),
    );
    return `${h}.${p}.${b64(sig)}`;
  };
  const good = {
    aud: [aud],
    iss: `https://${team}.cloudflareaccess.com`,
    exp: 2_000_000_000,
    email: "alessia@example.ro",
  };

  it("lets in only a valid, fresh token for this application", async () => {
    const { accessEmail } = await import("../../worker/access");
    const now = 1_900_000_000;
    expect(await accessEmail(await token(good), team, aud, now, certsFetch)).toBe("alessia@example.ro");
    expect(await accessEmail(await token({ ...good, aud: ["other-app"] }), team, aud, now, certsFetch)).toBeNull();
    expect(
      await accessEmail(await token({ ...good, iss: "https://evil.cloudflareaccess.com" }), team, aud, now, certsFetch),
    ).toBeNull();
    expect(await accessEmail(await token({ ...good, exp: now - 1 }), team, aud, now, certsFetch)).toBeNull();
    expect(await accessEmail(await token(good, "unknown-kid"), team, aud, now, certsFetch)).toBeNull();
    const t = await token(good);
    const tampered = t
      .split(".")
      .map((part, i) => (i === 1 ? b64({ ...good, email: "intruder@x.ro" }) : part))
      .join(".");
    expect(await accessEmail(tampered, team, aud, now, certsFetch)).toBeNull();
    expect(await accessEmail(null, team, aud, now, certsFetch)).toBeNull();
    expect(await accessEmail(await token(good), undefined, aud, now, certsFetch)).toBeNull(); // not configured: closed
  });
});
