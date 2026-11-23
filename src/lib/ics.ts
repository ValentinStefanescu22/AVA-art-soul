// A one-event calendar file (.ics, RFC 5545) for „Adaugă în calendar”. Pure, so it is easy to test.
// Times are Bucharest local time, with the zone's rules inside the file (VTIMEZONE) so every calendar app agrees.

export type IcsEvent = {
  uid: string;
  title: string;
  /** YYYY-MM-DD, Bucharest. */
  date: string;
  /** HH:MM, Bucharest. */
  time: string;
  durationHours: number;
  /** The area only, never the exact address. */
  location: string;
  description?: string;
};

const esc = (s: string) => s.replace(/[\;,]/g, (c) => `\\${c}`).replace(/\r?\n/g, "\\n");

// ponytail: end time computed by adding whole minutes on a UTC clock, so a workshop never crosses a DST change.
function local(date: string, time: string, addMinutes = 0) {
  const d = new Date(`${date}T${time}:00Z`);
  d.setUTCMinutes(d.getUTCMinutes() + addMinutes);
  return d.toISOString().replace(/[-:]/g, "").slice(0, 15);
}

export function buildIcs(e: IcsEvent, now: Date = new Date()): string {
  const stamp = now.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const tz = "TZID=Europe/Bucharest";
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AVA Art & Soul//ro",
    "CALSCALE:GREGORIAN",
    "BEGIN:VTIMEZONE",
    "TZID:Europe/Bucharest",
    "BEGIN:DAYLIGHT",
    "TZOFFSETFROM:+0200",
    "TZOFFSETTO:+0300",
    "TZNAME:EEST",
    "DTSTART:19700329T030000",
    "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU",
    "END:DAYLIGHT",
    "BEGIN:STANDARD",
    "TZOFFSETFROM:+0300",
    "TZOFFSETTO:+0200",
    "TZNAME:EET",
    "DTSTART:19701025T040000",
    "RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU",
    "END:STANDARD",
    "END:VTIMEZONE",
    "BEGIN:VEVENT",
    `UID:${e.uid}@avaartsoul`,
    `DTSTAMP:${stamp}`,
    `DTSTART;${tz}:${local(e.date, e.time)}`,
    `DTEND;${tz}:${local(e.date, e.time, Math.round(e.durationHours * 60))}`,
    `SUMMARY:${esc(e.title)}`,
    `LOCATION:${esc(e.location)}`,
    ...(e.description ? [`DESCRIPTION:${esc(e.description)}`] : []),
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
