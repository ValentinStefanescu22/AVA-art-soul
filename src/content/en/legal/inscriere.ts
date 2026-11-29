// English translation of src/content/ro/legal/inscriere.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.
import { CONTACT, LEGAL } from "@/content/ro/layout";
import { BR, p, type LegalDoc } from "./types";

export const INSCRIERE: LegalDoc = {
  page: "inscriere",
  h1: "Registration, payment and cancellation",
  updated: "29 November 2026",
  sections: [
    {
      id: "cum-te-inscrii",
      h2: "How to register",
      blocks: [
        p(
          "You register for group workshops from the workshop page, with the “Sign me up” button, and pay online by card. Payment is made through a secure Stripe page; your card details never pass through our site.",
        ),
        // propus de Claude, aprobat de Vali (27 nov 2026): transferul bancar la atelierele de grup (CLAUDE.md, „Înscrieri și plăți”) și regula de
        // 48 de ore (propusă, încă neaprobată de Alessia / Vali; dacă nu se aprobă, se șterge propoziția a doua).
        p(
          "You can also pay by bank transfer. Your place is reserved for 48 hours, and if the payment doesn’t arrive in that time, the place is released.",
        ),
        // propus de Claude, aprobat de Vali (27 nov 2026): metoda de plată la consiliere și atelierele private (CLAUDE.md, „Înscrieri și plăți”).
        p(
          "You book counselling sessions and private workshops from the calendar on their page. Payment is made online by card (Stripe), in the calendar itself, and the booking is made once you’ve paid.",
        ),
        p("For companies and schools we send a personalised offer, and payment is made against the invoice."),
      ],
    },
    {
      id: "cand-e-locul-tau-confirmat",
      h2: "When your place is confirmed",
      blocks: [
        p(
          "Your place is confirmed only after full payment, made in advance. Right after you pay, you receive an email with all the details, including the exact address of the workshop.",
        ),
      ],
    },
    {
      id: "daca-nu-mai-poti-ajunge",
      h2: "If you can no longer come",
      blocks: [
        p("As a business just starting out, every booked place matters. That is why the amount paid is not refunded."),
        p(
          "If you let us know at least 48 hours in advance, we’ll keep a place for you at the next workshop, and we reschedule a “Growth through art” workshop. For counselling, we reschedule the session if you let us know at least 24 hours in advance.",
        ),
        p("If you let us know later or you don’t come, the workshop or session is considered held."),
      ],
    },
    {
      id: "daca-anulam-noi",
      h2: "If we cancel",
      blocks: [
        p(
          "If a workshop can no longer take place for reasons on our side, we’ll tell you as soon as possible and you can choose between a place at another workshop and a full refund of the amount paid.",
        ),
      ],
    },
    {
      id: "retreaturi",
      h2: "Retreats",
      blocks: [
        p(
          "Retreats have separate rules (deposit, payment deadlines, cancellation), which we publish with each retreat.",
        ),
      ],
    },
    {
      id: "dreptul-de-retragere",
      h2: "Right of withdrawal",
      blocks: [
        p(
          "Group workshops take place on a fixed date, so they are leisure services with a specific date of performance. The 14-day right of withdrawal doesn’t apply to them (OUG 34/2014, art. 16 letter l).",
        ),
        p(
          "For counselling sessions and “Growth through art” workshops, if you book a date within the next 14 days, you ask us to start before the withdrawal period ends. Once the session or workshop has taken place, you can no longer withdraw from it (OUG 34/2014, art. 16 letter a). Until then, the cancellation rules above apply.",
        ),
      ],
    },
    {
      id: "date-de-contact",
      h2: "Contact details",
      blocks: [
        p(
          LEGAL.company,
          BR,
          `CUI ${LEGAL.cui} · Reg. Com. ${LEGAL.regCom}`,
          BR,
          `Registered office: ${LEGAL.office}`,
          BR,
          `Email: ${CONTACT.email} · Phone: ${CONTACT.phone.display}`,
        ),
      ],
    },
  ],
};
