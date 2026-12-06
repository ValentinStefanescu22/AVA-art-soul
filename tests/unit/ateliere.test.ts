import { ATELIERE, atelierText, fromLei, type Atelier } from "@/content/ateliere";
import { dateParts, thisMonthOn, todayInBucharest, upcoming } from "@/lib/dates";

const a = (id: string, date: string): Atelier => ({ ...ATELIERE[0]!, id, date });

describe("dates", () => {
  it("writes them the Romanian way", () => {
    expect(dateParts("2026-12-06", "ro")).toEqual({ weekday: "duminică", day: "6", month: "decembrie", year: "2026" });
  });

  it("writes them the British way on /en", () => {
    expect(dateParts("2026-12-06", "en")).toEqual({ weekday: "Sunday", day: "6", month: "December", year: "2026" });
  });

  it("uses Bucharest's day, not the server's", () => {
    // 23:30 UTC on 5 Dec is already 6 Dec in Bucharest (UTC+2).
    expect(todayInBucharest(new Date("2026-12-05T23:30:00Z"))).toBe("2026-12-06");
  });

  it("lists the coming workshops nearest first, keeping today's", () => {
    const list = [a("c", "2026-12-13"), a("past", "2026-11-15"), a("b", "2026-12-06")];
    expect(upcoming(list, "2026-12-06").map((x) => x.id)).toEqual(["b", "c"]);
    expect(upcoming(list, "2027-01-01")).toEqual([]);
  });

  it("keeps this month's past workshops until the month is over", () => {
    const list = [a("c", "2026-12-13"), a("past", "2026-11-15"), a("b", "2026-12-06")];
    expect(thisMonthOn(list, "2026-12-20").map((x) => x.id)).toEqual(["b", "c"]);
    expect(thisMonthOn(list, "2026-11-30").map((x) => x.id)).toEqual(["past", "b", "c"]);
    expect(thisMonthOn(list, "2027-01-01")).toEqual([]);
  });
});

describe("content/ateliere.ts (the file Vali edits)", () => {
  it("shows English where it is given and Romanian for whatever is missing", () => {
    const w = { ...ATELIERE[0]!, en: { title: "Clay evening" } };
    expect(atelierText(w, "en")).toEqual({ title: "Clay evening", description: w.description, zone: w.zone });
    expect(atelierText(w, "ro")).toEqual({ title: w.title, description: w.description, zone: w.zone });
    expect(atelierText({ ...w, en: undefined }, "en").title).toBe(w.title);
  });

  it.each(ATELIERE)("$id is well formed", (w) => {
    expect(w.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(Number.isNaN(Date.parse(w.date))).toBe(false);
    if (w.time !== null) expect(w.time).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/);
    expect(w.priceLei).toBeGreaterThan(0);
    expect(w.seats).toBeGreaterThan(0);
    if (w.stripe !== null) {
      expect(w.stripe.url).toMatch(/^https:\/\/(buy|book|checkout)\.stripe\.com\//);
      expect(w.stripe.linkId).toMatch(/^plink_/);
    }
  });

  it("has unique ids", () => {
    expect(new Set(ATELIERE.map((w) => w.id)).size).toBe(ATELIERE.length);
  });
});

describe("fromLei", () => {
  it("is the lowest price still to come, so „de la … lei” follows the list", () => {
    const list = [
      { ...ATELIERE[0]!, date: "2026-11-15", priceLei: 90 },
      { ...ATELIERE[0]!, date: "2026-12-06", priceLei: 200 },
      { ...ATELIERE[0]!, date: "2026-12-13", priceLei: 120 },
    ];
    expect(fromLei(list, "2026-11-20")).toBe(120); // the 90 lei one is past
    expect(fromLei(list, "2027-01-01")).toBe(200); // nothing set: the usual price
  });
});
