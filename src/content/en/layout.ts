// English translation of src/content/ro/layout.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.
import type { PageKey } from "@/lib/routes";

export { CONTACT, LEGAL } from "@/content/ro/layout";

export const NAV: { page: PageKey; label: string }[] = [
  { page: "acasa", label: "Home" },
  { page: "despreNoi", label: "About us" },
  { page: "ceOferim", label: "What we offer" },
  { page: "evenimente", label: "Events" },
  { page: "galerie", label: "Gallery" },
  { page: "contact", label: "Contact" },
];

export const SERVICES: { page: PageKey; label: string }[] = [
  { page: "ateliereDeGrup", label: "Group workshops" },
  { page: "pentruCompanii", label: "For companies" },
  { page: "consiliere", label: "1:1 counselling" },
  { page: "atelierPrivat", label: "Growth through art" },
  { page: "retreaturi", label: "Retreats" },
  { page: "scoliCopii", label: "For schools and children" },
];

export const INFO: { page: PageKey; label: string }[] = [
  { page: "intrebariFrecvente", label: "FAQ" },
  { page: "inscriere", label: "Booking, payment and cancellation" },
  { page: "termeni", label: "Terms and conditions" },
  { page: "confidentialitate", label: "Privacy policy" },
  { page: "cookies", label: "Cookies" },
];

export const LAYOUT_COPY = {
  brand: "AVA Art & Soul",
  tagline: "self-discovery through creation",
  founderTitle: "Ceramic artist and accredited personal development counsellor",
  mainNav: "Main menu",
  allServices: "All services",
  openMenu: "Open the menu",
  menu: "Menu",
  closeMenu: "Close the menu",
  dragToClose: "Drag down to close",
  language: "Site language",
  back: "What we offer",
  breadcrumb: "You are here", // propus de Claude, aprobat de Vali (27 nov 2026) (screen-reader label)
  skip: "Skip to content", // propus de Claude, aprobat de Vali (27 nov 2026): visible only when tabbing, first thing on the page
  footer: {
    label: "Footer",
    office: "Registered office:",
    newsletterTitle: "Stay close…",
    newsletterLead: "News about new workshops before anyone else, and 5% off your next event.",
    signature: "– Alessia Văideanu",
    sealText: "AVA · ART & SOUL · SELF-DISCOVERY THROUGH CREATION · ",
    columns: { nav: "Navigate", services: "What we offer", info: "Information", contact: "Contact" },
  },
  newsletter: {
    email: "Your email",
    placeholder: "name@example.com",
    submit: "Subscribe",
    sending: "Sending…",
    consentBefore: "I agree to receive emails from AVA Art & Soul. I have read the ",
    consentLink: "Privacy policy",
    consentAfter: ".",
    // The thank-you with the 5% code (Claude; approved by Vali, 2026-11-27). `code` must match the promotion code in Stripe (Live).
    done: "Thank you! Your 5% code:",
    code: "BUNVENIT5",
    doneNote: "It’s in your inbox too. Enter it when you pay by card to get the discount.",
    copyCode: "Copy the code",
    copied: "Copied",
    // Error messages: propus de Claude, aprobat de Vali (27 nov 2026).
    errorEmail: "Please enter a valid email address, for example name@example.com.",
    errorConsent: "Please tick the box so we can subscribe you.",
    errorNetwork: "We couldn’t subscribe you just now. Please try again in a few minutes.",
  },
} as const;

/** The Cal.com calendar on Consiliere and Atelier privat (E8). */
export const CAL_COPY = {
  loading: "Loading the calendar…",
  frameTitle: "Alessia’s booking calendar",
  fallback: "Calendar not showing?",
  fallbackLink: "Book directly on cal.com",
};
