// English translation of src/content/ro/home/faq.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.
import type { FaqItem } from "@/content/ro/faq";

export const FAQ_ACASA: readonly FaqItem[] = [
  {
    q: "Do I need to know how to work with clay?",
    a: ["Not at all. Most people who come to my workshops touch clay for the first time. I’ll guide you step by step."],
  },
  {
    q: "Can I come on my own?",
    a: ["Of course. Many people come alone and leave as part of a community."],
  },
  {
    q: "I don’t know what suits me. Where do I start?",
    a: [
      "If you’d like to try, a ",
      { page: "ateliereDeGrup", text: "group workshop" },
      " is the easiest way in. If you want something just for yourself, choose a ",
      { page: "atelierPrivat", text: "private workshop" },
      " or a ",
      { page: "consiliere", text: "counselling session" },
      ". You can explore the options on the site or ",
      { page: "contact", text: "write to me" },
      " and I’ll help you choose.",
    ],
  },
];
