import type { FaqItem } from "@/content/ro/faq";
import { COMP_FAQ } from "@/content/ro/servicii/pentru-companii";
import { CONS_FAQ } from "@/content/ro/servicii/consiliere";
import { GRUP_FAQ } from "@/content/ro/servicii/ateliere-de-grup";
import { PRIV_FAQ } from "@/content/ro/servicii/atelier-privat";
import { SCOLI_FAQ } from "@/content/ro/servicii/scoli-si-copii";

// Pagina „Întrebări frecvente” (canvas Faq2Lista): categoriile din listă și întrebările lor. Grupurile de servicii
// refolosesc listele de pe paginile lor; „Generale” e din docs/continut-site.md (FAQ) și din canvas.
export const FAQ_PAGE = {
  title: "Întrebări frecvente",
  lede: "Tot ce ne întrebați des, într-un singur loc.",
  categories: "Categorii",
  ask: { ask: "Ai altă întrebare?", reply: "Îți răspundem în maxim 24 de ore.", write: "Scrie-ne" },
} as const;

export const FAQ_GENERALE: readonly FaqItem[] = [
  { q: "Trebuie să știu să lucrez cu lutul?", a: ["Nu."] },
  {
    q: "Ce să port? Mă murdăresc?",
    a: [
      "Puțin, poate, și face parte din farmec. Stai liniștit(ă), lutul se ia ușor de pe haine și de pe piele cu apă caldă.",
    ],
  },
  {
    q: "Când și de unde îmi iau piesa?",
    a: [
      "Piesele trec prin uscare și ardere, așa că le poți ridica după 4–6 săptămâni, din locul în care s-a ținut atelierul.",
    ],
  },
  {
    q: "Pot oferi un atelier cadou? Aveți vouchere?",
    a: ["Da, scrie-mi și pregătim împreună un cadou potrivit, pentru un atelier de grup sau unul privat."],
  },
  {
    q: "Care e diferența dintre consiliere și terapie?",
    a: [
      "Consilierea în dezvoltare personală e pentru momentele în care vrei să te cunoști mai bine, să iei o decizie sau să-ți găsești direcția. Psihoterapia se adresează suferinței emoționale intense sau de durată, iar ea poate fi oferită doar de un psihoterapeut autorizat. Dacă simt că ai nevoie de altfel de sprijin, îți spun sincer și te ajut să găsești specialistul potrivit.",
    ],
  },
  {
    q: "Cum mă înscriu și cum plătesc?",
    a: [
      // propus de Claude, aprobat de Vali (27 nov 2026): documentul spunea doar „transfer bancar”; din 15 nov 2026 plata e și online (CLAUDE.md).
      "Apeși pe „Mă înscriu” la atelierul care îți place și completezi formularul. Plata se face online, cu cardul, sau prin transfer bancar, iar locul tău e confirmat după plata integrală.",
    ],
  },
  {
    q: "Ce se întâmplă dacă nu mai pot ajunge?",
    a: [
      // Vali, 27 nov 2026: 48 de ore la ateliere, 24 de ore la consiliere (formularea: propus de Claude, aprobat de Vali (27 nov 2026))
      "La ateliere, dacă mă anunți cu cel puțin 48 de ore înainte, îți păstrez locul la următorul atelier sau reprogramăm atelierul „Dezvoltare prin artă”. La consiliere, reprogramăm ședința dacă mă anunți cu cel puțin 24 de ore înainte. Dacă anunți mai târziu, suma achitată nu se returnează.",
    ],
  },
  {
    q: "Faceți ateliere private pentru grupuri de prieteni sau aniversări?",
    a: ["Da, cu drag. Scrie-mi câți sunteți și ce ocazie sărbătoriți, iar eu îți propun un atelier pe măsură."],
  },
];

/** The categories, in the order of the list; `id` is the anchor. */
export const FAQ_CATEGORIES: readonly { id: string; label: string; items: readonly FaqItem[] }[] = [
  { id: "fq-generale", label: "Generale", items: FAQ_GENERALE },
  { id: "fq-grup", label: "Ateliere de grup", items: GRUP_FAQ },
  { id: "fq-companii", label: "Pentru companii", items: COMP_FAQ },
  { id: "fq-consiliere", label: "Consiliere 1:1", items: CONS_FAQ },
  { id: "fq-privat", label: "Dezvoltare prin artă", items: PRIV_FAQ },
  { id: "fq-scoli", label: "Școli și copii", items: SCOLI_FAQ },
];
