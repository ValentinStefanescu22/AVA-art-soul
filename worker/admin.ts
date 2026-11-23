// Alessia's page (/admin): the upcoming group workshops, who signed up, and the bank transfers waiting for her
// „Plătit” or „Anulează”. Plain HTML made by the Worker (not part of the static site), readable on her iPhone.
import type { Atelier } from "../src/content/ateliere";
import { dateParts } from "../src/lib/dates";
import type { Booking } from "./bookings";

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

function row(b: Booking): string {
  const actions =
    b.status === "pending"
      ? `<form method="post" class="act">
           <input type="hidden" name="id" value="${esc(b.id)}">
           <button name="action" value="paid">Plătit</button>
           <button name="action" value="cancelled" class="ghost">Anulează</button>
         </form>`
      : "";
  const until = b.status === "pending" && b.expires_at ? ` · până la ${when(b.expires_at)}` : "";
  return `<li class="${b.status}">
    <div><b>${esc(b.name)}</b> · ${b.method === "card" ? "card" : `transfer, ref. ${esc(b.id)}`} · ${b.amount_lei} lei</div>
    <div class="m"><a href="mailto:${esc(b.email)}">${esc(b.email)}</a>${b.phone ? ` · <a href="tel:${esc(b.phone)}">${esc(b.phone)}</a>` : ""} · acord foto: ${b.photo_consent ? "da" : "nu"}</div>
    <div class="m">${STATUS[b.status]}${until} · înscris ${when(b.created_at)}</div>
    ${actions}
  </li>`;
}

export function adminPage(opts: {
  email: string;
  workshops: Atelier[];
  left: Record<string, number>;
  bookings: Booking[];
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
body{margin:0;font:16px/1.5 system-ui,sans-serif;background:#F4EDE4;color:#3A2A20}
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
</style></head><body><main>
<h1>Înscrieri la atelierele de grup</h1>
<p class="m">Conectată ca ${esc(opts.email)}</p>
${opts.notice ? `<p class="notice" role="status">${esc(opts.notice)}</p>` : ""}
${sections || `<p>Nu e niciun atelier programat.</p>`}
</main></body></html>`;
}
