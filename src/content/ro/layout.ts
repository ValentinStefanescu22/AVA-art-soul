import type { PageKey } from "@/lib/routes";

// Texts of the parts every page shares: header, mobile menu, footer.
// Approved by Vali on 11 nov 2026 (menu labels, newsletter line); the rest comes from the approved canvas.

export const NAV: { page: PageKey; label: string }[] = [
  { page: "acasa", label: "Acasă" },
  { page: "despreNoi", label: "Despre noi" },
  { page: "ceOferim", label: "Ce oferim" },
  { page: "evenimente", label: "Evenimente" },
  { page: "galerie", label: "Galerie" },
  { page: "contact", label: "Contact" },
];

export const SERVICES: { page: PageKey; label: string }[] = [
  { page: "ateliereDeGrup", label: "Ateliere de grup" },
  { page: "pentruCompanii", label: "Pentru companii" },
  { page: "consiliere", label: "Consiliere 1:1" },
  { page: "atelierPrivat", label: "Dezvoltare prin artă" },
  { page: "retreaturi", label: "Retreaturi" },
  { page: "scoliCopii", label: "Pentru școli și copii" },
];

export const INFO: { page: PageKey; label: string }[] = [
  { page: "intrebariFrecvente", label: "Întrebări frecvente" },
  { page: "inscriere", label: "Înscrieri, plată și anulare" },
  { page: "termeni", label: "Termeni și condiții" },
  { page: "confidentialitate", label: "Politica de confidențialitate" },
  { page: "cookies", label: "Cookies" },
];

export const CONTACT = {
  email: "ava.events.26@gmail.com",
  phone: { display: "0730 301 996", href: "tel:+40730301996" },
  instagram: { handle: "@ava.art.soul", href: "https://www.instagram.com/ava.art.soul/" },
  area: "București",
} as const;

export const LEGAL = {
  company: "VAIDEANU ALESSIA-ALEXANDRA PFA",
  cui: "55380756",
  regCom: "F2026038934007",
  // The PFA's registered office (Vali, 23 nov 2026). Legally required in the footer; not where the workshops happen.
  office: "Str. Dezrobirii nr. 98, bl. DR8, et. 1, ap. 5, Constanța, jud. Constanța",
  anpc: { label: "ANPC · SAL", href: "https://anpc.ro/ce-este-sal/" },
  // Where bank transfers go (E8): the PFA's ING Business account (Vali, 24 nov 2026; checksum verified). No spaces,
  // so it pastes cleanly into any banking app.
  bank: { name: "ING Bank", iban: "RO31INGB0000999920420017" },
} as const;

export const LAYOUT_COPY = {
  brand: "AVA Art & Soul",
  tagline: "autocunoaștere prin creație",
  /** Alessia, for search engines (JSON-LD Person.jobTitle). */
  founderTitle: "Artist ceramist și consilier acreditat în dezvoltare personală",
  mainNav: "Meniu principal",
  allServices: "Toate serviciile",
  openMenu: "Deschide meniul",
  menu: "Meniu",
  closeMenu: "Închide meniul",
  dragToClose: "Trage în jos ca să închizi",
  language: "Limba site-ului",
  back: "Ce oferim",
  breadcrumb: "Unde te afli", // propus de Claude, aprobat de Vali (27 nov 2026) (screen-reader label)
  skip: "Sari la conținut", // propus de Claude, aprobat de Vali (27 nov 2026): visible only when tabbing, first thing on the page
  footer: {
    label: "Subsol",
    office: "Sediu:",
    newsletterTitle: "Rămâi aproape…",
    newsletterLead: "Vești despre atelierele noi, înaintea tuturor, și 5% discount la următorul eveniment.",
    signature: "– Alessia Văideanu",
    sealText: "AVA · ART & SOUL · AUTOCUNOAȘTERE PRIN CREAȚIE · ",
    columns: { nav: "Navigare", services: "Ce oferim", info: "Informații", contact: "Contact" },
  },
  newsletter: {
    email: "Emailul tău",
    placeholder: "nume@exemplu.ro",
    submit: "Abonează-te",
    sending: "Se trimite…",
    consentBefore: "Sunt de acord să primesc emailuri de la AVA Art & Soul. Am citit ",
    consentLink: "Politica de confidențialitate",
    consentAfter: ".",
    // The thank-you with the 5% code (propus de Claude, aprobat de Vali (27 nov 2026)). `code` must match the promotion code in Stripe (Live).
    done: "Mulțumesc! Codul tău de 5%:",
    code: "BUNVENIT5",
    doneNote: "Îl primești și pe email. Îl scrii la plata cu cardul, ca să primești reducerea.",
    copyCode: "Copiază codul",
    copied: "Copiat",
    // Error messages: propus de Claude, aprobat de Vali (27 nov 2026).
    errorEmail: "Scrie o adresă de email validă, de exemplu nume@exemplu.ro.",
    errorConsent: "Bifează acordul, ca să te putem abona.",
    errorNetwork: "Nu am reușit să te abonăm acum. Te rog încearcă din nou peste câteva minute.",
  },
} as const;

/** The Cal.com calendar on Consiliere and Atelier privat (E8). propus de Claude, aprobat de Vali (27 nov 2026). */
export const CAL_COPY = {
  loading: "Se încarcă calendarul…",
  frameTitle: "Calendarul de programări al Alessiei",
  fallback: "Calendarul nu apare?",
  fallbackLink: "Programează-te direct pe cal.com",
};
