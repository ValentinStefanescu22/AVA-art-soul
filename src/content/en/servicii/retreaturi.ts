import type { ComingSoonCopy } from "@/components/servicii/ComingSoon";
import { LAYOUT_COPY } from "@/content/en/layout";

// English translation of src/content/ro/servicii/retreaturi.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.

export const RETREATURI: ComingSoonCopy = {
  crumb: "Retreats",
  pill: "Coming soon",
  title: "Retreats",
  lede: "A few days away from the city, with clay, nature, quiet and people looking for the same thing as you.",
  note: "The next retreat is being prepared. Leave us your email and get an extra discount at launch.",
  image: "placeholder-retreat",
  alt: "A wooden cabin in a pine forest (temporary photo)",
  focus: "50% 60%",
  form: {
    ...LAYOUT_COPY.newsletter, // messages the canvas does not show: the footer's
    email: "Email",
    placeholder: "name@email.com",
    submit: "Tell me when it launches",
    consentBefore: "I agree to receive emails from AVA Art & Soul. You can unsubscribe at any time. ",
    consentAfter: "",
  },
};
