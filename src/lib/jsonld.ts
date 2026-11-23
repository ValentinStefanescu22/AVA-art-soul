// Structured data (JSON-LD, schema.org): the facts search engines read from a page — who AVA Art & Soul is, who
// Alessia is, when the workshops are, where a page sits in the site. Google uses them for richer results (events,
// breadcrumbs, the business panel). No street address anywhere (CLAUDE.md, „Locație”): the area served is București.
import type { Atelier } from "@/content/ateliere";
import { META, OG_IMAGE } from "@/content/meta";
import { CONTACT } from "@/content/ro/layout";
import { IMAGES } from "@/generated/images";
import { bucharestInstant, bucharestIso } from "./dates";
import type { Locale } from "./i18n";
import { href, PAGES, type PageKey } from "./routes";
import { absoluteUrl } from "./seo";
import { SITE } from "./site";

const abs = (path: string) => new URL(path, SITE.url).toString();
/** Stable ids, so the pieces on different pages are recognised as the same business and the same person. */
export const ORG_ID = abs("/#ava");
export const PERSON_ID = abs("/#alessia");

const BUCHAREST = { "@type": "City", name: "București" } as const;

export function organization(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: SITE.name,
    slogan: "autocunoaștere prin creație",
    description: META.ro.acasa.description,
    url: absoluteUrl(lang, "acasa"),
    logo: abs("/icon-512.png"),
    image: abs(IMAGES[OG_IMAGE.acasa].og),
    email: CONTACT.email,
    telephone: "+40730301996",
    areaServed: BUCHAREST,
    sameAs: [CONTACT.instagram.href],
    founder: { "@id": PERSON_ID },
  };
}

export function person(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Alessia Văideanu",
    jobTitle: "Artist ceramist și consilier acreditat în dezvoltare personală",
    image: abs(IMAGES[OG_IMAGE.despreNoi].og),
    url: absoluteUrl(lang, "despreNoi"),
    sameAs: [CONTACT.instagram.href],
    worksFor: { "@id": ORG_ID },
  };
}

/** Acasă › [Ce oferim ›] the page, mirroring the routes (and the breadcrumb shown on the service pages). */
export function breadcrumbs(lang: Locale, page: PageKey, label: string) {
  const parent = (PAGES[page] as { parent?: PageKey }).parent;
  const trail: [string, PageKey][] = [["Acasă", "acasa"]];
  if (parent) trail.push([META.ro[parent].title, parent]);
  trail.push([label, page]);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, key], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(lang, key),
    })),
  };
}

/** A group workshop as a schema.org Event. Unknown time → the day only; unknown zone → just București. */
export function workshopEvent(lang: Locale, a: Atelier) {
  const hours = typeof a.durationHours === "number" ? a.durationHours : a.durationHours[1];
  const start = a.time ? bucharestInstant(a.date, a.time) : null;
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: a.title,
    description: a.description,
    startDate: start ? bucharestIso(start) : a.date,
    ...(start && { endDate: bucharestIso(new Date(start.getTime() + hours * 3_600_000)) }),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: a.zone ? `${a.zone}, București` : "București",
      address: { "@type": "PostalAddress", addressLocality: "București", addressCountry: "RO" },
    },
    image: abs(IMAGES[OG_IMAGE.ateliereDeGrup].og),
    organizer: { "@id": ORG_ID, "@type": "Organization", name: SITE.name, url: absoluteUrl(lang, "acasa") },
    performer: { "@id": PERSON_ID, "@type": "Person", name: "Alessia Văideanu" },
    offers: {
      "@type": "Offer",
      price: a.priceLei,
      priceCurrency: "RON",
      availability: a.soldOut ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      url: abs(`${href(lang, "ateliereDeGrup")}#atelier-${a.id}`),
    },
    maximumAttendeeCapacity: a.seats,
  };
}
