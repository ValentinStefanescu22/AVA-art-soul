// English translation of src/content/ro/galerie.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.
import { CONTACT } from "@/content/ro/layout";

export const GALERIE = {
  title: "Gallery",
  lede: "Moments from our workshops: people, hands, clay and what takes shape from it.",
  albumsLabel: "Albums", // propus de Claude, aprobat de Vali (27 nov 2026) (only read by screen readers)
  /** “4 photos”, “1 photo” */
  count: (n: number) => (n === 1 ? "1 photo" : `${n} photos`), // singular: propus de Claude, aprobat de Vali (27 nov 2026)
  soon: { text: "Photos from the retreats will come after the first retreat.", title: "Retreats", note: "coming soon" },
  instagram: CONTACT.instagram,
  instagramLabel: "on Instagram",
  lightbox: {
    label: "Photo",
    openPrefix: "Open: ",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
  },
};
