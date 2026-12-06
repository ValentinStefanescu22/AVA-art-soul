import { fromLei } from "@/content/ateliere";
import type { HowCopy } from "@/components/servicii/HowItWorks";
import type { ServiceHeroCopy } from "@/components/servicii/ServiceHero";
import type { FaqItem } from "@/content/ro/faq";

// Ateliere de grup. Text copied from the canvas: GrupHero2Aman, GrupCraciun2Beculete, GrupSolicita, GrupDetalii,
// GrupFaq (.aidesigner/canvas/project/). The workshops themselves (dates, prices, places) are in src/content/ateliere.ts.

export const GRUP_HERO: ServiceHeroCopy = {
  label: "Ateliere de grup",
  title: "Ateliere de grup",
  lede: "În fiecare lună ne strângem în jurul lutului, cu o temă nouă de fiecare dată. Lucrăm cu mâinile, vorbim, ne ascultăm. Nu ai nevoie de experiență, doar de curiozitate.",
  pills: ["în fiecare lună", "3 ore", "gustare și băutură incluse", `de la ${fromLei()} lei`],
  cta: { label: "Vezi următoarele ateliere", to: { anchor: "#ateliere" } },
  // from Pauza de suflet #2 (Vali chose the new background, 25 nov 2026)
  image: "galerie-pauza-2-img-0091",
  alt: "Două participante întind lutul cu sucitorul, la masa decorată cu crenguțe roșii",
  focus: "55% 45%",
};

export const GRUP_TICKETS = {
  title: "Atelierele care urmează",
  time: (hhmm: string) => `ora ${hhmm}`,
  timeTodo: "[ORA]",
  zoneTodo: "[LOCAȚIA]",
  lei: (n: number) => `${n} lei`,
  signUp: "Mă înscriu",
  /** The two choices under „Mă înscriu” (Vali, 25 nov 2026); the second is GRUP_TRANSFER.open. */
  payCard: "Plata cu card",
  soldOut: "Sold out",
  nextOne: "Vezi următorul atelier",
  /** propus de Claude, aprobat de Vali (27 nov 2026): shown when no date is set yet. */
  none: "Data următorului atelier o anunț în curând.",
  /** Under the tickets when every one is full; opens the newsletter pop-up (Vali, 6 dec 2026). */
  notify: "Află primul când apare un nou atelier",
};

/** E8: live seats and paying by bank transfer (propus de Claude, aprobat de Vali (27 nov 2026)). */
export const GRUP_TRANSFER = {
  // plain strings, not functions: these texts travel to a client component ({n} = seats left)
  // The seats left, live on every ticket (Vali, 25 nov 2026; propus de Claude, aprobat de Vali (27 nov 2026)).
  seats: {
    one: "Ultimul loc liber",
    many: "Mai sunt {n} locuri libere",
    manyDe: "Mai sunt {n} de locuri libere",
    none: "Toate locurile sunt ocupate",
  },
  open: "Plata prin transfer bancar",
  title: "Rezervă un loc, plătești prin transfer",
  lead: "Îți țin locul 48 de ore. După ce primesc plata, îți trimit confirmarea și adresa exactă pe email.",
  name: "Nume și prenume",
  email: "Email",
  phone: "Telefon",
  address: "Adresa de facturare", // propus de Claude, aprobat de Vali (27 nov 2026)
  terms: ["Am citit ", "regulile de înscriere, plată și anulare", " și sunt de acord cu ele."],
  photo: "Sunt de acord să apar în fotografiile de la atelier (opțional).",
  submit: "Rezervă locul",
  sending: "Se rezervă…",
  close: "Închide",
  errors: {
    name: "Scrie-mi numele tău.",
    email: "Scrie o adresă de email validă, de exemplu nume@exemplu.ro.",
    phone: "Lasă-mi un număr de telefon, în caz că trebuie să te anunț ceva.",
    address: "Scrie adresa pentru factură: stradă, număr, oraș.",
    terms: "Bifează acordul, ca să-ți pot ține locul.",
    full: "Între timp s-au ocupat toate locurile. Te aștept la următorul atelier!",
    busy: "Prea multe încercări într-un minut. Mai încearcă puțin mai târziu.",
    network: "Rezervarea nu a mers. Ce ai scris a rămas aici: încearcă din nou peste câteva minute.",
  },
  done: {
    title: "Locul tău e rezervat",
    text: "Fă transferul în următoarele 48 de ore, cu datele de mai jos. Dacă plata nu ajunge până atunci, locul se eliberează.",
    amount: "Suma",
    to: "Beneficiar",
    iban: "IBAN",
    bank: "Banca",
    reference: "Detalii plată",
    until: "Până la",
    copy: "Copiază",
    copied: "Copiat",
    note: "Scrie neapărat codul la detaliile plății, ca să știu că e transferul tău.",
  },
  // The email Alessia receives (Web3Forms): always in Romanian, she reads it.
  emailSubject: "Rezervare prin transfer: ",
};

export const GRUP_SOLICITA = {
  title: "Ai deja un grup?",
  text: "Dacă vreți să veniți împreună, cu prietenii, cu familia sau pentru o zi specială, pregătesc un atelier doar pentru voi, la o dată care vă convine și cu o temă aleasă împreună. Scrie-mi câți sunteți și ce v-ar plăcea, iar eu revin cu o propunere.",
  cta: "Solicită un atelier",
  note: "Îți răspundem în maxim 24 de ore.",
  alt: "Participanți aplecați peste bucățile de lut, la masa atelierului",
};

export const GRUP_HOW: HowCopy = {
  how: "Atelier lunar, 3 ore, cu o temă diferită de fiecare dată, uneori în colaborare cu alți artiști sau antreprenori.",
  details: [
    {
      term: "Ce include",
      text: "Materiale, ghidare, o băutură și o gustare, și posibilitatea de ardere a piesei, la alegerea fiecăruia.",
    },
    { term: "Grup", text: "Maxim 8 persoane, ca să rămână intim." },
    { term: "Preț", text: `De la ${fromLei()} lei / persoană, în funcție de temă.` },
    { term: "Unde", text: "Cotroceni, București. Adresa exactă o primești la înscriere." },
  ],
  card: {
    title: "Ești artist sau antreprenor și vrei să facem un atelier împreună?",
    text: "Pentru că AVA Art & Soul este o comunitate în continuă creștere, ne-ar face plăcere să te avem alături, printre colaboratorii noștri.",
    action: { label: "Scrie-ne", kind: "cream", to: { page: "contact" } },
  },
};

export const GRUP_FAQ: readonly FaqItem[] = [
  { q: "Am nevoie de experiență?", a: ["Nu. Vino doar cu curiozitate, de restul ne ocupăm noi."] },
  {
    q: "Ce să port?",
    a: [
      "Alege haine comode, pe care nu te deranjează să le murdărești cu lut. Totuși, stai fără grijă, lutul se ia foarte ușor de pe haine sau piele cu puțină apă caldă.",
    ],
  },
  {
    q: "Când îmi iau piesa?",
    a: ["Piesele trec prin uscare și ardere, așa că le poți ridica după 4-6 săptămâni, de la locul atelierului."],
  },
  {
    q: "Ce se întâmplă dacă nu mai pot ajunge?",
    a: [
      "Fiind o afacere la început de drum, fiecare loc ocupat are un impact asupra noastră. Astfel, suma achitată nu se returnează, dar dacă nu mai poți ajunge și ne anunți cu cel puțin 48 de ore înainte, îți păstrăm un loc la următorul atelier.",
    ],
  },
  { q: "Pot oferi un atelier cadou?", a: ["Da, scrie-ne și pregătim unul."] },
];
