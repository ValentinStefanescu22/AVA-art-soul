import type { HowCopy } from "@/components/servicii/HowItWorks";
import type { ServiceHeroCopy } from "@/components/servicii/ServiceHero";
import type { FaqItem } from "@/content/ro/faq";

// English translation of src/content/ro/servicii/pentru-companii.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.

export const COMP_HERO: ServiceHeroCopy = {
  label: "For companies",
  title: "For companies",
  lede: "Self-discovery and connection events for teams, with clay as the tool.",
  pills: ["3 hours or half a day", "4–16 people", "tailored to your team"],
  cta: { label: "Request a quote", to: { anchor: "#oferta" } },
  image: "placeholder-companii",
  alt: "Hands passing a clay vessel from one to another (temporary photo)",
  focus: "50% 40%",
};

export const COMP_FORMATE = {
  title: "Formats",
  intro:
    "We offer a real break from stress and tiredness, where colleagues discover each other as people, not just as roles. The clay keeps hands busy, and the rest comes naturally: calm, laughter, honest conversations.",
  helpLabel: "When it helps",
  help: [
    "Stress and tiredness",
    "New or remote teams who don’t know each other",
    "Difficulties in communication",
    "The need for a real break",
  ],
  plans: [
    { when: "3 hours", name: "Clay modelling workshop" },
    { when: "half a day", name: "Clay and wellbeing themes" },
    { when: "monthly", name: "Wellbeing programme" },
    { when: "on request", name: "Team building" },
  ],
  price: "Price on request",
  ask: "Request a quote",
  themesLabel: "Possible themes",
  themes: ["Managing stress", "Communication and trust", "The team as a whole", "What motivates me"],
};

export const COMP_HOW: HowCopy = {
  how: "We bring all the materials, to your company’s premises or to an AVA partner venue.",
  details: [
    {
      term: "Group",
      text: "From 4 to 16 people. For larger teams, we split the group or run several sessions.",
    },
    { term: "Where", text: "At your office, at AVA partner venues or in a space of your choice." },
    { term: "Price", text: "On request, with a personalised quote." },
    { term: "Invoice", text: "We issue an invoice to your company." },
  ],
  card: {
    title: "Who facilitates",
    text: "Alessia Văideanu, accredited personal development counsellor and ceramic artist.",
    action: { label: "My story", kind: "more", to: { page: "despreNoi" } },
    portrait: { alt: "Alessia Văideanu" },
  },
};

/** Proof still to come, shown as placeholders under the details. */
export const COMP_PROOF = ["[COMPANY LOGOS, WITH THEIR CONSENT]", "[TESTIMONIAL FROM AN HR PERSON]"];

export const COMP_OFERTA = {
  title: "Request a quote",
  intro:
    "Each workshop is designed for your team, so we’ll send you a personalised quote once we know what your team needs and which format you’ve chosen.",
  note: "We reply within 24 hours.",
  stepBefore: "Step ",
  stepAfter: " of 3",
  next: "Next",
  back: "Back",
  submit: "Send request",
  steps: ["What do you want?", "About the team", "How to reach you"],
  goalsLegend: "What would you like the team to gain?",
  goals: [
    "Managing stress",
    "Communication and trust",
    "To get to know each other better",
    "A real break",
    "To find out what motivates them",
  ],
  otherGoal: "Something else",
  otherLabel: "Tell us what",
  people: "Number of people",
  date: "Approximate date",
  place: "Location",
  placePlaceholder: "at the office, in Bucharest…",
  name: "Name",
  company: "Company",
  email: "Email",
  phone: "Phone",
  optional: "(optional)",
  consentBefore: "I agree to my data being used to receive the quote, according to the ",
  consentLink: "Privacy Policy",
  consentAfter: ".",
  // propus de Claude, aprobat de Vali (27 nov 2026): the canvas has no error or thank-you states.
  sending: "Sending…",
  errors: {
    people: "Tell us how many people are on the team.",
    name: "Please enter your name.",
    company: "Please enter the company name.",
    email: "Enter a valid email address, for example name@company.com.",
    consent: "Please tick the consent box so we can send you the quote.",
    network: "We couldn’t send your request. What you wrote is still here: please try again in a few minutes.",
    unavailable: "The form isn’t active yet. Write to us at ava.events.26@gmail.com and we’ll send you the quote.",
  },
  done: {
    title: "Thank you!",
    text: "We’ve received your request. We’ll reply within 24 hours with a quote for your team.",
  },
  noScript: "The form needs JavaScript. You can write to us directly at ava.events.26@gmail.com.",
  emailSubject: "Quote request for companies",
};

export const COMP_FAQ: readonly FaqItem[] = [
  {
    q: "How many people can you run a workshop for?",
    a: ["Between 4 and 16 people. For larger teams, we split the group or run several sessions."],
  },
  {
    q: "Do you come to our office?",
    a: ["Yes, we bring all the materials. We can also work at AVA partner venues or in a space of your choice."],
  },
  {
    q: "Do colleagues have to talk about personal things?",
    a: ["No. Everyone shares only as much as feels comfortable. The workshops are designed to be safe for everyone."],
  },
  { q: "Do you issue invoices?", a: ["Yes, we issue an invoice to your company."] },
  {
    q: "How much does it cost?",
    a: [
      "Each workshop is designed for your team, so we’ll send you a personalised quote once we know what your team needs and which format you’ve chosen.",
    ],
  },
];
