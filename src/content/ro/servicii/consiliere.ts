import type { HowCopy } from "@/components/servicii/HowItWorks";
import type { ServiceHeroCopy } from "@/components/servicii/ServiceHero";
import type { FaqItem } from "@/content/ro/faq";

// Consiliere 1:1. Text copied from the canvas: ConsHero, ConsIntrebari5Coloane, ConsDetalii, ConsProgramare1Luna,
// ConsFaq (.aidesigner/canvas/project/).

export const CONS_HERO: ServiceHeroCopy = {
  label: "Consiliere 1:1",
  title: "Consiliere 1:1",
  lede: "Te susțin în drumul tău și te ghidez spre versiunea ta autentică. Te ajut să explorezi ce te frământă, să îți atingi obiectivele propuse și să formezi relații sănătoase cu cei din jur.",
  pills: ["60–90 de minute", "online sau față în față", "180 lei / oră", "prima discuție gratuită"],
  cta: { label: "Programează o ședință", to: { anchor: "#programare" } },
  image: "placeholder-consiliere",
  alt: "Două persoane stau la masă, cu câte o cană în mâini (fotografie provizorie)",
  focus: "50% 50%",
};

export const CONS_QUESTIONS = {
  title: "Te regăsești aici?",
  items: [
    "Treci printr-o schimbare și nu știi încă ce loc ocupă ea în viața ta?",
    "Simți că ai rămas pe loc, deși îți dorești să mergi mai departe?",
    "Îți dorești să te cunoști mai bine, să înțelegi ce simți și de ce?",
    "Te întrebi încotro vrei să mergi și ce contează cu adevărat pentru tine?",
  ],
  cta: "Programează o ședință",
};

export const CONS_HOW: HowCopy = {
  how: "Tot ce îmi spui rămâne confidențial.",
  details: [
    { term: "Durată", text: "60–90 de minute." },
    { term: "Unde", text: "Online sau față în față, cum îți e mai bine." },
    { term: "Ritm", text: "Săptămânal, apoi bilunar sau lunar, în funcție de nevoia ta." },
    { term: "Preț", text: "180 lei / oră." },
  ],
  card: {
    title: "Prima întâlnire",
    text: "Programează o discuție de cunoaștere de 15 minute, gratuită, online.",
    action: { label: "Programează discuția", kind: "accent", to: { anchor: "#programare" } },
  },
};

export const CONS_DELIMIT = {
  title: "Consiliere sau psihoterapie?",
  text: "Consilierea în dezvoltare personală nu înlocuiește psihoterapia sau tratamentul medical. Consilierea în dezvoltare personală se adresează persoanelor fără tulburări psihice.",
};

export const CONS_BOOKING = {
  title: "Programează o ședință",
  intro: "Prima întâlnire: programează o discuție de cunoaștere de 15 minute, gratuită, online.",
  typesLabel: "Ședințele",
  types: [
    { name: "Discuție de cunoaștere", meta: "15 minute · online · gratuită", cal: "discutie-de-cunoastere" },
    // Vali, 27 nov 2026: plata cu cardul în Cal.com, înainte de programare; un preț pe tip, deci un tip pe durată.
    // Numele și meta: propus de Claude, aprobat de Vali (27 nov 2026).
    {
      name: "Ședință de consiliere, 60 de minute",
      meta: "online sau față în față · 180 lei",
      cal: "sedinta-de-consiliere-60",
    },
    {
      name: "Ședință de consiliere, 90 de minute",
      meta: "online sau față în față · 270 lei",
      cal: "sedinta-de-consiliere-90",
    },
  ],
};

export const CONS_FAQ: readonly FaqItem[] = [
  {
    q: "Câte ședințe îmi trebuie?",
    a: [
      "Depinde de tine și de ce vrei să lucrezi. Sunt oameni care vin pentru câteva întâlniri, alții pentru un proces mai lung. Stabilim împreună după prima ședință și ne adaptăm pe parcurs în funcție de ce ai nevoie.",
    ],
  },
  { q: "Ne vedem online sau față în față?", a: ["Ambele variante, cum îți e mai bine."] },
  { q: "Ce discutăm rămâne între noi?", a: ["Da. Tot ce îmi spui rămâne confidențial."] },
  {
    q: "Ce se întâmplă dacă am nevoie de psihoterapie?",
    a: [
      "Dacă simțim pe parcurs că ai nevoie de alt fel de sprijin, îți spun sincer și te ajut să găsești un specialist potrivit.",
    ],
  },
  // propus de Claude, aprobat de Vali (27 nov 2026) (Vali, 27 nov 2026: cu cardul, în calendar, înainte de programare)
  { q: "Cum plătesc?", a: ["Online, cu cardul, chiar în calendar, când te programezi."] },
  {
    q: "Ce se întâmplă dacă nu mai pot ajunge?",
    a: [
      "Dacă anulezi cu cel puțin 24 de ore înainte, reprogramăm ședința. Dacă anunți mai târziu sau nu ajungi, ședința se consideră efectuată.",
    ],
  },
];
