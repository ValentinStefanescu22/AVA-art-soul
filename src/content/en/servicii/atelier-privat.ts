import type { HowCopy } from "@/components/servicii/HowItWorks";
import type { ServiceHeroCopy } from "@/components/servicii/ServiceHero";
import type { FaqItem } from "@/content/ro/faq";
import type { PrivWorkshop } from "@/content/ro/servicii/atelier-privat";
import { partyTypes, type PartyCopy } from "@/lib/cal";

// English translation of src/content/ro/servicii/atelier-privat.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.

export const PRIV_HERO: ServiceHeroCopy = {
  label: "Growth through art",
  title: "Growth through art",
  lede: "The clay, you and me. A modelling workshop at your own pace, with no group and no rush. For adults, children and teenagers.",
  pills: ["for adults and children", "90 minutes", "for 1–3 people", "also as a gift voucher"],
  cta: { label: "Choose a workshop", to: { anchor: "#ateliere" } },
  image: "placeholder-privat",
  alt: "A woman shaping a clay bowl at a table (temporary photo)",
  focus: "50% 35%",
};

export type { PrivWorkshop };

const OPTIONS =
  "For 1–3 people, adults or children, in any mix (couples, mother and daughter, siblings), and also as a gift voucher.";

export const PRIV_WORKSHOPS = {
  title: "Choose a workshop",
  items: [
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
        { amount: "220 lei", who: "child / teenager" },
      ],
      priceNote: "The price includes materials. Firing your piece is optional.",
      cta: "Book the self-discovery through clay workshop",
    },
  ] satisfies readonly PrivWorkshop[],
};

export const PRIV_HOW: HowCopy = {
  how: "It doesn’t matter how beautiful it turns out, but what you discover along the way.",
  details: [
    { term: "Who it’s for", text: "Adults, teenagers and children from 5 years old." },
    { term: "Options", text: OPTIONS },
    { term: "Your piece", text: "After drying and firing, in about 4–6 weeks." },
    { term: "Where", text: "31 Sfântul Elefterie Street, Cotroceni, Sector 5" },
  ],
  card: {
    title: "Want to give it as a gift?",
    text: "The workshop can also be given as a gift voucher.",
    action: { label: "Write to us", kind: "cream", to: { page: "contact" } },
  },
};

const PARTY: PartyCopy = {
  label: "Who’s coming",
  name: "Growth through art",
  minutes: "90 minutes",
  adults: { name: "Adults", price: 250, one: "adult", many: "adults" },
  kids: { name: "Children and teenagers", note: "from 5 years old", price: 220, one: "child", many: "children" },
  less: "Fewer",
  more: "More",
  max: "Up to 3 people.",
};

export const PRIV_BOOKING = {
  title: "Book the workshop",
  intro: "Choose how many people are coming, then the day and time.",
  typesLabel: PARTY.label,
  party: PARTY,
  types: partyTypes(PARTY),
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
  {
    q: "What if we can’t make it?",
    a: [
      "If you cancel at least 48 hours in advance, we’ll reschedule the workshop. If you let us know later or don’t come, the workshop counts as held.",
    ],
  },
];
