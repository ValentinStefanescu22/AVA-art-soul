import type { Atelier } from "@/content/ateliere";
import { LANG_TAG, type Locale } from "./i18n";

// Dates on the site are Bucharest dates, written in the page's language: „duminică, 6 decembrie” / "Sunday, 6 December".
const TZ = "Europe/Bucharest";

/** Noon on that day, so the weekday never shifts with the time zone. */
const at = (ymd: string) => new Date(`${ymd}T12:00:00Z`);

/** "ro-RO" / "en-GB": the og:locale tag, which names the country too (British English). */
const tag = (lang: Locale) => LANG_TAG[lang].og.replace("_", "-");
const formatters = new Map<string, Intl.DateTimeFormat>();
/** One formatter per language and options, made the first time it is needed. */
export function dateFormat(lang: Locale, opts: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const key = `${lang}${JSON.stringify(opts)}`;
  let f = formatters.get(key);
  if (!f) formatters.set(key, (f = new Intl.DateTimeFormat(tag(lang), { timeZone: TZ, ...opts })));
  return f;
}

export type DateParts = { weekday: string; day: string; month: string; year: string };

/** { weekday: "duminică", day: "6", month: "decembrie", year: "2026" } (or "Sunday", "6", "December", "2026") */
export function dateParts(ymd: string, lang: Locale): DateParts {
  const d = at(ymd);
  const f = (opts: Intl.DateTimeFormatOptions) => dateFormat(lang, opts).format(d);
  return {
    weekday: f({ weekday: "long" }),
    day: f({ day: "numeric" }),
    month: f({ month: "long" }),
    year: f({ year: "numeric" }),
  };
}

/** Today's date in Bucharest, YYYY-MM-DD. */
export function todayInBucharest(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(now);
}

/**
 * Workshops of this month and after, nearest first: what „Ateliere de grup” lists (Vali, 6 dec 2026). A past one stays
 * until the month is over (shown full), then the rebuild on the 1st drops it.
 */
export function thisMonthOn(list: readonly Atelier[], today: string = todayInBucharest()): Atelier[] {
  return upcoming(list, `${today.slice(0, 7)}-01`);
}

/** Workshops from today on, nearest first. A workshop stays listed on its own day. */
export function upcoming(list: readonly Atelier[], today: string = todayInBucharest()): Atelier[] {
  return list.filter((a) => a.date >= today).sort((a, b) => a.date.localeCompare(b.date));
}

const PARTS = new Intl.DateTimeFormat("en-CA", {
  timeZone: TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZoneName: "longOffset",
});

/** An instant as Bucharest wall time with its offset, the way schema.org wants it: "2026-12-06T16:00:00+02:00". */
export function bucharestIso(instant: Date): string {
  const p = Object.fromEntries(PARTS.formatToParts(instant).map((x) => [x.type, x.value]));
  const offset = p.timeZoneName!.replace("GMT", "") || "+00:00";
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:00${offset}`;
}

/** The instant of a Bucharest wall time („2026-12-06”, „16:00”): Romania is UTC+2 in winter, UTC+3 in summer. */
export function bucharestInstant(ymd: string, hhmm: string): Date {
  const guess = new Date(`${ymd}T${hhmm}:00Z`);
  const offset = bucharestIso(guess).slice(-6); // the zone's offset around that time
  return new Date(`${ymd}T${hhmm}:00${offset}`);
}
