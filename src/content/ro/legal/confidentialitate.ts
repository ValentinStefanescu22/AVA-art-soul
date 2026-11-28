import { CONTACT, LEGAL } from "@/content/ro/layout";
import { p, type LegalDoc } from "./types";

// Politica de confidențialitate. Source: docs/texte-legale.md (draft, to be checked by the accountant / a lawyer) and the canvas LegalConfidentialitate.
export const CONFIDENTIALITATE: LegalDoc = {
  page: "confidentialitate",
  h1: "Politica de confidențialitate",
  updated: "27 noiembrie 2026",
  sections: [
    {
      id: "cine-raspunde-de-datele-tale",
      h2: "Cine răspunde de datele tale",
      blocks: [
        p(
          `Operatorul datelor este ${LEGAL.company}, CUI ${LEGAL.cui}, cu sediul în ${LEGAL.office}. Pentru orice întrebare despre datele tale, scrie-ne la ${CONTACT.email}.`,
        ),
      ],
    },
    {
      id: "ce-date-colectam-de-ce-si-pe-ce-temei",
      h2: "Ce date colectăm, de ce și pe ce temei",
      blocks: [
        {
          table: {
            head: ["Când", "Ce date", "De ce", "Temeiul (GDPR)"],
            rows: [
              [
                ["Te înscrii la un atelier și plătești"],
                ["nume întreg, email, telefon, vârstă, adresă de facturare, date despre firmă (dacă e cazul)"],
                ["ca să-ți rezervăm locul, să-ți trimitem detaliile și să emitem factura"],
                [
                  "executarea contractului (art. 6 alin. 1 lit. b) și obligația legală de facturare (art. 6 alin. 1 lit. c)",
                ],
              ],
              [
                ["Programezi o ședință de consiliere sau un atelier privat"],
                ["nume, email, telefon, data și ora aleasă"],
                ["ca să programăm și să ținem ședința"],
                ["executarea contractului (art. 6 alin. 1 lit. b)"],
              ],
              [
                ["Ne spui, în ședințe, lucruri despre sănătatea sau viața ta personală"],
                ["informațiile pe care alegi să le împărtășești"],
                ["ca să te putem sprijini"],
                ["consimțământul tău explicit (art. 9 alin. 2 lit. a) [DE VERIFICAT CU UN JURIST]"],
              ],
              [
                ["Ne scrii prin formularul de contact sau prin formularul pentru companii"],
                ["nume, email, telefon (opțional), firmă, mesajul tău"],
                ["ca să-ți răspundem și, la companii, să-ți trimitem o ofertă"],
                ["demersurile dinaintea unui contract (art. 6 alin. 1 lit. b)"],
              ],
              [
                ["Te abonezi la noutăți"],
                ["email"],
                ["ca să-ți trimitem vești despre atelierele noi și codul de reducere"],
                ["consimțământul tău (art. 6 alin. 1 lit. a)"],
              ],
              [
                ["Îți dai acordul pentru fotografii"],
                ["imaginea ta din fotografiile de la atelier"],
                ["ca să le publicăm pe site și pe Instagram"],
                ["consimțământul tău (art. 6 alin. 1 lit. a)"],
              ],
            ],
          },
        },
        p("Pentru copii, datele ni le dă părintele sau tutorele, care își dă și acordul pentru fotografii."),
        p("Nu luăm decizii automate despre tine și nu îți facem profiluri."),
      ],
    },
    {
      id: "cine-mai-vede-datele",
      h2: "Cine mai vede datele",
      blocks: [
        p(
          "Lucrăm cu câțiva furnizori care ne ajută să ținem site-ul și programările. Ei folosesc datele doar ca să ne ofere serviciul lor:",
        ),
        {
          ul: [
            [{ b: "Stripe" }, " (plăți online), Stripe Payments Europe, Limited, Irlanda;"],
            [{ b: "Cal.com" }, " (calendarul de programări), Cal.com, Inc., SUA;"],
            [{ b: "MailerLite" }, " (emailurile cu noutăți), MailerLite UAB, Lituania;"],
            [{ b: "Web3Forms" }, " (trimite pe email mesajele din formulare), Web3Creative, India;"],
            [{ b: "Google" }, ` (căsuța de email ${CONTACT.email}), Google Ireland Limited;`],
            [
              { b: "Cloudflare" },
              " (găzduirea site-ului, a înscrierilor și a unei copii a mesajelor din formulare, plus statisticile de vizitare fără cookies), Cloudflare, Inc., SUA;",
            ],
            [
              { b: "Oblio" },
              " (programul de facturare), România, și contabila noastră, pentru facturi și evidența contabilă.",
            ],
          ],
        },
        p(
          "Când datele ajung în afara Spațiului Economic European (de exemplu în SUA), transferul se face cu garanțiile prevăzute de GDPR, cum sunt clauzele contractuale standard ale Comisiei Europene sau cadrul UE–SUA privind protecția datelor. [DE VERIFICAT PENTRU FIECARE FURNIZOR]",
        ),
        p("Nu vindem și nu închiriem datele tale nimănui."),
      ],
    },
    {
      id: "cat-timp-le-pastram",
      h2: "Cât timp le păstrăm",
      blocks: [
        {
          ul: [
            ["datele de pe facturi: [PERIOADA PREVĂZUTĂ DE LEGEA CONTABILITĂȚII, DE CONFIRMAT CU CONTABILA];"],
            ["datele de înscriere și programare: [PERIOADA] după atelier sau ședință;"],
            ["notițele din ședințele de consiliere: [PERIOADA], apoi le ștergem;"],
            ["mesajele din formularul de contact: [PERIOADA];"],
            ["emailul pentru noutăți: până te dezabonezi;"],
            ["fotografiile: până îți retragi acordul."],
          ],
        },
      ],
    },
    {
      id: "drepturile-tale",
      h2: "Drepturile tale",
      blocks: [
        p(
          "Ai dreptul să ceri să vezi ce date avem despre tine, să le corectezi, să le ștergem, să limităm folosirea lor, să le primești într-un format pe care îl poți duce în altă parte și să te opui folosirii lor. Acolo unde folosim datele pe baza acordului tău, îl poți retrage oricând, fără să afecteze ce s-a făcut până atunci.",
        ),
        p(`Ne scrii la ${CONTACT.email} și îți răspundem în cel mult o lună (de obicei mult mai repede).`),
        p(
          "Dacă crezi că datele tale nu sunt folosite corect, poți depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP), ",
          { href: "https://www.dataprotection.ro", text: "dataprotection.ro" },
          ".",
        ),
      ],
    },
    {
      id: "cum-le-protejam",
      h2: "Cum le protejăm",
      blocks: [
        p(
          "Plățile se fac doar pe pagina securizată Stripe, așa că datele cardului nu ajung la noi. Site-ul folosește conexiune criptată (HTTPS), iar la datele tale au acces doar Alessia și, pentru facturi, contabila.",
        ),
      ],
    },
    {
      id: "modificari",
      h2: "Modificări",
      blocks: [
        p(
          "Dacă schimbăm felul în care folosim datele, actualizăm această pagină și data de sus. Pentru schimbări importante, îi anunțăm pe email pe cei abonați.",
        ),
      ],
    },
  ],
};
