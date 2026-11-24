import type { HowCopy } from "@/components/servicii/HowItWorks";
import type { ServiceHeroCopy } from "@/components/servicii/ServiceHero";
import type { FaqItem } from "@/content/ro/faq";
import type { PrivWorkshop } from "@/content/ro/servicii/atelier-privat";

// English translation of src/content/ro/servicii/atelier-privat.ts (Claude, 2026-11-23); to be checked by Alessia.

export const PRIV_HERO: ServiceHeroCopy = {
  label: "Private 1:1 workshop",
  title: "Private 1:1 workshop",
  lede: "The clay, you and me. A modelling workshop at your own pace, with no group and no rush. For adults or children.",
  pills: ["for adults or children", "60 or 90 minutes", "for 1 or 2 people", "also as a gift voucher"],
  cta: { label: "Choose a workshop", to: { anchor: "#ateliere" } },
  image: "placeholder-privat",
  alt: "A woman shaping a clay bowl at a table (temporary photo)",
  focus: "50% 35%",
};

export type { PrivWorkshop };

const OPTIONS = "For one person or two (couples, mother and daughter), and also as a gift voucher.";

export const PRIV_WORKSHOPS = {
  title: "Choose a workshop",
  items: [
    {
      title: "1:1 modelling course",
      sub: "techniques and personal projects",
      image: "placeholder-privat",
      alt: "Hands shaping a clay bowl",
      focus: "50% 50%",
      lists: [
        {
          lead: "It’s for you if:",
          items: [
            "You want to learn specific modelling techniques.",
            "You want to bring personal projects to life.",
            "You want to make complex objects or projects that take time and more attention.",
          ],
        },
      ],
      facts: [
        { term: "Length", text: "60-minute sessions, 4 sessions a month" },
        { term: "Options", text: OPTIONS },
      ],
      prices: [
        { amount: "600 lei", who: "adult" },
        { amount: "480 lei", who: "child" },
      ],
      priceNote: "The price includes materials and the firing of your piece.",
      cta: "Book the private modelling course",
    },
    {
      title: "Self-discovery through clay and play",
      sub: "for adults or for your child",
      image: "servicii-privat",
      alt: "A participant absorbed in her clay piece",
      focus: "50% 35%",
      lists: [
        {
          lead: "For you, if:",
          items: [
            "You find it hard to put what you feel into words?",
            "You find it hard to open up in front of others, especially in a group?",
            "You feel uncomfortable being vulnerable, but still want to know yourself better?",
          ],
        },
        {
          lead: "For your child, if:",
          items: [
            "They find it hard to say what they feel or think?",
            "They need to develop their fine or gross motor skills?",
            "They’re working on movement coordination and need an activity they enjoy?",
            "They feel more at ease playing than talking?",
          ],
        },
      ],
      note: "Our workshops don’t replace speech therapy, occupational therapy or physiotherapy, but they can complement them nicely.",
      facts: [
        { term: "Length", text: "90 minutes" },
        { term: "Options", text: OPTIONS },
      ],
      prices: [
        { amount: "250 lei", who: "adult" },
        { amount: "220 lei", who: "child" },
      ],
      priceNote: "The price includes materials. Firing your piece is optional.",
      cta: "Book the self-discovery through clay workshop",
    },
  ] satisfies readonly PrivWorkshop[],
};

export const PRIV_HOW: HowCopy = {
  how: "It doesn’t matter how beautiful it turns out, but what you discover along the way.",
  details: [
    { term: "Who it’s for", text: "Adults and children from 5 years old." },
    { term: "Options", text: OPTIONS },
    { term: "Your piece", text: "After drying and firing, in about 4–6 weeks." },
    { term: "Where", text: "[WHERE]" },
  ],
  card: {
    title: "Want to give it as a gift?",
    text: "The private workshop can also be given as a gift voucher.",
    action: { label: "Write to us", kind: "cream", to: { page: "contact" } },
  },
};

export const PRIV_BOOKING = {
  title: "Book the workshop",
  intro: "Choose the workshop, then the day and time.",
  typesLabel: "The workshops",
  types: [
    { name: "1:1 modelling course", meta: "60 minutes · 4 sessions a month", cal: "stagiu-modelaj" },
    {
      name: "Self-discovery through clay and play",
      meta: "90 minutes · for adults or for your child",
      cal: "lut-si-joaca",
    },
  ],
};

export const PRIV_FAQ: readonly FaqItem[] = [
  {
    q: "Do I need to know how to model clay?",
    a: ["No. Here it doesn’t matter how beautiful it turns out, but what you discover along the way."],
  },
  { q: "From what age can children come?", a: ["From 5 years old."] },
  {
    q: "Can I stay next to my child during the workshop?",
    a: ["We recommend leaving them on their own, and at the end we’ll tell you how it went."],
  },
  {
    q: "Does the workshop replace the therapy my child needs?",
    a: [
      "Our workshops don’t replace speech therapy, occupational therapy or physiotherapy, but they can complement them nicely.",
    ],
  },
  { q: "Can I give a private workshop as a gift?", a: ["Yes, write to us."] },
  { q: "When do I get my piece?", a: ["After drying and firing, in about 4–6 weeks."] },
];
