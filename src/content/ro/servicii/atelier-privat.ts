import type { HowCopy } from "@/components/servicii/HowItWorks";
import type { ServiceHeroCopy } from "@/components/servicii/ServiceHero";
import type { FaqItem } from "@/content/ro/faq";
import type { ImageKey } from "@/generated/images";

// Atelier privat 1:1. Text copied from the canvas: PrivHero, PrivAteliere4Acordeon, PrivDetalii, PrivProgramare,
// PrivFaq (.aidesigner/canvas/project/).

export const PRIV_HERO: ServiceHeroCopy = {
  label: "Atelier privat 1:1",
  title: "Atelier privat 1:1",
  lede: "Lutul, tu și eu. Un atelier de modelaj, în ritmul tău, fără grup și fără grabă. Pentru adult sau copil.",
  pills: ["pentru adult sau copil", "60 sau 90 de minute", "pentru 1 sau 2 persoane", "și ca voucher-cadou"],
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

const OPTIONS = "Pentru o persoană sau pentru două (cupluri, mamă-fiică), și ca voucher-cadou.";

export const PRIV_WORKSHOPS = {
  title: "Alege atelierul",
  items: [
    {
      title: "Stagiul de modelaj 1:1",
      sub: "tehnici și proiecte personale",
      image: "placeholder-privat",
      alt: "Mâini care modelează un bol de lut",
      focus: "50% 50%",
      lists: [
        {
          lead: "Este pentru tine dacă:",
          items: [
            "Îți dorești să înveți tehnici specifice de modelaj.",
            "Vrei să aduci la viață proiecte personale.",
            "Îți dorești să realizezi obiecte sau proiecte complexe, care necesită timp și mai multă atenție.",
          ],
        },
      ],
      facts: [
        { term: "Durată", text: "60 de minute ședința, 4 ședințe pe lună" },
        { term: "Opțiuni", text: OPTIONS },
      ],
      prices: [
        { amount: "600 lei", who: "adult" },
        { amount: "480 lei", who: "copil" },
      ],
      priceNote: "Prețul include și materialele și arderea piesei.",
      cta: "Rezervă stagiul de modelaj privat",
    },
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
        { amount: "220 lei", who: "copil" },
      ],
      priceNote: "Prețul include materialele. Arderea piesei este opțională.",
      cta: "Rezervă atelierul de autocunoaștere prin lut",
    },
  ] satisfies readonly PrivWorkshop[],
};

export const PRIV_HOW: HowCopy = {
  how: "Nu contează cât de frumos iese, ci ce descoperi pe drum.",
  details: [
    { term: "Pentru cine", text: "Adulți și copii de la 5 ani." },
    { term: "Opțiuni", text: OPTIONS },
    { term: "Piesa ta", text: "După uscare și ardere, în aproximativ 4–6 săptămâni." },
    { term: "Unde", text: "[UNDE]" },
  ],
  card: {
    title: "Vrei să-l oferi cadou?",
    text: "Atelierul privat se poate oferi și ca voucher-cadou.",
    action: { label: "Scrie-ne", kind: "cream", to: { page: "contact" } },
  },
};

export const PRIV_BOOKING = {
  title: "Programează atelierul",
  intro: "Alege atelierul, apoi ziua și ora.",
  typesLabel: "Atelierele",
  types: [
    { name: "Stagiul de modelaj 1:1", meta: "60 de minute · 4 ședințe pe lună", cal: "stagiu-modelaj" },
    {
      name: "Autocunoaștere prin lut și joacă",
      meta: "90 de minute · pentru adult sau pentru copilul tău",
      cal: "lut-si-joaca",
    },
  ],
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
];
