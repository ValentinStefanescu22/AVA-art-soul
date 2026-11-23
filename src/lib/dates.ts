import type { Atelier } from "@/content/ateliere";

// Dates on the site are Bucharest dates written the Romanian way: „duminică, 6 decembrie”.
const TZ = "Europe/Bucharest";

/** Noon on that day, so the weekday never shifts with the time zone. */
const at = (ymd: string) => new Date(`${ymd}T12:00:00Z`);

const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("ro-RO", { timeZone: TZ, ...opts });
const WEEKDAY = fmt({ weekday: "long" });
const DAY = fmt({ day: "numeric" });
const MONTH = fmt({ month: "long" });
const YEAR = fmt({ year: "numeric" });

export type DateParts = { weekday: string; day: string; month: string; year: string };

/** { weekday: "duminică", day: "6", month: "decembrie", year: "2026" } */
export function dateParts(ymd: string): DateParts {
  const d = at(ymd);
  return { weekday: WEEKDAY.format(d), day: DAY.format(d), month: MONTH.format(d), year: YEAR.format(d) };
}

/** Today's date in Bucharest, YYYY-MM-DD. */
export function todayInBucharest(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(now);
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
