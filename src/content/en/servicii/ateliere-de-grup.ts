import { fromLei } from "@/content/ateliere";
import type { HowCopy } from "@/components/servicii/HowItWorks";
import type { ServiceHeroCopy } from "@/components/servicii/ServiceHero";
import type { FaqItem } from "@/content/ro/faq";

// English translation of src/content/ro/servicii/ateliere-de-grup.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.

export const GRUP_HERO: ServiceHeroCopy = {
  label: "Group workshops",
  title: "Group workshops",
  lede: "Every month we gather around the clay, with a new theme each time. We work with our hands, we talk, we listen. You don’t need any experience, just curiosity.",
  pills: ["every month", "3 hours", "snack and drink included", `from ${fromLei()} lei`],
  cta: { label: "See the upcoming workshops", to: { anchor: "#ateliere" } },
  // from Pauza de suflet #2 (Vali chose the new background, 25 nov 2026)
  image: "galerie-pauza-2-img-0091",
  alt: "Two participants rolling out clay at a table decorated with red berry sprigs",
  focus: "55% 45%",
};

export const GRUP_TICKETS = {
  title: "Upcoming workshops",
  time: (hhmm: string) => `at ${hhmm}`,
  timeTodo: "[TIME]",
  zoneTodo: "[LOCATION]",
  lei: (n: number) => `${n} lei`,
  signUp: "Sign me up",
  payCard: "Pay by card",
  soldOut: "Sold out",
  nextOne: "See the next workshop",
  /** propus de Claude, aprobat de Vali (27 nov 2026): shown when no date is set yet. */
  none: "I’ll announce the date of the next workshop soon.",
  notify: "Be the first to hear about a new workshop",
};

/** E8: live seats and paying by bank transfer. */
export const GRUP_TRANSFER = {
  seats: {
    one: "Last seat left",
    many: "{n} seats left",
    manyDe: "{n} seats left",
    none: "All seats are taken",
  },
  open: "Pay by bank transfer",
  title: "Book a seat, pay by bank transfer",
  lead: "I’ll hold your seat for 48 hours. Once the payment arrives, I’ll email you the confirmation and the exact address.",
  name: "Full name",
  email: "Email",
  phone: "Phone",
  address: "Billing address", // Claude; approved by Vali, 2026-11-27
  terms: ["I’ve read the ", "booking, payment and cancellation rules", " and I agree to them."],
  photo: "I’m happy to appear in photos from the workshop (optional).",
  submit: "Book my seat",
  sending: "Booking…",
  close: "Close",
  errors: {
    name: "Please tell me your name.",
    email: "Please enter a valid email address, e.g. name@example.com.",
    phone: "Please leave a phone number, in case I need to let you know something.",
    address: "Please write the address for the invoice: street, number, city.",
    terms: "Please tick the box so I can hold your seat.",
    full: "All the seats have just gone. I hope to see you at the next workshop!",
    busy: "Too many tries in a minute. Please try again a little later.",
    network: "The booking didn’t go through. What you wrote is still here: please try again in a few minutes.",
  },
  done: {
    title: "Your seat is booked",
    text: "Please make the transfer within 48 hours, using the details below. If the payment hasn’t arrived by then, the seat is released.",
    amount: "Amount",
    to: "Beneficiary",
    iban: "IBAN",
    bank: "Bank",
    reference: "Payment reference",
    until: "By",
    copy: "Copy",
    copied: "Copied",
    note: "Please include the code in the payment reference, so I know the transfer is yours.",
  },
  emailSubject: "Rezervare prin transfer: ",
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
      "We’re a business just starting out, so every booked place matters to us. That’s why the amount paid isn’t refunded, but if you can’t come and let us know at least 48 hours in advance, we’ll keep a place for you at the next workshop.",
    ],
  },
  { q: "Can I give a workshop as a gift?", a: ["Yes, write to us and we’ll prepare one."] },
];
