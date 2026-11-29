// English translation of src/content/ro/legal/termeni.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.
import { CONTACT, LEGAL } from "@/content/ro/layout";
import { p, type LegalDoc } from "./types";

export const TERMENI: LegalDoc = {
  page: "termeni",
  h1: "Terms and conditions",
  updated: "29 November 2026",
  sections: [
    {
      id: "cine-suntem",
      h2: "Who we are",
      blocks: [
        p(
          `The site avacreative.ro is run by ${LEGAL.company}, CUI ${LEGAL.cui}, Reg. Com. ${LEGAL.regCom}, with its registered office at ${LEGAL.office}, email ${CONTACT.email}, phone ${CONTACT.phone.display} (“AVA Art & Soul”, “we”).`,
        ),
        p(
          "Our activities take place in Bucharest, at the locations announced for each event, or at the client’s premises, for companies and schools.",
        ),
      ],
    },
    {
      id: "ce-oferim",
      h2: "What we offer",
      blocks: [
        {
          ul: [
            ["group clay workshops (hand-building, ceramic painting);"],
            [
              "private “Growth through art” workshops (self-discovery through clay and play), for 1–3 people, adults and children;",
            ],
            ["personal development counselling sessions, online or face to face;"],
            ["workshops and programmes for companies;"],
            ["workshops for schools and after-school programmes;"],
            ["retreats (in preparation)."],
          ],
        },
        p(
          "The description, duration, price and location of each service are those shown on its page at the time you register.",
        ),
      ],
    },
    {
      id: "preturi-si-plata",
      h2: "Prices and payment",
      blocks: [
        p("Prices are in lei. The PFA is not registered for VAT, so prices don’t include VAT."),
        p(
          "Registration, payment, confirmation of your place and cancellation follow the rules on the page ",
          { page: "inscriere", text: "Registration, payment and cancellation" },
          ", which is part of these terms. Online payments are processed by Stripe; we don’t see or keep your card details. The invoice is issued in the name of the person or company given at payment.",
        ),
      ],
    },
    {
      id: "vouchere-cadou",
      h2: "Gift vouchers",
      blocks: [
        p(
          "A workshop can be given as a gift with a voucher. The voucher is valid for 6 months from the date of issue, for the service written on it, and can’t be exchanged for money.",
        ),
      ],
    },
    {
      id: "la-atelier",
      h2: "At the workshop",
      blocks: [
        {
          ul: [
            [
              "You don’t need any experience. Please arrive at the announced time and wear comfortable clothes that you don’t mind getting clay on.",
            ],
            [
              "We work with clay, glazes and ceramic paints suitable for workshops. If you have an allergy or a sensitivity we should know about, tell us before the workshop.",
            ],
            [
              "The snacks and drinks, where they are included, are homemade. Tell us beforehand if you have food allergies.",
            ],
            [
              "We want every workshop to be a safe and respectful place. We may ask anyone who endangers or seriously disturbs the other participants to leave the workshop, without a refund of the amount paid.",
            ],
          ],
        },
      ],
    },
    {
      id: "piesele-tale",
      h2: "Your pieces",
      blocks: [
        p(
          "Pieces go through drying and firing, so you can collect them after about 4–6 weeks, from the place where the workshop was held. Clay can crack while drying or firing; we do everything we can for your piece to turn out well, but we can’t guarantee the result. Pieces not collected within 30 days from the date we tell you they are ready may be recycled.",
        ),
      ],
    },
    {
      id: "copii",
      h2: "Children",
      blocks: [
        p(
          "Workshops for children are for children aged 5 and over (private workshops) and 6 and over (schools and after-school programmes). The parent or guardian makes the registration and is responsible for the details provided. At school workshops, the children stay in the care of the teachers or accompanying adults.",
        ),
        p(
          "Our workshops do not replace speech therapy, occupational therapy or physiotherapy, but they can complement them beautifully.",
        ),
      ],
    },
    {
      id: "consilierea-in-dezvoltare-personala",
      h2: "Personal development counselling",
      blocks: [
        p(
          "Personal development counselling does not replace psychotherapy or medical treatment. Personal development counselling is for people without mental health disorders.",
        ),
        p(
          "Everything we discuss in sessions stays confidential, except where the law requires us to share certain information (for example, a serious danger to your life or someone else’s). If we feel along the way that you need a different kind of support, we’ll tell you honestly and help you find a suitable specialist.",
        ),
      ],
    },
    {
      id: "fotografii",
      h2: "Photos",
      blocks: [
        p(
          "At workshops we sometimes take photos, which we may use on the site and on Instagram. We photograph and publish you only if you gave your consent, separately, when registering. You can withdraw your consent at any time by writing to us, and we’ll remove the photos you appear in from our future materials.",
        ),
      ],
    },
    {
      id: "continutul-site-ului",
      h2: "Site content",
      blocks: [
        p(
          "The texts, photos, logo and design of the site belong to AVA Art & Soul or are used with the authors’ permission. You may not copy them or use them commercially without our written consent.",
        ),
      ],
    },
    {
      id: "raspundere",
      h2: "Liability",
      blocks: [
        p(
          "We do everything we can to keep the information on the site correct and up to date, but mistakes can slip in; in that case, the information confirmed in the registration email prevails. We are not liable for delays or cancellations caused by situations beyond our control (force majeure). Nothing in these terms limits the rights you have by law as a consumer.",
        ),
      ],
    },
    {
      id: "modificari",
      h2: "Changes",
      blocks: [
        p(
          "We may update these terms. The new version applies to registrations made after the date it is published; the date of the last update is written at the top.",
        ),
      ],
    },
    {
      id: "reclamatii-si-litigii",
      h2: "Complaints and disputes",
      blocks: [
        p(
          `If something wasn’t right, write to us at ${CONTACT.email} and we’ll reply within 24 hours; we always try to find a solution together.`,
        ),
        p(
          "You can also contact the ANPC (the Romanian consumer protection authority). For alternative dispute resolution (SAL), you’ll find information at ",
          { href: LEGAL.anpc.href, text: "anpc.ro/ce-este-sal" },
          ".",
        ),
        p(
          "Romanian law applies to these terms. If we can’t reach an agreement, disputes are settled by the competent courts in Romania.",
        ),
      ],
    },
  ],
};
