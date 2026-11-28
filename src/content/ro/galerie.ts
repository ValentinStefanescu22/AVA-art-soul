import { CONTACT } from "@/content/ro/layout";

// Galerie. Text copied from the canvas: Galerie2Albume (.aidesigner/canvas/project/).

export const GALERIE = {
  title: "Galerie",
  lede: "Momente de la atelierele noastre: oameni, mâini, lut și ce prinde formă din el.",
  albumsLabel: "Albume", // propus de Claude, aprobat de Vali (27 nov 2026) (only read by screen readers)
  /** „4 fotografii”, „1 fotografie” */
  count: (n: number) => (n === 1 ? "1 fotografie" : `${n} fotografii`), // singular: propus de Claude, aprobat de Vali (27 nov 2026)
  soon: { text: "Pozele de la retreaturi vin după primul retreat.", title: "Retreaturi", note: "în curând" },
  instagram: CONTACT.instagram,
  instagramLabel: "pe Instagram",
  lightbox: {
    label: "Fotografie",
    openPrefix: "Deschide: ",
    close: "Închide",
    prev: "Fotografia anterioară",
    next: "Fotografia următoare",
  },
};
