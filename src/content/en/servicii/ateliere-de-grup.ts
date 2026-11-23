import { fromLei } from "@/content/ateliere";
import type { HowCopy } from "@/components/servicii/HowItWorks";
import type { ServiceHeroCopy } from "@/components/servicii/ServiceHero";
import type { FaqItem } from "@/content/ro/faq";

// English translation of src/content/ro/servicii/ateliere-de-grup.ts (Claude, 2026-11-23); to be checked by Alessia.

export const GRUP_HERO: ServiceHeroCopy = {
  label: "Group workshops",
  title: "Group workshops",
  lede: "Every month we gather around the clay, with a new theme each time. We work with our hands, we talk, we listen. You don’t need any experience, just curiosity.",
  pills: ["every month", "3 hours", "snack and drink included", `from ${fromLei()} lei`],
  cta: { label: "See the upcoming workshops", to: { anchor: "#ateliere" } },
  image: "atelier-hero",
  alt: "The long table at the October workshop: eight people shaping clay, with tea and snacks between them",
  focus: "50% 55%",
};

export const GRUP_TICKETS = {
  title: "Upcoming workshops",
  time: (hhmm: string) => `at ${hhmm}`,
  timeTodo: "[TIME]",
  zoneTodo: "[LOCATION]",
  lei: (n: number) => `${n} lei`,
  signUp: "Sign me up",
  soldOut: "Sold out",
  nextOne: "See the next workshop",
  /** Propus de Claude, de aprobat: shown when no date is set yet. */
  none: "I’ll announce the date of the next workshop soon.",
};

export const GRUP_SOLICITA = {
  title: "Already have a group?",
  text: "If you’d like to come together, with friends, with family or for a special day, I’ll prepare a workshop just for you, on a date that suits you and with a theme we choose together. Tell me how many of you there are and what you’d enjoy, and I’ll come back with a proposal.",
  cta: "Request a workshop",
  note: "We reply within 24 hours.",
  alt: "Participants leaning over pieces of clay at the workshop table",
};

export const GRUP_HOW: HowCopy = {
  how: "A monthly workshop, 3 hours, with a different theme each time, sometimes in collaboration with other artists or entrepreneurs.",
  details: [
    {
      term: "What’s included",
      text: "Materials, guidance, a drink and a snack, and the option to have your piece fired, as each person prefers.",
    },
    { term: "Group", text: "Up to 8 people, so it stays intimate." },
    { term: "Price", text: `From ${fromLei()} lei / person, depending on the theme.` },
    { term: "Where", text: "Cotroceni, Bucharest. You get the exact address when you sign up." },
  ],
  card: {
    title: "Are you an artist or entrepreneur and would like to run a workshop together?",
    text: "AVA Art & Soul is a community that keeps growing, and we’d love to have you among our collaborators.",
    action: { label: "Write to us", kind: "cream", to: { page: "contact" } },
  },
};

export const GRUP_FAQ: readonly FaqItem[] = [
  { q: "Do I need experience?", a: ["No. Just bring your curiosity, we’ll take care of the rest."] },
  {
    q: "What should I wear?",
    a: [
      "Choose comfortable clothes that you don’t mind getting clay on. Don’t worry, though: clay comes off clothes and skin very easily with a little warm water.",
    ],
  },
  {
    q: "When do I get my piece?",
    a: ["Pieces go through drying and firing, so you can collect yours after 4–6 weeks, from the workshop venue."],
  },
  {
    q: "What happens if I can’t make it?",
    a: [
      "We’re a business just starting out, so every booked place matters to us. That’s why the amount paid isn’t refunded, but if you can’t come and let us know at least 24 hours in advance, we’ll keep a place for you at the next workshop.",
    ],
  },
  { q: "Can I give a workshop as a gift?", a: ["Yes, write to us and we’ll prepare one."] },
];
