import type { HowCopy } from "@/components/servicii/HowItWorks";
import type { ServiceHeroCopy } from "@/components/servicii/ServiceHero";
import type { FaqItem } from "@/content/ro/faq";

// Pentru companii. Text copied from the canvas: CompHero, CompFormate1Planuri, CompDetalii, CompOferta4Pasi, CompFaq
// (.aidesigner/canvas/project/).

export const COMP_HERO: ServiceHeroCopy = {
  label: "Pentru companii",
  title: "Pentru companii",
  lede: "Evenimente de autocunoaștere și conectare pentru echipe, în care lutul este unealta.",
  pills: ["3 ore sau jumătate de zi", "4–16 persoane", "adaptat echipei voastre"],
  cta: { label: "Cere o ofertă", to: { anchor: "#oferta" } },
  image: "placeholder-companii",
  alt: "Mâini care își dau din mână în mână un vas de lut (fotografie provizorie)",
  focus: "50% 40%",
};

export const COMP_FORMATE = {
  title: "Formate",
  intro:
    "Oferim o pauză reală de la stres și oboseală, în care colegii se descoperă ca oameni, nu doar ca roluri. Lutul ține mâinile ocupate, iar restul vine de la sine: liniște, râs, conversații sincere.",
  helpLabel: "Când e de folos",
  help: [
    "Stres și oboseală",
    "Echipe noi sau remote care nu se cunosc",
    "Dificultăți în comunicare",
    "Nevoia de o pauză reală",
  ],
  plans: [
    { when: "3 ore", name: "Atelier de modelaj în lut" },
    { when: "jumătate de zi", name: "Lut și teme de wellbeing" },
    { when: "lunar", name: "Program de wellbeing" },
    { when: "la cerere", name: "Teambuilding" },
  ],
  price: "Preț la cerere",
  ask: "Cere o ofertă",
  themesLabel: "Teme posibile",
  themes: ["Gestionarea stresului", "Comunicare și încredere", "Echipa ca întreg", "Ce mă motivează"],
};

export const COMP_HOW: HowCopy = {
  how: "Venim cu toate materialele, la sediul firmei sau într-o locație parteneră AVA.",
  details: [
    {
      term: "Grup",
      text: "De la 4 la 16 persoane. Pentru echipe mai mari, împărțim grupul sau facem mai multe sesiuni.",
    },
    { term: "Unde", text: "La voi la birou, în locații partenere AVA sau într-un spațiu ales de voi." },
    { term: "Preț", text: "La cerere, cu ofertă personalizată." },
    { term: "Factură", text: "Emitem factură pe firmă." },
  ],
  card: {
    title: "Cine facilitează",
    text: "Alessia Văideanu, consilier acreditat în dezvoltare personală și artist ceramist.",
    action: { label: "Povestea mea", kind: "more", to: { page: "despreNoi" } },
    portrait: { alt: "Alessia Văideanu" },
  },
};

/** Logos of client companies (with their consent) and an HR testimonial, once Alessia has them; empty = hidden (Vali, 29 nov 2026). */
export const COMP_PROOF: readonly string[] = [];

export const COMP_OFERTA = {
  title: "Cere o ofertă",
  intro:
    "Fiecare atelier e gândit pentru echipa voastră, așa că îți trimitem o ofertă personalizată după ce aflăm de ce are nevoie echipa ta și formatul ales.",
  note: "Îți răspundem în maxim 24 de ore.",
  stepBefore: "Pasul ",
  stepAfter: " din 3",
  next: "Mai departe",
  back: "Înapoi",
  submit: "Trimite cererea",
  steps: ["Ce vă doriți?", "Despre echipă", "Cum vă contactăm"],
  goalsLegend: "Ce vă doriți să obțină echipa?",
  goals: [
    "Gestionarea stresului",
    "Comunicare și încredere",
    "Să se cunoască mai bine",
    "O pauză reală",
    "Să afle ce îi motivează",
  ],
  otherGoal: "Altceva",
  otherLabel: "Spune-ne ce",
  people: "Număr de persoane",
  date: "Dată orientativă",
  place: "Locație",
  placePlaceholder: "la birou, în București…",
  name: "Nume",
  company: "Firmă",
  email: "Email",
  phone: "Telefon",
  optional: "(opțional)",
  consentBefore: "Sunt de acord ca datele mele să fie folosite pentru a primi oferta, conform ",
  consentLink: "Politicii de confidențialitate",
  consentAfter: ".",
  // propus de Claude, aprobat de Vali (27 nov 2026): the canvas has no error or thank-you states.
  sending: "Se trimite…",
  errors: {
    people: "Scrie câte persoane sunt în echipă.",
    name: "Scrie-ne numele tău.",
    company: "Scrie numele firmei.",
    email: "Scrie o adresă de email validă, de exemplu nume@firma.ro.",
    consent: "Bifează acordul, ca să-ți putem trimite oferta.",
    network: "Nu am reușit să trimitem cererea. Ce ai scris a rămas aici: încearcă din nou peste câteva minute.",
    unavailable: "Formularul nu e încă activ. Scrie-ne la ava.events.26@gmail.com și îți trimitem oferta.",
  },
  done: {
    title: "Mulțumim!",
    text: "Am primit cererea. Îți răspundem în maxim 24 de ore cu o ofertă pentru echipa ta.",
  },
  noScript: "Formularul are nevoie de JavaScript. Ne poți scrie direct la ava.events.26@gmail.com.",
  emailSubject: "Cerere de ofertă pentru companii",
};

export const COMP_FAQ: readonly FaqItem[] = [
  {
    q: "Pentru câți oameni puteți face un atelier?",
    a: ["Între 4 și 16 persoane. Pentru echipe mai mari, împărțim grupul sau facem mai multe sesiuni."],
  },
  {
    q: "Veniți la noi la birou?",
    a: ["Da, venim cu toate materialele. Putem lucra și în locații partenere AVA sau într-un spațiu ales de voi."],
  },
  {
    q: "Colegii trebuie să vorbească despre lucruri personale?",
    a: [
      "Nu. Fiecare împărtășește doar cât se simte confortabil. Atelierele sunt gândite să fie sigure pentru toată lumea.",
    ],
  },
  { q: "Emiteți factură?", a: ["Da, emitem factură pe firmă."] },
  {
    q: "Cât costă?",
    a: [
      "Fiecare atelier e gândit pentru echipa voastră, așa că îți trimitem o ofertă personalizată după ce aflăm de ce are nevoie echipa ta și formatul ales.",
    ],
  },
];
