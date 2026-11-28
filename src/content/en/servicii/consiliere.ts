import type { HowCopy } from "@/components/servicii/HowItWorks";
import type { ServiceHeroCopy } from "@/components/servicii/ServiceHero";
import type { FaqItem } from "@/content/ro/faq";

// English translation of src/content/ro/servicii/consiliere.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.

export const CONS_HERO: ServiceHeroCopy = {
  label: "1:1 counselling",
  title: "1:1 counselling",
  lede: "I support you on your journey and guide you towards your authentic self. I help you explore what’s troubling you, reach the goals you’ve set and build healthy relationships with the people around you.",
  pills: ["60–90 minutes", "online or in person", "180 lei / hour", "free first chat"],
  cta: { label: "Book a session", to: { anchor: "#programare" } },
  image: "placeholder-consiliere",
  alt: "Two people sitting at a table, each holding a mug (temporary photo)",
  focus: "50% 50%",
};

export const CONS_QUESTIONS = {
  title: "Do you recognise yourself here?",
  items: [
    "Are you going through a change and don’t yet know what place it has in your life?",
    "Do you feel stuck, even though you want to move forward?",
    "Do you want to know yourself better, to understand what you feel and why?",
    "Are you wondering where you want to go and what truly matters to you?",
  ],
  cta: "Book a session",
};

export const CONS_HOW: HowCopy = {
  how: "Everything you tell me stays confidential.",
  details: [
    { term: "Length", text: "60–90 minutes." },
    { term: "Where", text: "Online or in person, whichever suits you best." },
    { term: "Rhythm", text: "Weekly, then every two weeks or monthly, depending on what you need." },
    { term: "Price", text: "180 lei / hour." },
  ],
  card: {
    title: "The first meeting",
    text: "Book a free 15-minute introductory chat, online.",
    action: { label: "Book the chat", kind: "accent", to: { anchor: "#programare" } },
  },
};

export const CONS_DELIMIT = {
  title: "Counselling or psychotherapy?",
  text: "Personal development counselling does not replace psychotherapy or medical treatment. Personal development counselling is for people without mental disorders.",
};

export const CONS_BOOKING = {
  title: "Book a session",
  intro: "The first meeting: book a free 15-minute introductory chat, online.",
  typesLabel: "The sessions",
  types: [
    { name: "Introductory chat", meta: "15 minutes · online · free", cal: "discutie-de-cunoastere" },
    { name: "Counselling session, 60 minutes", meta: "online or in person · 180 lei", cal: "sedinta-de-consiliere-60" },
    { name: "Counselling session, 90 minutes", meta: "online or in person · 270 lei", cal: "sedinta-de-consiliere-90" },
  ],
};

export const CONS_FAQ: readonly FaqItem[] = [
  {
    q: "How many sessions will I need?",
    a: [
      "It depends on you and what you want to work on. Some people come for a few meetings, others for a longer process. We decide together after the first session and adapt along the way, according to what you need.",
    ],
  },
  { q: "Do we meet online or in person?", a: ["Either, whichever suits you best."] },
  { q: "Does what we discuss stay between us?", a: ["Yes. Everything you tell me stays confidential."] },
  {
    q: "What if I need psychotherapy?",
    a: [
      "If we feel along the way that you need a different kind of support, I’ll tell you honestly and help you find the right specialist.",
    ],
  },
  { q: "How do I pay?", a: ["Online, by card, in the calendar itself, when you book."] },
  {
    q: "What happens if I can’t make it?",
    a: [
      "If you cancel at least 24 hours in advance, we’ll reschedule the session. If you let us know later or don’t show up, the session counts as held.",
    ],
  },
];
