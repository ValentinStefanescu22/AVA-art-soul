import type { ComingSoonCopy } from "@/components/servicii/ComingSoon";
import { RETREATURI } from "@/content/ro/servicii/retreaturi";

// Evenimente: none planned yet (Vali, 12 nov 2026), so „În curând” + the newsletter. Text copied from the canvas:
// Evenimente1Ecran (.aidesigner/canvas/project/). When events exist, they get their own list here (nearest first).

export const EVENIMENTE: ComingSoonCopy = {
  pill: "În curând",
  title: "Evenimente",
  lede: "Evenimente pe care le pregătesc pentru voi, dincolo de atelierele lunare.",
  note: "Fii primul care află de următorul nostru eveniment și primește 5% discount la următorul eveniment.",
  image: "hero-lut",
  alt: "Lut sculptat în valuri, în nuanțe de teracotă",
  focus: "50% 50%",
  form: { ...RETREATURI.form, submit: "Abonează-te" },
};
