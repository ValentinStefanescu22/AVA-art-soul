import type { HowCopy } from "@/components/servicii/HowItWorks";
import type { ServiceHeroCopy } from "@/components/servicii/ServiceHero";
import type { FaqItem } from "@/content/ro/faq";

// English translation of src/content/ro/servicii/scoli-si-copii.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.

export const SCOLI_HERO: ServiceHeroCopy = {
  label: "For schools and children",
  title: "For schools and children",
  lede: "Clay modelling, designed to be playful and educational: children learn about clay and modelling techniques, while keeping the fun and curiosity of the moment.",
  pills: ["from 6 years old", "60 minutes", "50 lei / child", "School otherwise · Green week"],
  cta: { label: "Write to us", to: { page: "contact" } },
  image: "placeholder-copii",
  alt: "A smiling child holding a clay vessel (temporary photo)",
  focus: "60% 35%",
};

export const SCOLI_HOW: HowCopy = {
  how: "For “School otherwise”, Green week or after-school: we bring all the materials.",
  details: [
    { term: "Age", text: "From 6 years old." },
    { term: "Length", text: "60 minutes." },
    { term: "Price", text: "50 lei / child. 10% discount for groups of at least 20 children." },
    {
      term: "Materials",
      text: "We take care of the materials, and the little ones can take their modelled piece home.",
    },
  ],
  card: {
    title: "Want a workshop at your place?",
    text: "Tell us how many children there are and what period suits you.",
    action: { label: "Write to us", kind: "cream", to: { page: "contact" } },
  },
};

export const SCOLI_FAQ: readonly FaqItem[] = [
  { q: "What ages are the workshops for?", a: ["From 6 years old."] },
  { q: "Do you come to our school or after-school?", a: ["Yes, we bring all the materials."] },
  { q: "How long does a workshop last?", a: ["One hour."] },
];
