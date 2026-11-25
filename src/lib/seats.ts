// The seats left per group workshop, live from the payment Worker (worker/index.ts, GET /api/locuri). One request
// for the whole page, shared by every ticket. Without it (next dev, or the Worker down) callers keep what the build drew.
let seats: Promise<Record<string, number> | null> | null = null;
export function liveSeats(): Promise<Record<string, number> | null> {
  seats ??= fetch("/api/locuri", { cache: "no-store" })
    .then((r) => (r.ok ? (r.json() as Promise<{ seats: Record<string, number> }>) : null))
    .then((d) => d?.seats ?? null)
    .catch(() => null)
    .then((v) => {
      if (!v) seats = null; // a failed answer isn't kept: the next ticket or page asks again
      return v;
    });
  return seats;
}

export type SeatsCopy = { one: string; many: string; manyDe: string; none: string };

/** „Ultimul loc liber”, „Mai sunt 5 locuri libere”, „Mai sunt 20 de locuri libere” (Romanian adds „de” from 20 on). */
export function seatsText(n: number, c: SeatsCopy): string {
  if (n <= 0) return c.none;
  if (n === 1) return c.one;
  const de = n % 100 === 0 || n % 100 >= 20;
  return (de ? c.manyDe : c.many).replace("{n}", String(n));
}
