import { afterAll, beforeAll } from "vitest";
import { ATELIERE, type Atelier } from "../../src/content/ateliere";

/**
 * The tests use a real workshop from ateliere.ts as their example. Alessia marks workshops sold out as they fill, so
 * during a test file the example is swapped for an open copy (and put back after): the tests keep checking the
 * behaviour, not today's state of the list. `extra` pins whatever else a test relies on (a card link or none).
 * Returns the copy.
 */
export function keepOpen(id: string, extra: Partial<Atelier> = {}): Atelier {
  const real = ATELIERE.find((a) => a.id === id)!;
  const open = { ...real, soldOut: false, ...extra };
  beforeAll(() => void ATELIERE.splice(ATELIERE.indexOf(real), 1, open));
  afterAll(() => void ATELIERE.splice(ATELIERE.indexOf(open), 1, real));
  return open;
}
