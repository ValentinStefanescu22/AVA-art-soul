// Alessia's page (/admin): the upcoming group workshops, who signed up, the bank transfers waiting for her „Plătit” or
// „Anulează”, a form to add someone by hand (cash, a phone call, Instagram) and the copies of the form messages. Plain HTML made by the Worker (not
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
  const actions =
    pending || manual
      ? `<form method="post" class="act">
           <input type="hidden" name="id" value="${esc(b.id)}">
           ${pending ? `<button name="action" value="paid">Plătit</button>` : ""}
           <button name="action" value="cancelled" class="ghost">Anulează</button>
         </form>`
      : "";
  const until = b.status === "pending" && b.expires_at ? ` · până la ${when(b.expires_at)}` : "";
  return `<li class="${b.status}">
    <div><b>${esc(b.name)}</b> · ${METHOD[b.method](b)} · ${b.amount_lei} lei</div>
    <div class="m">${[
      b.email && `<a href="mailto:${esc(b.email)}">${esc(b.email)}</a>`,
      b.phone && `<a href="tel:${esc(b.phone)}">${esc(b.phone)}</a>`,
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
  return `<li><details><summary><span><b>${KIND[r.kind]}</b> · ${[...who, when(r.created_at)].join(" · ")}</span></summary>
    <dl>${Object.entries(r.fields)
      .map(([k, v]) => `<dt>${esc(k)}</dt><dd>${value(k, v)}</dd>`)
      .join("")}</dl></details></li>`;
}

export function adminPage(opts: {
  email: string;
  workshops: Atelier[];
  left: Record<string, number>;
  bookings: Booking[];
  requests: FormRequest[];
  notice?: string;
}): string {
  const sections = opts.workshops
    .map((a) => {
      const d = dateParts(a.date, "ro");
      const list = opts.bookings.filter((b) => b.workshop_id === a.id);
      return `<section>
        <h2>${esc(a.title)}</h2>
        <p class="m">${d.weekday}, ${d.day} ${d.month}${a.time ? `, ora ${a.time}` : ""} · ${opts.left[a.id] ?? 0} locuri libere din ${a.seats}</p>
        ${list.length ? `<ul>${list.map(row).join("")}</ul>` : `<p class="m">Încă nu s-a înscris nimeni.</p>`}
      </section>`;
    })
    .join("");
  return `<!doctype html><html lang="ro"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Înscrieri · AVA Art &amp; Soul</title>
<style>
*{box-sizing:border-box}body{margin:0;font:16px/1.5 system-ui,sans-serif;background:#F4EDE4;color:#3A2A20}
main{max-width:760px;margin:0 auto;padding:24px 16px 64px}
h1{font-size:26px;margin:0 0 4px}h2{font-size:19px;margin:32px 0 2px}
.m{color:#6B5444;font-size:14px;margin:2px 0}
ul{list-style:none;padding:0;margin:12px 0}
li{background:#FBF7F1;border-radius:14px;padding:12px 14px;margin:8px 0;box-shadow:0 0 0 1px rgb(58 42 32/.08)}
li.pending{box-shadow:0 0 0 2px #9C472C}li.expired,li.cancelled{opacity:.6}
.act{display:flex;gap:8px;margin-top:10px}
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
dt{font-size:14px;color:#6B5444;margin-top:8px}dd{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}
</style></head><body><main>
<h1>Înscrieri la atelierele de grup</h1>
<p class="m">Conectată ca ${esc(opts.email)}</p>
${opts.notice ? `<p class="notice" role="status">${esc(opts.notice)}</p>` : ""}
${addForm(opts.workshops, opts.left)}
${sections || `<p>Nu e niciun atelier programat.</p>`}
<h2>Mesaje din formulare</h2>
<p class="m">O copie a fiecărui mesaj din Contact și din „Cere o ofertă”, în caz că emailul nu ajunge. Se șterg singure după 12 luni.</p>
${opts.requests.length ? `<ul>${opts.requests.map(request).join("")}</ul>` : `<p class="m">Încă n-a scris nimeni.</p>`}
</main></body></html>`;
}
