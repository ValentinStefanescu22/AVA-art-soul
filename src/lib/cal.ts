// Cal.com (E8, part 2): the booking calendar on Consiliere and Atelier privat. Alessia's account and its event types
// live on cal.com (slugs in the *_BOOKING copy); the embed loads from app.cal.com, allowed on those two pages only
// (scripts/csp.mjs, CAL_PAGES).
export const CAL_USER = "ava-art-soul";
export const CAL_ORIGIN = "https://app.cal.com";

/** The event type's own page on cal.com: the link when the embed can't load. */
export const calPage = (slug: string) => `https://cal.com/${CAL_USER}/${slug}`;

/** Where Cal.com sends people after booking: /programare-facuta with what the ticket shows. */
export function bookedHref(
  base: string,
  slug: string,
  b: { startTime?: string; endTime?: string; status?: string },
): string {
  const q = new URLSearchParams({ serviciu: slug });
  if (b.startTime) q.set("start", b.startTime);
  if (b.endTime) q.set("end", b.endTime);
  if (b.status === "PENDING") q.set("stare", "asteapta");
  return `${base}?${q}`;
}
