import sitemap from "@/app/sitemap";
import { ATELIERE } from "@/content/ateliere";
import { OG_IMAGE } from "@/content/meta";
import { IMAGES } from "@/generated/images";
import { bucharestInstant, bucharestIso } from "@/lib/dates";
import { breadcrumbs, organization, person, workshopEvent } from "@/lib/jsonld";
import { PUBLISHED_LOCALES } from "@/lib/i18n";
import { PAGES, type PageKey } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

// E6: what search engines and link previews read. The titles and descriptions themselves: tests/unit/meta.test.ts.

const keys = Object.keys(PAGES) as PageKey[];

describe("sitemap.xml (launch checklist 7)", () => {
  const map = sitemap();

  it("lists every indexed page once, and leaves out the thank-you pages", () => {
    const urls = map.map((e) => new URL(e.url).pathname);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls).toContain("/ro");
    expect(urls).toContain("/ro/ce-oferim/consiliere");
    expect(urls).not.toContain("/ro/multumim");
    expect(urls).not.toContain("/ro/programare-facuta");
    expect(urls).toContain("/en/ce-oferim/consiliere"); // English since E7, slugs still Romanian
    expect(urls).not.toContain("/en/multumim");
    expect(map).toHaveLength(keys.filter((k) => PAGES[k].indexed).length * PUBLISHED_LOCALES.length);
  });

  it("gives every page its language alternates, Romanian as the default", () => {
    for (const e of map) {
      expect(e.alternates?.languages).toHaveProperty("ro", e.url.replace(/\/en(\/|$)/, "/ro$1"));
      expect(e.alternates?.languages).toHaveProperty("en", e.url.replace(/\/ro(\/|$)/, "/en$1"));
      expect(e.alternates?.languages?.["x-default" as "ro"]).toMatch(/\/ro(\/|$)/);
    }
  });
});

describe("link previews (Open Graph, launch checklist 4)", () => {
  it("every page has a 1200×630 image made from one of the site's photos", () => {
    for (const k of keys) {
      const og = pageMetadata("ro", k).openGraph as { images: { url: string; width: number; height: number }[] };
      expect(og.images[0], k).toMatchObject({ url: IMAGES[OG_IMAGE[k]].og, width: 1200, height: 630 });
      expect(og.images[0]!.url).toMatch(/^\/_img\/og-.+\.jpg$/);
    }
  });
});

describe("structured data (JSON-LD)", () => {
  it("the business serves București and shows no street address (CLAUDE.md, „Locație”; a workshop may)", () => {
    const org = organization("ro");
    expect(org["@type"]).toBe("ProfessionalService");
    expect(org.areaServed).toEqual({ "@type": "City", name: "București" });
    expect(JSON.stringify([org, person("ro")])).not.toMatch(/streetAddress|Strada|Str\.|Elefterie|Dezrobirii/i);
    const text = JSON.stringify([org, person("ro"), ...ATELIERE.map((a) => workshopEvent("ro", a))]);
    expect(text).not.toMatch(/Dezrobirii/i); // the PFA's office only in the footer
    expect(text).not.toMatch(/psiholog|psihoterapeut|terapi/i);
  });

  it("a workshop is an Event with Bucharest times, price in lei and its seats state", () => {
    const craciun = { ...ATELIERE.find((a) => a.id === "2026-12-06-craciun")!, soldOut: false };
    const ev = workshopEvent("ro", craciun);
    expect(ev).toMatchObject({
      "@type": "Event",
      name: craciun.title,
      startDate: "2026-12-06T16:00:00+02:00",
      endDate: "2026-12-06T19:00:00+02:00",
      offers: { price: 200, priceCurrency: "RON", availability: "https://schema.org/InStock" },
    });
    expect(ev.offers.url).toMatch(/\/ro\/ce-oferim\/ateliere-de-grup#atelier-2026-12-06-craciun$/);
    expect(workshopEvent("ro", { ...craciun, soldOut: true }).offers.availability).toBe("https://schema.org/SoldOut");
    // a range („2–3 ore”) ends at the later hour; an unknown time leaves only the day
    const vb = workshopEvent("ro", { ...craciun, time: "15:00", durationHours: [2, 3] });
    expect(vb.endDate).toBe("2026-12-06T18:00:00+02:00");
    const noTime = workshopEvent("ro", { ...craciun, time: null });
    expect(noTime.startDate).toBe("2026-12-06");
    expect(noTime).not.toHaveProperty("endDate");
  });

  it("Bucharest summer time is UTC+3", () => {
    expect(bucharestIso(bucharestInstant("2027-07-01", "10:00"))).toBe("2027-07-01T10:00:00+03:00");
  });

  it("a service page's breadcrumb is Acasă › Ce oferim › the page", () => {
    const b = breadcrumbs("ro", "consiliere", "Consiliere 1:1");
    expect(b.itemListElement.map((i) => i.name)).toEqual(["Acasă", "Ce oferim", "Consiliere 1:1"]);
    expect(b.itemListElement.at(-1)!.item).toMatch(/\/ro\/ce-oferim\/consiliere$/);
    expect(b.itemListElement.map((i) => i.position)).toEqual([1, 2, 3]);
  });
});
