import type { HowCopy } from "@/components/servicii/HowItWorks";
import type { ServiceHeroCopy } from "@/components/servicii/ServiceHero";
import type { FaqItem } from "@/content/ro/faq";

// Pentru școli și copii. Text copied from the canvas: ScoliHero, ScoliDetalii, ScoliFaq (.aidesigner/canvas/project/).

export const SCOLI_HERO: ServiceHeroCopy = {
  label: "Pentru școli și copii",
  title: "Pentru școli și copii",
  lede: "Modelaj în lut, gândit într-un mod ludic și educațional: copiii învață despre argilă și tehnici de modelare, păstrând totodată distracția și curiozitatea momentului.",
  pills: ["de la 6 ani", "60 de minute", "50 lei / copil", "Școala altfel · Săptămâna verde"],
  cta: { label: "Scrie-ne", to: { page: "contact" } },
  image: "placeholder-copii",
  alt: "Un copil zâmbește, cu un vas de lut în mâini (fotografie provizorie)",
  focus: "60% 35%",
};

export const SCOLI_HOW: HowCopy = {
  how: "Pentru Școala altfel, Săptămâna verde sau afterschool: venim cu toate materialele.",
  details: [
    { term: "Vârstă", text: "De la 6 ani." },
    { term: "Durată", text: "60 de minute." },
    { term: "Preț", text: "50 lei / copil. 10% reducere pentru grupuri de minimum 20 de copii." },
    { term: "Materiale", text: "Ne ocupăm noi de materiale, iar cei mici își pot lua obiectul modelat acasă." },
  ],
  card: {
    title: "Vreți un atelier la voi?",
    text: "Spune-ne câți copii sunt și ce perioadă vă convine.",
    action: { label: "Scrie-ne", kind: "cream", to: { page: "contact" } },
  },
};

export const SCOLI_FAQ: readonly FaqItem[] = [
  { q: "Pentru ce vârste sunt atelierele?", a: ["De la 6 ani."] },
  { q: "Veniți la noi la școală sau la afterschool?", a: ["Da, venim cu toate materialele."] },
  { q: "Cât durează un atelier?", a: ["O oră."] },
];
