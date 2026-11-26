// Alessia's page (/admin): the upcoming group workshops, who signed up, the bank transfers waiting for her „Plătit” or
// „Anulează”, „Eliberează locul” for a card seat refunded in Stripe, a form to add someone by hand (cash, a phone call, Instagram) and the copies of the form messages. Plain HTML made by the Worker (not
// part of the static site), readable on her iPhone.
import type { Atelier } from "../src/content/ateliere";
import { dateParts } from "../src/lib/dates";
import type { Booking } from "./bookings";
import type { FormRequest } from "./requests";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const when = (ms: number) =>
  new Intl.DateTimeFormat("ro-RO", {
    timeZone: "Europe/Bucharest",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(ms));

const STATUS: Record<Booking["status"], string> = {
  paid: "plătit",
  pending: "așteaptă transferul",
  expired: "expirat",
  cancelled: "anulat",
};

const METHOD: Record<Booking["method"], (b: Booking) => string> = {
  card: () => "card",
  transfer: (b) => `transfer, ref. ${esc(b.id)}`,
  manual: () => "adăugat de tine",
};

function row(b: Booking): string {
  const pending = b.status === "pending";
  const manual = b.method === "manual" && b.status === "paid";
  const card = b.method === "card" && b.status === "paid";
  const form = (buttons: string) =>
    `<form method="post" class="act"><input type="hidden" name="id" value="${esc(b.id)}">${buttons}</form>`;
  // a card seat is freed only after a second tap, with what to do in Stripe first: it can't be undone here
  const actions = card
    ? `<details class="free"><summary>Eliberează locul</summary>
         <p class="m">Banii nu se întorc de aici: fă întâi refund în Stripe, dacă e cazul (sau mută persoana la alt atelier).</p>
         ${form(`<button name="action" value="cancelled" class="ghost">Da, eliberează locul</button>`)}
       </details>`
    : pending || manual
      ? form(
          `${pending ? `<button name="action" value="paid">Plătit</button>` : ""}<button name="action" value="cancelled" class="ghost">Anulează</button>`,
        )
      : "";
  const until = b.status === "pending" && b.expires_at ? ` · până la ${when(b.expires_at)}` : "";
  return `<li class="${b.status}">
    <div><b>${esc(b.name)}</b> · ${METHOD[b.method](b)} · ${b.amount_lei} lei</div>
    <div class="m">${[
      b.email && `<a href="mailto:${esc(b.email)}">${esc(b.email)}</a>`,
      b.phone && `<a href="tel:${esc(b.phone)}">${esc(b.phone)}</a>`,
      b.address && esc(b.address),
      `acord foto: ${b.photo_consent ? "da" : "nu"}`,
    ]
      .filter(Boolean)
      .join(" · ")}</div>
    <div class="m">${STATUS[b.status]}${until} · înscris ${when(b.created_at)}</div>
    ${actions}
  </li>`;
}

/** Someone who signed up outside the site: the seat counts on the site and in the Stripe link like any other. */
function addForm(workshops: Atelier[], left: Record<string, number>): string {
  const open = workshops.filter((a) => (left[a.id] ?? 0) > 0);
  if (!open.length) return "";
  const options = open
    .map((a) => {
      const d = dateParts(a.date, "ro");
      return `<option value="${esc(a.id)}">${esc(a.title)} · ${d.day} ${d.month} (${left[a.id]} locuri)</option>`;
    })
    .join("");
  return `<details class="add"><summary>Adaugă o înscriere (cash, telefon, Instagram)</summary>
    <form method="post">
      <input type="hidden" name="action" value="add">
      <label for="a-w">Atelierul</label><select id="a-w" name="workshop">${options}</select>
      <label for="a-n">Nume și prenume</label><input id="a-n" name="name" required autocomplete="off">
      <label for="a-p">Telefon (opțional)</label><input id="a-p" name="phone" type="tel" autocomplete="off">
      <label for="a-e">Email (opțional)</label><input id="a-e" name="email" type="email" autocomplete="off">
      <label for="a-a">Adresa de facturare (opțional)</label><input id="a-a" name="address" autocomplete="off">
      <label class="chk"><input name="photo" type="checkbox"> Acord foto</label>
      <button>Adaugă, e plătit</button>
    </form>
  </details>`;
}

const KIND = { contact: "Mesaj din Contact", oferta: "Cerere de ofertă" } as const;

/** One message, closed: who and when; open: every answer, as in the email. */
function request(r: FormRequest): string {
  const who = [r.fields["Nume"], r.fields["Firmă"]].filter(Boolean).map((v) => esc(v!));
  const value = (k: string, v: string) =>
    k === "email"
      ? `<a href="mailto:${esc(v)}">${esc(v)}</a>`
      : k === "Telefon" && v !== "—"
        ? `<a href="tel:${esc(v)}">${esc(v)}</a>`
        : esc(v);
  const isNew = r.seen_at === null;
  const seen = isNew
    ? `<form method="post" class="act"><input type="hidden" name="id" value="${esc(r.id)}"><button name="action" value="seen" class="ghost">Marchează ca văzut</button></form>`
    : `<p class="m">văzut ${when(r.seen_at!)}</p>`;
  return `<li class="${isNew ? "new" : "seen"}"><details><summary><span>${isNew ? `<i class="tag">nou</i> ` : ""}<b>${KIND[r.kind]}</b> · ${[...who, when(r.created_at)].join(" · ")}</span></summary>
    <dl>${Object.entries(r.fields)
      .map(([k, v]) => `<dt>${esc(k)}</dt><dd>${value(k, v)}</dd>`)
      .join("")}</dl>${seen}</details></li>`;
}

/** Each page's shell: readable on Alessia's iPhone, and a nice icon if she adds it to her home screen. */
function shell(title: string, body: string): string {
  return `<!doctype html><html lang="ro"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${esc(title)}</title>
<link rel="apple-touch-icon" href="/apple-icon.png"><meta name="apple-mobile-web-app-title" content="AVA Înscrieri">
<style>${STYLE}</style></head><body><main>
${body}
</main></body></html>`;
}

const STYLE = `*{box-sizing:border-box}body{margin:0;font:16px/1.5 system-ui,sans-serif;background:#F4EDE4;color:#3A2A20}
main{max-width:760px;margin:0 auto;padding:24px 16px 64px}
h1{font-size:26px;margin:0 0 4px}h2{font-size:19px;margin:32px 0 2px}
.m{color:#6B5444;font-size:14px;margin:2px 0}
ul{list-style:none;padding:0;margin:12px 0}
li{background:#FBF7F1;border-radius:14px;padding:12px 14px;margin:8px 0;box-shadow:0 0 0 1px rgb(58 42 32/.08)}
li.pending{box-shadow:0 0 0 2px #9C472C}li.expired,li.cancelled{opacity:.6}
.act{display:flex;gap:8px;margin-top:10px}
.free summary{min-height:44px;display:inline-flex;align-items:center;font-size:15px;color:#9C472C;cursor:pointer}
button{min-height:44px;padding:0 18px;border-radius:999px;border:0;background:#2F5E50;color:#fff;font:600 15px system-ui}
button.ghost{background:transparent;color:#3A2A20;box-shadow:inset 0 0 0 1px #3A2A20}
.notice{background:#E6EFE9;border-radius:12px;padding:10px 14px}
a{color:inherit}
.add{margin:20px 0 0;background:#FBF7F1;border-radius:14px;padding:12px 14px;box-shadow:0 0 0 1px rgb(58 42 32/.08)}
.add summary{min-height:44px;display:flex;align-items:center;font-weight:600;cursor:pointer}
.add form{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;margin-top:8px}
.add label{font-size:14px;color:#6B5444;margin-top:6px}
.add input:not([type=checkbox]),.add select{width:100%;min-height:44px;padding:0 12px;border-radius:10px;border:1px solid #CDBBA6;background:#fff;font:16px system-ui;color:#3A2A20}
.add .chk{display:flex;align-items:center;gap:8px;min-height:44px;color:#3A2A20}
.add .chk input{width:20px;height:20px}
.add button{margin-top:8px}
li details summary{min-height:44px;display:flex;align-items:center;cursor:pointer}
dl{margin:8px 0 0;display:grid;grid-template-columns:minmax(0,1fr);gap:0}
dt{font-size:14px;color:#6B5444;margin-top:8px}
.tag{font-style:normal;font-size:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;background:#9C472C;color:#fff;border-radius:999px;padding:2px 8px;vertical-align:middle}
li.new{box-shadow:0 0 0 2px #9C472C}li.seen{opacity:.75}dd{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}
.links{display:flex;flex-wrap:wrap;gap:4px 16px;margin:6px 0 0}
.links a{display:inline-flex;align-items:center;min-height:44px;font-size:15px;font-weight:600;color:#2F5E50}
.back{display:inline-flex;align-items:center;min-height:44px;font-size:15px;color:#6B5444}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{text-align:left;font-size:13px;color:#6B5444;font-weight:500;padding:6px 8px;border-bottom:1px solid #CDBBA6}
td{padding:10px 8px;border-bottom:1px solid rgb(58 42 32/.1);vertical-align:top}
td .m{overflow-wrap:anywhere}td.n{color:#6B5444;font-variant-numeric:tabular-nums;width:1.5em}
td a[href^="tel:"]{white-space:nowrap}
@media print{.links,.back,.noprint{display:none}body{background:#fff}main{padding:0}}`;

/** „Plătit cu cardul”, „transfer”, „cash / telefon”: how someone paid, in a word. */
const PAID_BY: Record<Booking["method"], string> = { card: "card", transfer: "transfer", manual: "adăugat de tine" };

/** Links of a workshop: the day-of list and the table for Excel (both behind Cloudflare Access, like this page). */
const links = (id: string) =>
  `<p class="links"><a href="/admin?lista=${encodeURIComponent(id)}">Lista pentru ziua atelierului</a><a href="/admin?export=${encodeURIComponent(id)}">Tabel pentru Excel (CSV)</a></p>`;

/** A workshop's name and day; a past one may already be gone from ateliere.ts, then its id stands in. */
export type WorkshopLabel = { id: string; title: string; date: string | null; time: string | null };
const dayLine = (w: WorkshopLabel) => {
  if (!w.date) return "";
  const d = dateParts(w.date, "ro");
  return `${d.weekday}, ${d.day} ${d.month} ${d.year}${w.time ? `, ora ${w.time}` : ""}`;
};

export function adminPage(opts: {
  email: string;
  workshops: Atelier[];
  left: Record<string, number>;
  bookings: Booking[];
  requests: FormRequest[];
  /** Workshops already held that had sign-ups, newest first. */
  past?: (WorkshopLabel & { paid: number })[];
  notice?: string;
}): string {
  const sections = opts.workshops
    .map((a) => {
      const d = dateParts(a.date, "ro");
      const list = opts.bookings.filter((b) => b.workshop_id === a.id);
      return `<section>
        <h2>${esc(a.title)}</h2>
        <p class="m">${d.weekday}, ${d.day} ${d.month}${a.time ? `, ora ${a.time}` : ""} · ${opts.left[a.id] ?? 0} locuri libere din ${a.seats}</p>
        ${list.length ? links(a.id) : ""}
        ${list.length ? `<ul>${list.map(row).join("")}</ul>` : `<p class="m">Încă nu s-a înscris nimeni.</p>`}
      </section>`;
    })
    .join("");
  const past = opts.past ?? [];
  const archive = past.length
    ? `<h2>Ateliere trecute</h2>
<ul>${past
        .map(
          (w) => `<li><div><b>${esc(w.title)}</b></div>
  <div class="m">${[dayLine(w), `${w.paid} ${w.paid === 1 ? "participant" : "participanți"}`].filter(Boolean).join(" · ")}</div>
  ${links(w.id)}</li>`,
        )
        .join("")}</ul>`
    : "";
  const n = opts.requests.filter((r) => r.seen_at === null).length;
  return shell(
    "Înscrieri · AVA Art & Soul",
    `<h1>Înscrieri la atelierele de grup</h1>
<p class="m">Conectată ca ${esc(opts.email)}</p>
${opts.notice ? `<p class="notice" role="status">${esc(opts.notice)}</p>` : ""}
${addForm(opts.workshops, opts.left)}
${sections || `<p>Nu e niciun atelier programat.</p>`}
<h2>Mesaje din formulare${n ? ` <i class="tag">${n} ${n === 1 ? "nou" : "noi"}</i>` : ""}</h2>
<p class="m">O copie a fiecărui mesaj din Contact și din „Cere o ofertă”, în caz că emailul nu ajunge. Se șterg singure după 12 luni.</p>
${opts.requests.length ? `<ul>${opts.requests.map(request).join("")}</ul>` : `<p class="m">Încă n-a scris nimeni.</p>`}
${archive}`,
  );
}

/**
 * The list for the day of the workshop: who paid (by card, transfer or added by hand), with phone and photo consent,
 * in alphabetical order; below it, transfers still waiting. Prints cleanly too.
 */
export function participantsPage(w: WorkshopLabel, bookings: Booking[]): string {
  const paid = bookings.filter((b) => b.status === "paid").sort((a, b) => a.name.localeCompare(b.name, "ro"));
  const waiting = bookings.filter((b) => b.status === "pending");
  const photo = paid.filter((b) => b.photo_consent).length;
  const rows = paid
    .map(
      (
        b,
        i,
      ) => `<tr><td class="n">${i + 1}</td><td><b>${esc(b.name)}</b><div class="m">${[PAID_BY[b.method], b.email && esc(b.email)].filter(Boolean).join(" · ")}</div></td>
<td>${b.phone ? `<a href="tel:${esc(b.phone)}">${esc(b.phone)}</a>` : "—"}</td><td>${b.photo_consent ? "da" : "<b>nu</b>"}</td></tr>`,
    )
    .join("");
  return shell(
    `Lista · ${w.title}`,
    `<a class="back" href="/admin">‹ Înapoi la înscrieri</a>
<h1>${esc(w.title)}</h1>
<p class="m">${[dayLine(w), `${paid.length} ${paid.length === 1 ? "participant" : "participanți"}`, `${photo} cu acord foto`].filter(Boolean).join(" · ")}</p>
${
  paid.length
    ? `<table><thead><tr><th></th><th>Nume</th><th>Telefon</th><th>Foto</th></tr></thead><tbody>${rows}</tbody></table>`
    : `<p class="m">Nu e încă nimeni cu plata confirmată.</p>`
}
${
  waiting.length
    ? `<h2>Așteaptă transferul</h2><ul>${waiting.map((b) => `<li><b>${esc(b.name)}</b> · ref. ${esc(b.id)}${b.phone ? ` · <a href="tel:${esc(b.phone)}">${esc(b.phone)}</a>` : ""}</li>`).join("")}</ul>`
    : ""
}
<p class="links noprint"><a href="/admin?export=${encodeURIComponent(w.id)}">Tabel pentru Excel (CSV)</a></p>`,
  );
}

/** A cell that Excel won't read as a formula (a name like „=SUM(…)” typed into the sign-up form). */
const cell = (v: string | number) => {
  let s = String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** Every sign-up of a workshop, for Excel or Numbers: semicolons (Romanian Excel) and a BOM so ă, ș, ț show right. */
export function bookingsCsv(bookings: Booking[]): string {
  const STATUS_CSV: Record<Booking["status"], string> = {
    paid: "plătit",
    pending: "așteaptă transferul",
    expired: "expirat",
    cancelled: "anulat",
  };
  const head = [
    "Nume",
    "Email",
    "Telefon",
    "Adresa de facturare",
    "Acord foto",
    "Plată",
    "Stare",
    "Sumă (lei)",
    "Înscris la",
    "Referință",
  ];
  const rows = bookings.map((b) =>
    [
      b.name,
      b.email,
      b.phone,
      b.address,
      b.photo_consent ? "da" : "nu",
      PAID_BY[b.method],
      STATUS_CSV[b.status],
      b.amount_lei,
      when(b.created_at),
      b.id,
    ]
      .map(cell)
      .join(";"),
  );
  return "\uFEFF" + [head.join(";"), ...rows].join("\r\n") + "\r\n";
}
