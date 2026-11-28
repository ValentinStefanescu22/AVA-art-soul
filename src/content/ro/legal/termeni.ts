import { CONTACT, LEGAL } from "@/content/ro/layout";
import { p, type LegalDoc } from "./types";

// Termeni și condiții. Source: docs/texte-legale.md (draft, to be checked by the accountant / a lawyer) and the canvas LegalTermeni.
export const TERMENI: LegalDoc = {
  page: "termeni",
  h1: "Termeni și condiții",
  updated: "27 noiembrie 2026",
  sections: [
    {
      id: "cine-suntem",
      h2: "Cine suntem",
      blocks: [
        p(
          `Site-ul [DOMENIU] este administrat de ${LEGAL.company}, CUI ${LEGAL.cui}, Reg. Com. ${LEGAL.regCom}, cu sediul în ${LEGAL.office}, email ${CONTACT.email}, telefon ${CONTACT.phone.display} („AVA Art & Soul”, „noi”).`,
        ),
        p(
          "Activitățile au loc în București, la locațiile anunțate la fiecare eveniment, sau la sediul clientului, pentru companii și școli.",
        ),
      ],
    },
    {
      id: "ce-oferim",
      h2: "Ce oferim",
      blocks: [
        {
          ul: [
            ["ateliere de grup cu lut (modelaj, pictură pe ceramică);"],
            [
              "ateliere private „Dezvoltare prin artă” (autocunoaștere prin lut și joacă), pentru 1–3 persoane, adulți și copii;",
            ],
            ["ședințe de consiliere în dezvoltare personală, online sau față în față;"],
            ["ateliere și programe pentru companii;"],
            ["ateliere pentru școli și afterschool;"],
            ["retreaturi (în pregătire)."],
          ],
        },
        p(
          "Descrierea, durata, prețul și locul fiecărui serviciu sunt cele afișate pe pagina lui în momentul înscrierii.",
        ),
      ],
    },
    {
      id: "preturi-si-plata",
      h2: "Prețuri și plată",
      blocks: [
        p("Prețurile sunt în lei. [PREȚURILE INCLUD TVA / PFA NEPLĂTITOR DE TVA]"),
        p(
          "Înscrierea, plata, confirmarea locului și anularea urmează regulile din pagina ",
          { page: "inscriere", text: "Înscriere, plată și anulare" },
          ", care face parte din acești termeni. Plățile online se procesează prin Stripe; noi nu vedem și nu păstrăm datele cardului tău. Factura se emite pe numele persoanei sau al firmei indicate la plată.",
        ),
      ],
    },
    {
      id: "vouchere-cadou",
      h2: "Vouchere-cadou",
      blocks: [
        p(
          "Un atelier se poate oferi cadou printr-un voucher. Voucherul este valabil [PERIOADA DE VALABILITATE] de la emitere, pentru serviciul înscris pe el, și nu se poate schimba în bani.",
        ),
      ],
    },
    {
      id: "la-atelier",
      h2: "La atelier",
      blocks: [
        {
          ul: [
            [
              "Nu ai nevoie de experiență. Te rugăm să vii la ora anunțată și cu haine comode, pe care nu te deranjează să le murdărești cu lut.",
            ],
            [
              "Lucrăm cu lut, glazuri și culori pentru ceramică, potrivite pentru ateliere. Dacă ai o alergie sau o sensibilitate de care trebuie să știm, spune-ne înainte de atelier.",
            ],
            [
              "Gustările și băuturile, acolo unde sunt incluse, sunt făcute în casă. Spune-ne dinainte dacă ai alergii alimentare.",
            ],
            [
              "Ne dorim ca fiecare atelier să fie un loc sigur și respectuos. Putem cere să părăsească atelierul oricui pune în pericol sau deranjează grav ceilalți participanți, fără returnarea sumei achitate.",
            ],
          ],
        },
      ],
    },
    {
      id: "piesele-tale",
      h2: "Piesele tale",
      blocks: [
        p(
          "Piesele trec prin uscare și ardere, așa că le poți ridica după aproximativ 4–6 săptămâni, din locul în care s-a ținut atelierul. Lutul se poate crăpa la uscare sau la ardere; facem tot ce putem ca piesa ta să iasă bine, dar nu putem garanta rezultatul. Piesele neridicate în [TERMEN DE RIDICARE] de la data la care te anunțăm că sunt gata pot fi reciclate.",
        ),
      ],
    },
    {
      id: "copii",
      h2: "Copii",
      blocks: [
        p(
          "Atelierele pentru copii sunt pentru copiii de la 5 ani (ateliere private) și de la 6 ani (școli și afterschool). Părintele sau tutorele face înscrierea și răspunde de datele oferite. La atelierele pentru școli, copiii rămân în grija cadrelor didactice sau a însoțitorilor.",
        ),
        p(
          "Atelierele noastre nu înlocuiesc terapia logopedică, ocupațională sau kinetoterapia, dar le pot completa frumos.",
        ),
      ],
    },
    {
      id: "consilierea-in-dezvoltare-personala",
      h2: "Consilierea în dezvoltare personală",
      blocks: [
        p(
          "Consilierea în dezvoltare personală nu înlocuiește psihoterapia sau tratamentul medical. Consilierea în dezvoltare personală se adresează persoanelor fără tulburări psihice.",
        ),
        p(
          "Tot ce discutăm în ședințe rămâne confidențial, cu excepția situațiilor în care legea ne obligă să comunicăm anumite informații (de exemplu, un pericol grav pentru viața ta sau a altcuiva). Dacă simțim pe parcurs că ai nevoie de alt fel de sprijin, îți spunem sincer și te ajutăm să găsești un specialist potrivit.",
        ),
      ],
    },
    {
      id: "fotografii",
      h2: "Fotografii",
      blocks: [
        p(
          "La ateliere facem uneori fotografii, pe care le putem folosi pe site și pe Instagram. Te fotografiem și te publicăm doar dacă ți-ai dat acordul, separat, la înscriere. Îți poți retrage acordul oricând, scriindu-ne, iar noi scoatem fotografiile în care apari din materialele noastre viitoare.",
        ),
      ],
    },
    {
      id: "continutul-site-ului",
      h2: "Conținutul site-ului",
      blocks: [
        p(
          "Textele, fotografiile, logo-ul și designul site-ului aparțin AVA Art & Soul sau sunt folosite cu acordul autorilor. Nu le poți copia sau folosi în scop comercial fără acordul nostru scris.",
        ),
      ],
    },
    {
      id: "raspundere",
      h2: "Răspundere",
      blocks: [
        p(
          "Facem tot ce ne stă în putere ca informațiile de pe site să fie corecte și la zi, dar se pot strecura greșeli; în acest caz, contează informațiile confirmate în emailul de înscriere. Nu răspundem pentru întârzieri sau anulări cauzate de situații pe care nu le putem controla (forță majoră). Nimic din acești termeni nu îți limitează drepturile pe care le ai prin lege, ca și consumator.",
        ),
      ],
    },
    {
      id: "modificari",
      h2: "Modificări",
      blocks: [
        p(
          "Putem actualiza acești termeni. Versiunea nouă se aplică înscrierilor făcute după data publicării ei; data ultimei actualizări e scrisă sus.",
        ),
      ],
    },
    {
      id: "reclamatii-si-litigii",
      h2: "Reclamații și litigii",
      blocks: [
        p(
          `Dacă ceva nu a fost în regulă, scrie-ne la ${CONTACT.email} și îți răspundem în maxim 24 de ore; încercăm întotdeauna să găsim împreună o soluție.`,
        ),
        p(
          "Te poți adresa și Autorității Naționale pentru Protecția Consumatorilor (ANPC). Pentru soluționarea alternativă a litigiilor (SAL), găsești informații pe ",
          { href: LEGAL.anpc.href, text: "anpc.ro/ce-este-sal" },
          ".",
        ),
        p(
          "Acestor termeni li se aplică legea română. Dacă nu ajungem la o înțelegere, litigiile se soluționează de instanțele competente din România.",
        ),
      ],
    },
  ],
};
