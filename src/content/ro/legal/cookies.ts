import { CONTACT } from "@/content/ro/layout";
import { p, type LegalDoc } from "./types";

// Cookies. Source: docs/texte-legale.md (draft, to be checked by the accountant / a lawyer) and the canvas LegalCookies.
export const COOKIES: LegalDoc = {
  page: "cookies",
  h1: "Cookies",
  updated: "27 noiembrie 2026",
  sections: [
    {
      id: "ce-sunt-cookie-urile",
      h2: "Ce sunt cookie-urile",
      blocks: [
        p(
          "Cookie-urile sunt fișiere mici pe care un site le salvează în browserul tău, ca să-și amintească ceva despre tine sau ca să te urmărească de la o pagină la alta.",
        ),
      ],
    },
    {
      id: "ce-folosim-noi",
      h2: "Ce folosim noi",
      blocks: [
        p(
          { b: "Nu folosim cookies de urmărire, de publicitate sau de rețele sociale" },
          " (de exemplu Google Analytics sau pixelul Meta).",
        ),
        p(
          "Pentru statistici folosim Cloudflare Web Analytics, care numără vizitele fără cookies și fără să te identifice. Vedem doar cifre generale, cum ar fi câte persoane au deschis o pagină.",
        ),
        p(
          "Site-ul poate păstra în browserul tău câteva informații strict necesare pentru funcționarea lui, cum ar fi faptul că ai închis deja fereastra de abonare, ca să nu ți-o mai arate. Aceste informații nu pleacă din browserul tău și nu te urmăresc.",
        ),
        p("Fonturile site-ului sunt găzduite chiar pe site, nu sunt încărcate de la Google."),
      ],
    },
    {
      id: "serviciile-altora",
      h2: "Serviciile altora",
      blocks: [
        p(
          "Când plătești, ajungi pe pagina securizată Stripe, iar când programezi o ședință, folosești calendarul Cal.com, afișat în pagina noastră. Aceste servicii pot folosi propriile cookies, necesare ca plata sau programarea să funcționeze în siguranță, conform politicilor lor: ",
          { href: "https://stripe.com/cookie-settings", text: "stripe.com/cookie-settings" },
          " și ",
          { href: "https://cal.com/privacy", text: "cal.com/privacy" },
          ". Linkul spre Instagram te duce pe site-ul Instagram, care are propriile reguli.",
        ),
      ],
    },
    {
      id: "cum-controlezi-cookie-urile",
      h2: "Cum controlezi cookie-urile",
      blocks: [
        p(
          "Din setările browserului poți vedea, bloca sau șterge cookie-urile. Site-ul nostru funcționează normal și dacă le blochezi.",
        ),
      ],
    },
    {
      id: "daca-se-schimba-ceva",
      h2: "Dacă se schimbă ceva",
      blocks: [
        p(
          "Dacă vom adăuga vreodată cookies care nu sunt strict necesare, îți vom cere întâi acordul și vom actualiza această pagină.",
        ),
        p(`Întrebări? Scrie-ne la ${CONTACT.email}.`),
      ],
    },
  ],
};
