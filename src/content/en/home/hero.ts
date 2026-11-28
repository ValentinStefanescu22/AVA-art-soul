// English translation of src/content/ro/home/hero.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.
export const HERO = {
  strip: {
    label: "Next workshop",
    soldOut: "Sold out",
    signUp: "Sign me up",
    at: "at",
  },
  soul: "Art & Soul",
  /** Read only by screen readers, before the visible title: the page's name. */
  titleHidden: "AVA Art & Soul: ",
  title: ["Creation.", "Connection.", "Self-discovery."],
  lede: "Clay workshops, counselling and retreats for the moments when you need to hear yourself again. For you or for your team.",
  forYou: "For you",
  forCompanies: "For companies",
  sealText: "AVA · ART & SOUL · SELF-DISCOVERY THROUGH CREATION · ",
  /** The clay photo is decoration: the title says what the page is. */
  photoAlt: "",
} as const;

/** Visible placeholders for details not decided yet. */
export const PLACEHOLDER = { time: "[TIME]", zone: "[LOCATION]" } as const;
