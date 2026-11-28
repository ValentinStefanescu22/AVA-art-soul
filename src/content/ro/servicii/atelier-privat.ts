import type { HowCopy } from "@/components/servicii/HowItWorks";
import type { ServiceHeroCopy } from "@/components/servicii/ServiceHero";
import type { FaqItem } from "@/content/ro/faq";
import type { ImageKey } from "@/generated/images";
import { partyTypes, type PartyCopy } from "@/lib/cal";

// Dezvoltare prin artă (fost „Atelier privat 1:1”, redenumit de Vali pe 27 nov 2026; slug-ul rămâne atelier-privat). Text copied from the canvas: PrivHero, PrivAteliere4Acordeon, PrivDetalii, PrivProgramare,
// PrivFaq (.aidesigner/canvas/project/).

export const PRIV_HERO: ServiceHeroCopy = {
  label: "Dezvoltare prin artă",
  title: "Dezvoltare prin artă",
  // Vali, 27 nov 2026: 1–3 persoane, adulți, copii și adolescenți (pastilele și finalul lede-ului: propus de Claude, aprobat de Vali (27 nov 2026))
  lede: "Lutul, tu și eu. Un atelier de modelaj, în ritmul tău, fără grup și fără grabă. Pentru adulți, copii și adolescenți.",
  pills: ["pentru adulți și copii", "90 de minute", "pentru 1–3 persoane", "și ca voucher-cadou"],
  cta: { label: "Alege atelierul", to: { anchor: "#ateliere" } },
  image: "placeholder-privat",
  alt: "O femeie modelează un bol de lut la masă (fotografie provizorie)",
  focus: "50% 35%",
};

export type PrivWorkshop = {
  title: string;
  sub: string;
  image: ImageKey;
  alt: string;
  focus: string;
  /** Lists of „Este pentru tine dacă:” kind. */
  lists: readonly { lead: string; items: readonly string[] }[];
  note?: string;
  facts: readonly { term: string; text: string }[];
  prices: readonly { amount: string; who: string }[];
  priceNote: string;
  cta: string;
};

// propus de Claude, aprobat de Vali (27 nov 2026) (Vali, 27 nov 2026: cel mult 3 persoane, oricum amestecate)
const OPTIONS = "Pentru 1–3 persoane, adulți sau copii, cum vreți (cupluri, mamă-fiică, frați), și ca voucher-cadou.";

export const PRIV_WORKSHOPS = {
  title: "Alege atelierul",
  items: [
    {
      title: "Autocunoaștere prin lut și joacă",
      sub: "pentru adult sau pentru copilul tău",
      image: "servicii-privat",
      alt: "O participantă concentrată pe piesa ei de lut",
      focus: "50% 35%",
      lists: [
        {
          lead: "Pentru tine, dacă:",
          items: [
            "Îți e greu să pui în cuvinte ce simți?",
            "Te deschizi greu în fața altora, mai ales într-un grup?",
            "Te simți inconfortabil când trebuie să fii vulnerabil, dar îți dorești totuși să te cunoști mai bine?",
          ],
        },
        {
          lead: "Pentru copilul tău, dacă:",
          items: [
            "Îi e greu să comunice ce simte sau ce gândește?",
            "Are nevoie să-și dezvolte motricitatea fină sau grosieră?",
            "Lucrează la coordonarea mișcărilor și are nevoie de o activitate care să-i placă?",
            "Se simte mai în largul lui când se joacă decât când vorbește?",
          ],
        },
      ],
      note: "Atelierele noastre nu înlocuiesc terapia logopedică, ocupațională sau kinetoterapia, dar le pot completa frumos.",
      facts: [
        { term: "Durată", text: "90 de minute" },
        { term: "Opțiuni", text: OPTIONS },
      ],
      prices: [
        { amount: "250 lei", who: "adult" },
        { amount: "220 lei", who: "copil / adolescent" },
      ],
      priceNote: "Prețul include materialele. Arderea piesei este opțională.",
      cta: "Rezervă atelierul de autocunoaștere prin lut",
    },
  ] satisfies readonly PrivWorkshop[],
};

export const PRIV_HOW: HowCopy = {
  how: "Nu contează cât de frumos iese, ci ce descoperi pe drum.",
  details: [
    { term: "Pentru cine", text: "Adulți, adolescenți și copii de la 5 ani." },
    { term: "Opțiuni", text: OPTIONS },
    { term: "Piesa ta", text: "După uscare și ardere, în aproximativ 4–6 săptămâni." },
    { term: "Unde", text: "Strada Sfântul Elefterie 31, Cotroceni, sector 5" },
  ],
  card: {
    title: "Vrei să-l oferi cadou?",
    text: "Atelierul se poate oferi și ca voucher-cadou.",
    action: { label: "Scrie-ne", kind: "cream", to: { page: "contact" } },
  },
};

// Vali, 27 nov 2026: cel mult 3 persoane, oricum amestecate, fiecare cu prețul lui; plata cu cardul în Cal.com, înainte de
// programare. Textele: propus de Claude, aprobat de Vali (27 nov 2026).
const PARTY: PartyCopy = {
  label: "Cine vine",
  name: "Dezvoltare prin artă",
  minutes: "90 de minute",
  adults: { name: "Adulți", price: 250, one: "adult", many: "adulți" },
  kids: { name: "Copii și adolescenți", note: "de la 5 ani", price: 220, one: "copil", many: "copii" },
  less: "Mai puțin",
  more: "Mai mult",
  max: "Cel mult 3 persoane.",
};

export const PRIV_BOOKING = {
  title: "Programează atelierul",
  intro: "Alege câte persoane vin, apoi ziua și ora.",
  typesLabel: PARTY.label,
  party: PARTY,
  types: partyTypes(PARTY),
};

export const PRIV_FAQ: readonly FaqItem[] = [
  { q: "Trebuie să știu să modelez?", a: ["Nu. Aici nu contează cât de frumos iese, ci ce descoperi pe drum."] },
  { q: "De la ce vârstă pot veni copiii?", a: ["De la 5 ani."] },
  {
    q: "Pot să stau lângă copilul meu în timpul atelierului?",
    a: ["Recomandăm să-l lași singur, iar la final îți povestim cum a fost."],
  },
  {
    q: "Înlocuiește atelierul terapia de care are nevoie copilul meu?",
    a: [
      "Atelierele noastre nu înlocuiesc terapia logopedică, ocupațională sau kinetoterapia, dar le pot completa frumos.",
    ],
  },
  { q: "Pot oferi un atelier privat cadou?", a: ["Da, scrie-ne."] },
  { q: "Când primesc piesa?", a: ["După uscare și ardere, în aproximativ 4-6 săptămâni."] },
  // propus de Claude, aprobat de Vali (27 nov 2026) (Vali, 27 nov 2026: 48 de ore la ateliere)
  {
    q: "Ce se întâmplă dacă nu mai putem ajunge?",
    a: [
      "Dacă anulezi cu cel puțin 48 de ore înainte, reprogramăm atelierul. Dacă anunți mai târziu sau nu ajungeți, atelierul se consideră efectuat.",
    ],
  },
];
