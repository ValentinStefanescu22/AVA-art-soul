// English translation of src/content/ro/evenimente.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.
import type { ComingSoonCopy } from "@/components/servicii/ComingSoon";
import { RETREATURI } from "@/content/en/servicii/retreaturi";

export const EVENIMENTE: ComingSoonCopy = {
  pill: "Coming soon",
  title: "Events",
  lede: "Events I’m preparing for you, beyond the monthly workshops.",
  note: "Be the first to hear about our next event and get 5% off your next event.",
  image: "hero-lut",
  alt: "Clay sculpted in waves, in terracotta shades",
  focus: "50% 50%",
  form: { ...RETREATURI.form, submit: "Subscribe" },
};
