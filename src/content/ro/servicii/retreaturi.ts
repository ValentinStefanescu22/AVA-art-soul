import type { ComingSoonCopy } from "@/components/servicii/ComingSoon";
import { LAYOUT_COPY } from "@/content/ro/layout";

// Retreaturi. Text copied from the canvas: Retreat1Ecran (.aidesigner/canvas/project/).

export const RETREATURI: ComingSoonCopy = {
  crumb: "Retreaturi",
  pill: "În curând",
  title: "Retreaturi",
  lede: "Câteva zile departe de oraș, cu lut, natură, liniște și oameni care caută același lucru ca tine.",
  note: "Următorul retreat e în pregătire. Lasă-ne emailul și beneficiază de un extra discount la lansare.",
  image: "placeholder-retreat",
  alt: "Cabană de lemn într-o pădure de pini (fotografie provizorie)",
  focus: "50% 60%",
  form: {
    ...LAYOUT_COPY.newsletter, // messages the canvas does not show: the footer's
    email: "Email",
    placeholder: "numele@email.ro",
    submit: "Anunță-mă la lansare",
    consentBefore: "Sunt de acord să primesc emailuri de la AVA Art & Soul. Te poți dezabona oricând. ",
    consentAfter: "",
  },
};
