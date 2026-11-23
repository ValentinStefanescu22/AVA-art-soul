import { todayInBucharest, upcoming } from "@/lib/dates";

// The group workshops (Ateliere de grup), the file Vali updates when Alessia sets a new date.
// The site shows the nearest upcoming one on Acasă (announcement strip + „Următorul atelier”) and all upcoming ones on
// „Ateliere de grup”. Past dates disappear by themselves at the next build (CI rebuilds every night).
//
// To add a workshop: copy a block, change the fields, keep the dates in YYYY-MM-DD. Unknown details stay null and
// show as a visible [PLACEHOLDER] until filled in.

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
  /** Area or partner place, never the exact address (CLAUDE.md, „Locație”); null while unknown ([LOCAȚIA]). */
  zone: string | null;
  priceLei: number;
  seats: number;
  /** Set by hand for now; from E8 the payment Worker reports the seats left live. */
  soldOut: boolean;
  /** The warm string of Christmas lights along the top of its ticket on „Ateliere de grup”. */
  garland: boolean;
  /** Stripe Payment Link (E8). null until payments are set up. */
  paymentLink: string | null;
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
    paymentLink: null,
  },
  {
    id: "2026-12-06-craciun",
    date: "2026-12-06",
    time: "16:00",
    durationHours: 3,
    title: "Atelier cu tematică de Crăciun",
    description:
      "În spiritul sărbătorilor: ceramică și pictură pe ceramică în același atelier, cu pauze de socializare și gustări.",
    // The area only: the exact address goes in the confirmation after payment (CLAUDE.md, „Locație”).
    zone: "Cotroceni, sector 6",
    priceLei: 200,
    seats: 8,
    soldOut: false,
    garland: true,
    paymentLink: null,
  },
  {
    id: "2026-12-13-vision-board",
    date: "2026-12-13",
    time: "15:00",
    durationHours: [2, 3],
    title: "Atelier Vision Board „New Year Better Me”",
    // First sentence from Vali (23 nov 2026); the rest propus de Claude, de aprobat.
    description:
      "Savurăm băuturi bune, alături de oameni frumoși. Ne oprim din graba de sfârșit de an, privim cu blândețe la ce a fost și ne imaginăm, cu foarfeca, lipiciul și culorile în mână, anul care vine. Pleci acasă cu propriul vision board și cu o intenție limpede pentru noul an.",
    // A partner place: its name and sector are fine on the site, the street is not.
    zone: "KINK coffee, sector 3",
    priceLei: 120,
    seats: 8,
    soldOut: false,
    garland: true,
    paymentLink: null,
  },
];

/**
 * The lowest price among the workshops still to come („de la 120 lei” on Acasă, Ce oferim, Ateliere de grup), so the
 * texts follow this list. 200 when no date is set. Worked out at build time (the site is rebuilt every night).
 */
export function fromLei(list: readonly Atelier[] = ATELIERE, today: string = todayInBucharest()): number {
  const prices = upcoming(list, today).map((a) => a.priceLei);
  return prices.length ? Math.min(...prices) : 200;
}
