// Cal.com (E8, part 2): the booking calendar on Consiliere and Dezvoltare prin artă. Alessia's account and its event
// types live on cal.com (slugs in the *_BOOKING copy); the embed loads from app.cal.com (scripts/csp.mjs).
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

/**
 * Dezvoltare prin artă (Vali, 27 nov 2026): 1–3 people, any mix of adults and children, each paying their price. Cal.com
 * has one price per event type, so there is one type per mix: „dezvoltare-prin-arta-2-adulti-1-copil”.
 */
export const PARTY_MAX = 3;
export function partySlug(adults: number, kids: number): string {
  const part = (n: number, one: string, many: string) => (n ? [`${n}-${n === 1 ? one : many}`] : []);
  return ["dezvoltare-prin-arta", ...part(adults, "adult", "adulti"), ...part(kids, "copil", "copii")].join("-");
}

export type PartyCopy = {
  /** aria-label of the picker */
  label: string;
  /** the work's name, for the session types: „Dezvoltare prin artă” */
  name: string;
  minutes: string;
  adults: { name: string; note?: string; price: number; one: string; many: string };
  kids: { name: string; note?: string; price: number; one: string; many: string };
  less: string;
  more: string;
  max: string;
};

/** „2 adulți, 1 copil” */
export function partyText(p: PartyCopy, adults: number, kids: number): string {
  const part = (n: number, k: PartyCopy["adults"]) => (n ? [`${n} ${n === 1 ? k.one : k.many}`] : []);
  return [...part(adults, p.adults), ...part(kids, p.kids)].join(", ");
}

/** Every mix, as session types (the calendar and „Programarea e făcută” know them by slug). */
export function partyTypes(p: PartyCopy) {
  const types: { name: string; meta: string; cal: string }[] = [];
  for (let n = 1; n <= PARTY_MAX; n++)
    for (let kids = 0; kids <= n; kids++) {
      const adults = n - kids;
      types.push({
        name: `${p.name}, ${partyText(p, adults, kids)}`,
        meta: `${p.minutes} · ${adults * p.adults.price + kids * p.kids.price} lei`,
        cal: partySlug(adults, kids),
      });
    }
  return types;
}
