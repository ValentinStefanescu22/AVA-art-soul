import { todayInBucharest, upcoming } from "@/lib/dates";
import type { Locale } from "@/lib/i18n";

// The group workshops (Ateliere de grup), the file Vali updates when Alessia sets a new date.
// The site shows the nearest upcoming one on Acasă (announcement strip + „Următorul atelier”) and all upcoming ones on
// „Ateliere de grup”. Past dates disappear by themselves at the next build (CI rebuilds every night).
//
// To add a workshop: copy a block, change the fields, keep the dates in YYYY-MM-DD. Unknown details stay null and
// show as a visible [PLACEHOLDER] until filled in.
//
// English (the /en pages) is optional: `en: { title, description, zone }`. Any part left out, or the whole `en`,
// shows the Romanian text instead, so a new workshop can go up in Romanian only.

export type Atelier = {
  /** Unique, e.g. "2026-12-06-craciun". Used in links and tests. */
  id: string;
  /** Day of the workshop, YYYY-MM-DD (Bucharest time). */
  date: string;
  /** Start time "HH:MM", or null while it isn't decided ([ORA]). */
  time: string | null;
  /** 3, or [2, 3] when it isn't fixed („2–3 ore”). */
  durationHours: number | readonly [number, number];
  title: string;
  /** One or two sentences, shown on the ticket. */
  description: string;
  /** Where: the address, or the area / partner place (CLAUDE.md, „Locație”); null while unknown ([LOCAȚIA]). */
  zone: string | null;
  priceLei: number;
  seats: number;
  /** Set by hand for now; from E8 the payment Worker reports the seats left live. */
  soldOut: boolean;
  /** The warm string of Christmas lights along the top of its ticket on „Ateliere de grup”. */
  garland: boolean;
  /**
   * Card payment (E8): the workshop's Stripe Payment Link, both its address (buy.stripe.com/… or book.stripe.com/…) and its id (plink_…),
   * as Stripe shows them on the link's page. null until the link exists: „Mă înscriu” then leads to Contact.
   * Set the link's „After payment” page to /ro/multumim?atelier=<this workshop's id> and its limit to `seats`.
   */
  stripe: { url: string; linkId: string } | null;
  /** Optional English texts for /en; whatever is missing falls back to the Romanian above. */
  en?: { title?: string; description?: string; zone?: string };
};

export const ATELIERE: Atelier[] = [
  {
    id: "2026-11-15-socializare",
    date: "2026-11-15",
    time: "17:00",
    durationHours: 3,
    title: "Atelier de ceramică & socializare",
    description:
      "O seară liniștită cu lut, culoare și oameni noi. Modelăm împreună, apoi îți pictezi piesa cu underglaze, culori speciale pentru ceramică, iar între timp povestim și ne bucurăm de o băutură și o gustare făcute în casă.",
    zone: "Cotroceni, sector 5",
    priceLei: 200,
    seats: 8,
    soldOut: true,
    garland: false,
    stripe: null,
    // en: Claude; approved by Vali, 2026-11-27
    en: {
      title: "Ceramics & socialising workshop",
      description:
        "A quiet evening with clay, colour and new people. We shape our pieces together, then you paint yours with underglaze, special colours for ceramics, and in between we chat and enjoy a homemade drink and snack.",
      zone: "Cotroceni, Sector 5",
    },
  },
  {
    id: "2026-12-06-craciun",
    date: "2026-12-06",
    time: "16:00",
    durationHours: 3,
    title: "Atelier cu tematică de Crăciun",
    description:
      "În spiritul sărbătorilor: ceramică și pictură pe ceramică în același atelier, cu pauze de socializare și gustări.",
    // The exact address on the ticket (Vali, 25 nov 2026; CLAUDE.md, „Locație”).
    zone: "Strada Sfântul Elefterie 31, Cotroceni, sector 5",
    priceLei: 200,
    seats: 8,
    soldOut: true,
    garland: true,
    // Sold out before Stripe went Live (26 nov 2026): no card link
    stripe: null,
    // en: Claude; approved by Vali, 2026-11-27
    en: {
      title: "Christmas-themed workshop",
      description:
        "In the spirit of the holidays: ceramics and painting on ceramics in the same workshop, with breaks to socialise and snacks.",
      zone: "31 Sfântul Elefterie Street, Cotroceni, Sector 5",
    },
  },
  {
    id: "2026-12-13-vision-board",
    date: "2026-12-13",
    time: "15:00",
    durationHours: [2, 3],
    title: "Atelier Vision Board „New Year Better Me”",
    // First sentence from Vali (23 nov 2026); the rest propus de Claude, aprobat de Vali (27 nov 2026).
    description:
      "Savurăm băuturi bune, alături de oameni frumoși. Ne oprim din graba de sfârșit de an, privim cu blândețe la ce a fost și ne imaginăm, cu foarfeca, lipiciul și culorile în mână, anul care vine. Pleci acasă cu propriul vision board și cu o intenție limpede pentru noul an.",
    // A partner place: its name and sector are fine on the site, the street is not.
    zone: "KINK coffee, sector 3",
    priceLei: 90, // was 120 (Vali, 30 nov 2026)
    seats: 15,
    soldOut: false,
    garland: true,
    // Stripe Live: the 90 RON link (30 nov 2026; the 120 RON one is deactivated)
    stripe: { url: "https://book.stripe.com/fZuaEQ7Fq6uCgyXcrNbjW02", linkId: "plink_1UhX4F2V56zlfyvE3WmFazhI" },
    // en: Claude; approved by Vali, 2026-11-27
    en: {
      title: "Vision Board workshop “New Year Better Me”",
      description:
        "We enjoy good drinks in the company of lovely people. We pause the end-of-year rush, look back gently at what has been and, with scissors, glue and colours in hand, imagine the year ahead. You go home with your own vision board and a clear intention for the new year.",
      zone: "KINK coffee, Sector 3",
    },
  },
  {
    // The same Christmas workshop again (Vali, 25 nov 2026), in the evening.
    id: "2026-12-18-craciun",
    date: "2026-12-18",
    time: "18:30",
    durationHours: 3,
    title: "Atelier cu tematică de Crăciun",
    description:
      "În spiritul sărbătorilor: ceramică și pictură pe ceramică în același atelier, cu pauze de socializare și gustări.",
    zone: "Strada Sfântul Elefterie 31, Cotroceni, sector 5",
    priceLei: 200,
    seats: 6,
    soldOut: false,
    garland: true,
    // Stripe Live (26 nov 2026)
    stripe: { url: "https://book.stripe.com/fZufZa2l66uCdmL8bxbjW00", linkId: "plink_1Ug3gu2V56zlfyvEcRwYmI1M" },
    // en: Claude; approved by Vali, 2026-11-27
    en: {
      title: "Christmas-themed workshop",
      description:
        "In the spirit of the holidays: ceramics and painting on ceramics in the same workshop, with breaks to socialise and snacks.",
      zone: "31 Sfântul Elefterie Street, Cotroceni, Sector 5",
    },
  },
  {
    // The Christmas workshop once more (Vali, 6 dec 2026), at 215 lei, 15:30; place as on 18 Dec.
    id: "2026-12-20-craciun",
    date: "2026-12-20",
    time: "15:30",
    durationHours: 3,
    title: "Atelier cu tematică de Crăciun",
    description:
      "În spiritul sărbătorilor: ceramică și pictură pe ceramică în același atelier, cu pauze de socializare și gustări.",
    zone: "Strada Sfântul Elefterie 31, Cotroceni, sector 5",
    priceLei: 215,
    seats: 4, // only 4 spots (Vali, 6 dec 2026)
    soldOut: false,
    garland: true,
    // Stripe Live (6 dec 2026)
    stripe: { url: "https://book.stripe.com/3cIfZae3Of181E377tbjW03", linkId: "plink_1UjlNy2V56zlfyvEvttPAlTZ" },
    en: {
      title: "Christmas-themed workshop",
      description:
        "In the spirit of the holidays: ceramics and painting on ceramics in the same workshop, with breaks to socialise and snacks.",
      zone: "31 Sfântul Elefterie Street, Cotroceni, Sector 5",
    },
  },
];

/** The ticket's id on „Ateliere de grup”: the announcement strip and „Vezi următorul atelier” link to it. */
export const ticketId = (a: Atelier) => `atelier-${a.id}`;

/** A workshop's texts in a language: the English ones where they exist, otherwise the Romanian ones. */
export function atelierText(a: Atelier, lang: Locale): { title: string; description: string; zone: string | null } {
  const t = lang === "en" ? a.en : undefined;
  return { title: t?.title ?? a.title, description: t?.description ?? a.description, zone: t?.zone ?? a.zone };
}

/**
 * The lowest price among the workshops still to come („de la 120 lei” on Acasă, Ce oferim, Ateliere de grup), so the
 * texts follow this list. 200 when no date is set. Worked out at build time (the site is rebuilt every night).
 */
export function fromLei(list: readonly Atelier[] = ATELIERE, today: string = todayInBucharest()): number {
  const prices = upcoming(list, today).map((a) => a.priceLei);
  return prices.length ? Math.min(...prices) : 200;
}
