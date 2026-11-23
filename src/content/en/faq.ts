// English translation of src/content/ro/faq.ts (Claude, 2026-11-23); to be checked by Alessia.
import type { FaqPart as RoPart, FaqItem as RoItem } from "@/content/ro/faq";

export type FaqPart = RoPart;
export type FaqItem = RoItem;

export const FAQ_COMMON = {
  title: "Frequently asked questions",
  other: {
    ask: "Have another question?",
    reply: "We’ll answer within 24 hours.",
    write: "Write to me",
    all: "All questions",
  },
} as const;
