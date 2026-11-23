import { fromLei } from "@/content/ateliere";
import type { HowCopy } from "@/components/servicii/HowItWorks";
import type { ServiceHeroCopy } from "@/components/servicii/ServiceHero";
import type { FaqItem } from "@/content/ro/faq";

// Ateliere de grup. Text copied from the canvas: GrupHero2Aman, GrupCraciun2Beculete, GrupSolicita, GrupDetalii,
// GrupFaq (.aidesigner/canvas/project/). The workshops themselves (dates, prices, places) are in src/content/ateliere.ts.

export const GRUP_HERO: ServiceHeroCopy = {
  label: "Ateliere de grup",
  title: "Ateliere de grup",
  lede: "În fiecare lună ne strângem în jurul lutului, cu o temă nouă de fiecare dată. Lucrăm cu mâinile, vorbim, ne ascultăm. Nu ai nevoie de experiență, doar de curiozitate.",
  pills: ["în fiecare lună", "3 ore", "gustare și băutură incluse", `de la ${fromLei()} lei`],
  cta: { label: "Vezi următoarele ateliere", to: { anchor: "#ateliere" } },
  image: "atelier-hero",
  alt: "Masa lungă de la atelierul din octombrie: opt oameni modelează lut, cu ceai și gustări între ei",
  focus: "50% 55%",
};

export const GRUP_TICKETS = {
  title: "Atelierele care urmează",
  time: (hhmm: string) => `ora ${hhmm}`,
  timeTodo: "[ORA]",
  zoneTodo: "[LOCAȚIA]",
  lei: (n: number) => `${n} lei`,
  signUp: "Mă înscriu",
  soldOut: "Sold out",
  nextOne: "Vezi următorul atelier",
  /** Propus de Claude, de aprobat: shown when no date is set yet. */
  none: "Data următorului atelier o anunț în curând.",
};

export const GRUP_SOLICITA = {
  title: "Ai deja un grup?",
  text: "Dacă vreți să veniți împreună, cu prietenii, cu familia sau pentru o zi specială, pregătesc un atelier doar pentru voi, la o dată care vă convine și cu o temă aleasă împreună. Scrie-mi câți sunteți și ce v-ar plăcea, iar eu revin cu o propunere.",
  cta: "Solicită un atelier",
  note: "Îți răspundem în maxim 24 de ore.",
  alt: "Participanți aplecați peste bucățile de lut, la masa atelierului",
};

export const GRUP_HOW: HowCopy = {
  how: "Atelier lunar, 3 ore, cu o temă diferită de fiecare dată, uneori în colaborare cu alți artiști sau antreprenori.",
  details: [
    {
      term: "Ce include",
      text: "Materiale, ghidare, o băutură și o gustare, și posibilitatea de ardere a piesei, la alegerea fiecăruia.",
    },
    { term: "Grup", text: "Maxim 8 persoane, ca să rămână intim." },
    { term: "Preț", text: `De la ${fromLei()} lei / persoană, în funcție de temă.` },
    { term: "Unde", text: "Cotroceni, București. Adresa exactă o primești la înscriere." },
  ],
  card: {
    title: "Ești artist sau antreprenor și vrei să facem un atelier împreună?",
    text: "Pentru că AVA Art & Soul este o comunitate în continuă creștere, ne-ar face plăcere să te avem alături, printre colaboratorii noștri.",
    action: { label: "Scrie-ne", kind: "cream", to: { page: "contact" } },
  },
};

export const GRUP_FAQ: readonly FaqItem[] = [
  { q: "Am nevoie de experiență?", a: ["Nu. Vino doar cu curiozitate, de restul ne ocupăm noi."] },
  {
    q: "Ce să port?",
    a: [
      "Alege haine comode, pe care nu te deranjează să le murdărești cu lut. Totuși, stai fără grijă, lutul se ia foarte ușor de pe haine sau piele cu puțină apă caldă.",
    ],
  },
  {
    q: "Când îmi iau piesa?",
    a: ["Piesele trec prin uscare și ardere, așa că le poți ridica după 4-6 săptămâni, de la locul atelierului."],
  },
  {
    q: "Ce se întâmplă dacă nu mai pot ajunge?",
    a: [
      "Fiind o afacere la început de drum, fiecare loc ocupat are un impact asupra noastră. Astfel, suma achitată nu se returnează, dar dacă nu mai poți ajunge și ne anunți cu cel puțin 24 de ore înainte, îți păstrăm un loc la următorul atelier.",
    ],
  },
  { q: "Pot oferi un atelier cadou?", a: ["Da, scrie-ne și pregătim unul."] },
];
