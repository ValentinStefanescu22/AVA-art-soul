import type { ImageKey } from "@/generated/images";
import type { Locale } from "@/lib/i18n";
import type { PageKey } from "@/lib/routes";

export type PageMeta = { title: string; description: string };

// Search-result title and description of every page. Propus de Claude (20 nov 2026), de aprobat de Alessia.
// Titles get " · AVA Art & Soul" appended by the layout (except the home page, which carries the name itself).
// Descriptions: 70–160 characters, checked by tests/unit/meta.test.ts.
export const META: { ro: Record<PageKey, PageMeta> } & Partial<
  Record<Exclude<Locale, "ro">, Record<PageKey, PageMeta>>
> = {
  ro: {
    acasa: {
      title: "AVA Art & Soul · Ateliere de ceramică și consiliere în București",
      description:
        "Ateliere creative cu lut, consiliere în dezvoltare personală și retreaturi în București, cu Alessia Văideanu. Autocunoaștere prin creație.",
    },
    despreNoi: {
      title: "Despre noi",
      description:
        "Sunt Alessia Văideanu, artist ceramist și consilier acreditat în dezvoltare personală. Povestea AVA Art & Soul și comunitatea din jurul ei.",
    },
    ceOferim: {
      title: "Ce oferim",
      description:
        "Ateliere de grup, ateliere pentru companii, consiliere 1:1, ateliere private, retreaturi și ateliere pentru școli și copii, în București.",
    },
    ateliereDeGrup: {
      title: "Ateliere de ceramică în grup",
      description:
        "În fiecare lună ne strângem în jurul lutului, cu o temă nouă. 3 ore, gustare și băutură incluse, fără experiență. Vezi datele și înscrie-te.",
    },
    pentruCompanii: {
      title: "Ateliere de ceramică pentru companii",
      description:
        "Teambuilding și wellbeing cu lut pentru echipe: o pauză reală de la stres, în care colegii se descoperă ca oameni. Cere o ofertă personalizată.",
    },
    consiliere: {
      title: "Consiliere 1:1 în dezvoltare personală",
      description:
        "Ședințe individuale de consiliere în dezvoltare personală cu Alessia Văideanu, online sau față în față, în București. Programează o ședință.",
    },
    atelierPrivat: {
      title: "Dezvoltare prin artă: atelier privat de ceramică",
      description:
        "Un atelier privat de ceramică pentru 1–3 persoane, adulți sau copii: autocunoaștere prin lut și joacă, în ritmul tău, cu Alessia Văideanu.",
    },
    retreaturi: {
      title: "Retreaturi",
      description:
        "Retreaturi de creație și autocunoaștere prin artă cu AVA Art & Soul. Le pregătim acum: lasă-ne emailul și te anunțăm primul la lansare.",
    },
    scoliCopii: {
      title: "Ateliere de ceramică pentru școli și copii",
      description:
        "Ateliere de modelaj în lut pentru copii de la 6 ani și pentru școli (Școala altfel, Săptămâna verde): 60 de minute, cu materialele incluse.",
    },
    evenimente: {
      title: "Evenimente",
      description:
        "Evenimentele pe care le pregătește AVA Art & Soul în București. Abonează-te la newsletter și afli primul când anunțăm ceva nou.",
    },
    galerie: {
      title: "Galerie",
      description:
        "Fotografii din atelierele AVA Art & Soul: oameni, lut și piesele modelate împreună, de la ateliere de grup la evenimente pentru companii.",
    },
    contact: {
      title: "Contact",
      description:
        "Scrie-ne pentru ateliere, consiliere sau colaborări. Îți răspundem în maxim 24 de ore, pe email, telefon sau Instagram @ava.art.soul.",
    },
    intrebariFrecvente: {
      title: "Întrebări frecvente",
      description:
        "Răspunsuri despre ateliere, înscriere și plată, anulare, consiliere, ateliere pentru companii și pentru copii la AVA Art & Soul.",
    },
    inscriere: {
      title: "Înscriere, plată și anulare",
      description:
        "Cum te înscrii la atelierele AVA Art & Soul, cum plătești (online sau prin transfer bancar) și ce se întâmplă dacă nu mai poți ajunge.",
    },
    termeni: {
      title: "Termeni și condiții",
      description:
        "Termenii și condițiile de folosire a site-ului AVA Art & Soul și de participare la ateliere, ședințe de consiliere și evenimente.",
    },
    confidentialitate: {
      title: "Politica de confidențialitate",
      description:
        "Ce date personale colectează AVA Art & Soul, de ce, cât timp le păstrăm și ce drepturi ai conform GDPR. Pe scurt și pe înțeles.",
    },
    cookies: {
      title: "Cookies",
      description:
        "Site-ul AVA Art & Soul nu folosește cookies de marketing sau de urmărire. Află ce măsurăm, fără cookies, și cum îți protejăm datele.",
    },
    multumim: {
      title: "Mulțumim!",
      description:
        "Plata a fost primită și locul tău e confirmat. Detaliile, inclusiv adresa exactă, îți vin pe email.",
    },
    programareFacuta: {
      title: "Programarea e făcută",
      description: "Programarea ta la AVA Art & Soul e înregistrată. Confirmarea și detaliile îți vin pe email.",
    },
  },
  en: {
    acasa: {
      title: "AVA Art & Soul · Ceramics workshops and counselling in Bucharest",
      description:
        "Creative clay workshops, personal development counselling and retreats in Bucharest, with Alessia Văideanu. Self-discovery through creation.",
    },
    despreNoi: {
      title: "About us",
      description:
        "I’m Alessia Văideanu, a ceramic artist and accredited personal development counsellor. The story of AVA Art & Soul and the community around it.",
    },
    ceOferim: {
      title: "What we offer",
      description:
        "Group workshops, workshops for companies, 1:1 counselling, private workshops, retreats and workshops for schools and children, in Bucharest.",
    },
    ateliereDeGrup: {
      title: "Group ceramics workshops",
      description:
        "Every month we gather around clay, with a new theme. 3 hours, snack and drink included, no experience needed. See the dates and sign up.",
    },
    pentruCompanii: {
      title: "Ceramics workshops for companies",
      description:
        "Team building and wellbeing with clay for teams: a real break from stress, where colleagues get to know each other as people. Ask for a tailored offer.",
    },
    consiliere: {
      title: "1:1 personal development counselling",
      description:
        "One-to-one personal development counselling sessions with Alessia Văideanu, online or face to face, in Bucharest. Book a session.",
    },
    atelierPrivat: {
      title: "Growth through art: a private ceramics workshop",
      description:
        "A private ceramics workshop for 1–3 people, adults or children: self-discovery through clay and play, at your own pace, with Alessia Văideanu.",
    },
    retreaturi: {
      title: "Retreats",
      description:
        "Retreats of creation and self-discovery through art with AVA Art & Soul. We’re preparing them now: leave your email and be the first to know.",
    },
    scoliCopii: {
      title: "Ceramics workshops for schools and children",
      description:
        "Clay hand-building workshops for children aged 6 and over and for schools (Școala altfel, Green Week): 60 minutes, materials included.",
    },
    evenimente: {
      title: "Events",
      description:
        "The events AVA Art & Soul is preparing in Bucharest. Subscribe to the newsletter and be the first to know when we announce something new.",
    },
    galerie: {
      title: "Gallery",
      description:
        "Photos from AVA Art & Soul workshops: people, clay and the pieces shaped together, from group workshops to events for companies.",
    },
    contact: {
      title: "Contact",
      description:
        "Write to us about workshops, counselling or collaborations. We reply within 24 hours, by email, phone or Instagram @ava.art.soul.",
    },
    intrebariFrecvente: {
      title: "Frequently asked questions",
      description:
        "Answers about workshops, registration and payment, cancellation, counselling, workshops for companies and for children at AVA Art & Soul.",
    },
    inscriere: {
      title: "Registration, payment and cancellation",
      description:
        "How to sign up for AVA Art & Soul workshops, how to pay (online or by bank transfer) and what happens if you can no longer come.",
    },
    termeni: {
      title: "Terms and conditions",
      description:
        "The terms and conditions for using the AVA Art & Soul site and for taking part in workshops, counselling sessions and events.",
    },
    confidentialitate: {
      title: "Privacy policy",
      description:
        "What personal data AVA Art & Soul collects, why, how long we keep it and what rights you have under the GDPR. Short and clear.",
    },
    cookies: {
      title: "Cookies",
      description:
        "The AVA Art & Soul site uses no marketing or tracking cookies. Find out what we measure, without cookies, and how we protect your data.",
    },
    multumim: {
      title: "Thank you!",
      description:
        "Your payment was received and your place is confirmed. The details, including the exact address, are on their way by email.",
    },
    programareFacuta: {
      title: "Booking made",
      description:
        "Your booking with AVA Art & Soul is registered. The confirmation and details are on their way by email.",
    },
  },
};

/**
 * The picture shown when a page's link is shared (WhatsApp, Instagram, Facebook): one of the site's photos, as a
 * 1200×630 card made by scripts/images.mjs. Mostly the page's own first photo.
 */
export const OG_IMAGE: Record<PageKey, ImageKey> = {
  acasa: "atelier-hero",
  despreNoi: "alessia",
  ceOferim: "servicii-grup",
  ateliereDeGrup: "galerie-pauza-2-img-0091",
  pentruCompanii: "placeholder-companii",
  consiliere: "placeholder-consiliere",
  atelierPrivat: "placeholder-privat",
  retreaturi: "placeholder-retreat",
  scoliCopii: "placeholder-copii",
  evenimente: "hero-lut",
  galerie: "galerie-liceu-1-img-0965",
  contact: "servicii-privat",
  intrebariFrecvente: "hero-lut",
  inscriere: "hero-lut",
  termeni: "hero-lut",
  confidentialitate: "hero-lut",
  cookies: "hero-lut",
  multumim: "atelier-hero",
  programareFacuta: "placeholder-consiliere",
};
