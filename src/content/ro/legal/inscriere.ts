import { CONTACT, LEGAL } from "@/content/ro/layout";
import { BR, p, type LegalDoc } from "./types";

// Înscriere, plată și anulare. Source: docs/texte-legale.md (draft, to be checked by the accountant / a lawyer) and the
// canvas LegalInscriere. Template „Legal… 4”: no „Pe scurt” box.
export const INSCRIERE: LegalDoc = {
  page: "inscriere",
  h1: "Înscriere, plată și anulare",
  updated: "29 noiembrie 2026",
  sections: [
    {
      id: "cum-te-inscrii",
      h2: "Cum te înscrii",
      blocks: [
        p(
          "La atelierele de grup te înscrii din pagina atelierului, cu butonul „Mă înscriu”, și plătești online, cu cardul. Plata se face printr-o pagină securizată Stripe; datele cardului nu trec prin site-ul nostru.",
        ),
        // propus de Claude, aprobat de Vali (27 nov 2026): transferul bancar la atelierele de grup (CLAUDE.md, „Înscrieri și plăți”) și regula de
        // 48 de ore (propusă, încă neaprobată de Alessia / Vali; dacă nu se aprobă, se șterge propoziția a doua).
        p(
          "Poți plăti și prin transfer bancar. Locul ți se rezervă 48 de ore, iar dacă plata nu ajunge în acest timp, locul se eliberează.",
        ),
        // propus de Claude, aprobat de Vali (27 nov 2026): plata la consiliere și atelierele private (Vali, 27 nov 2026: doar card, înainte de programare).
        p(
          "Ședințele de consiliere și atelierele private le programezi din calendarul de pe pagina lor. Plata se face online, cu cardul (Stripe), chiar în calendar, iar programarea se face după plată.",
        ),
        p("Pentru companii și școli trimitem o ofertă personalizată, iar plata se face pe baza facturii."),
      ],
    },
    {
      id: "cand-e-locul-tau-confirmat",
      h2: "Când e locul tău confirmat",
      blocks: [
        p(
          "Locul tău e confirmat doar după plata integrală, în avans. Imediat după plată primești un email cu toate detaliile, inclusiv adresa exactă a atelierului.",
        ),
      ],
    },
    {
      id: "daca-nu-mai-poti-ajunge",
      h2: "Dacă nu mai poți ajunge",
      blocks: [
        p("Fiind o afacere la început de drum, fiecare loc ocupat contează. De aceea suma achitată nu se returnează."),
        p(
          "Dacă ne anunți cu cel puțin 48 de ore înainte, îți păstrăm un loc la următorul atelier, iar atelierul „Dezvoltare prin artă” îl reprogramăm. La consiliere, reprogramăm ședința dacă ne anunți cu cel puțin 24 de ore înainte.",
        ),
        p("Dacă anunți mai târziu sau nu ajungi, atelierul sau ședința se consideră efectuate."),
      ],
    },
    {
      id: "daca-anulam-noi",
      h2: "Dacă anulăm noi",
      blocks: [
        p(
          "Dacă un atelier nu mai poate avea loc din motive care țin de noi, te anunțăm cât mai repede și poți alege între un loc la un alt atelier și returnarea integrală a sumei plătite.",
        ),
      ],
    },
    {
      id: "retreaturi",
      h2: "Retreaturi",
      blocks: [
        p(
          "Retreaturile au reguli separate (avans, termene de plată, anulare), pe care le publicăm odată cu fiecare retreat.",
        ),
      ],
    },
    {
      id: "dreptul-de-retragere",
      h2: "Dreptul de retragere",
      blocks: [
        p(
          "Atelierele de grup au loc la o dată fixă, așa că sunt servicii de agrement cu dată de executare specifică. Pentru ele nu se aplică dreptul de retragere de 14 zile (OUG 34/2014, art. 16 lit. l).",
        ),
        p(
          "La ședințele de consiliere și la atelierele „Dezvoltare prin artă”, dacă te programezi la o dată din următoarele 14 zile, ne ceri să începem înainte de încheierea termenului de retragere. După ce ședința sau atelierul a avut loc, nu te mai poți retrage pentru ea (OUG 34/2014, art. 16 lit. a). Până atunci, se aplică regulile de anulare de mai sus.",
        ),
      ],
    },
    {
      id: "date-de-contact",
      h2: "Date de contact",
      blocks: [
        p(
          LEGAL.company,
          BR,
          `CUI ${LEGAL.cui} · Reg. Com. ${LEGAL.regCom}`,
          BR,
          `Sediu: ${LEGAL.office}`,
          BR,
          `Email: ${CONTACT.email} · Telefon: ${CONTACT.phone.display}`,
        ),
      ],
    },
  ],
};
