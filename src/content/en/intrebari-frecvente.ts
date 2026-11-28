import type { FaqItem } from "@/content/ro/faq";
import { COMP_FAQ } from "@/content/en/servicii/pentru-companii";
import { CONS_FAQ } from "@/content/en/servicii/consiliere";
import { GRUP_FAQ } from "@/content/en/servicii/ateliere-de-grup";
import { PRIV_FAQ } from "@/content/en/servicii/atelier-privat";
import { SCOLI_FAQ } from "@/content/en/servicii/scoli-si-copii";

// English translation of src/content/ro/intrebari-frecvente.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.
export const FAQ_PAGE = {
  title: "Frequently asked questions",
  lede: "Everything you often ask us, in one place.",
  categories: "Categories",
  ask: { ask: "Have another question?", reply: "We reply within 24 hours.", write: "Write to us" },
} as const;

export const FAQ_GENERALE: readonly FaqItem[] = [
  { q: "Do I need to know how to work with clay?", a: ["No."] },
  {
    q: "What should I wear? Will I get dirty?",
    a: [
      "A little, maybe, and it’s part of the charm. Don’t worry, clay comes off clothes and skin easily with warm water.",
    ],
  },
  {
    q: "When and where do I get my piece?",
    a: [
      "Pieces go through drying and firing, so you can collect yours after 4–6 weeks, from the place where the workshop was held.",
    ],
  },
  {
    q: "Can I give a workshop as a gift? Do you have vouchers?",
    a: ["Yes, write to me and we’ll prepare a suitable gift together, for a group workshop or a private one."],
  },
  {
    q: "What’s the difference between counselling and therapy?",
    a: [
      "Personal development counselling is for the times when you want to know yourself better, make a decision or find your direction. Psychotherapy addresses intense or long-lasting emotional suffering, and it can only be provided by a licensed psychotherapist. If I feel you need a different kind of support, I’ll tell you honestly and help you find the right specialist.",
    ],
  },
  {
    q: "How do I sign up and how do I pay?",
    a: [
      // propus de Claude, aprobat de Vali (27 nov 2026): documentul spunea doar „transfer bancar”; din 15 nov 2026 plata e și online (CLAUDE.md).
      "Press “Sign me up” on the workshop you like and fill in the form. You can pay online by card or by bank transfer, and your place is confirmed once the full payment is made.",
    ],
  },
  {
    q: "What happens if I can’t make it?",
    a: [
      "For workshops, if you let me know at least 48 hours in advance, I’ll keep your place at the next workshop or we’ll reschedule your “Growth through art” workshop. For counselling, we’ll reschedule the session if you let me know at least 24 hours in advance. If you let me know later, the amount paid isn’t refunded.",
    ],
  },
  {
    q: "Do you run private workshops for groups of friends or birthdays?",
    a: [
      "Yes, gladly. Tell me how many of you there are and what you’re celebrating, and I’ll suggest a workshop to match.",
    ],
  },
];

/** The categories, in the order of the list; `id` is the anchor. */
export const FAQ_CATEGORIES: readonly { id: string; label: string; items: readonly FaqItem[] }[] = [
  { id: "fq-generale", label: "General", items: FAQ_GENERALE },
  { id: "fq-grup", label: "Group workshops", items: GRUP_FAQ },
  { id: "fq-companii", label: "For companies", items: COMP_FAQ },
  { id: "fq-consiliere", label: "1:1 counselling", items: CONS_FAQ },
  { id: "fq-privat", label: "Growth through art", items: PRIV_FAQ },
  { id: "fq-scoli", label: "Schools and children", items: SCOLI_FAQ },
];
