// English translation of src/content/ro/legal/confidentialitate.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.
import { CONTACT, LEGAL } from "@/content/ro/layout";
import { p, type LegalDoc } from "./types";

export const CONFIDENTIALITATE: LegalDoc = {
  page: "confidentialitate",
  h1: "Privacy policy",
  updated: "27 November 2026",
  sections: [
    {
      id: "cine-raspunde-de-datele-tale",
      h2: "Who is responsible for your data",
      blocks: [
        p(
          `The data controller is ${LEGAL.company}, CUI ${LEGAL.cui}, with its registered office at ${LEGAL.office}. For any question about your data, write to us at ${CONTACT.email}.`,
        ),
      ],
    },
    {
      id: "ce-date-colectam-de-ce-si-pe-ce-temei",
      h2: "What data we collect, why and on what basis",
      blocks: [
        {
          table: {
            head: ["When", "What data", "Why", "Legal basis (GDPR)"],
            rows: [
              [
                ["You register for a workshop and pay"],
                ["full name, email, phone, age, billing address, company details (if applicable)"],
                ["to reserve your place, send you the details and issue the invoice"],
                [
                  "performance of the contract (art. 6 para. 1 letter b) and the legal obligation to invoice (art. 6 para. 1 letter c)",
                ],
              ],
              [
                ["You book a counselling session or a private workshop"],
                ["name, email, phone, the date and time you chose"],
                ["to schedule and hold the session"],
                ["performance of the contract (art. 6 para. 1 letter b)"],
              ],
              [
                ["You tell us, in sessions, about your health or personal life"],
                ["the information you choose to share"],
                ["so that we can support you"],
                ["your explicit consent (art. 9 para. 2 letter a) [TO CHECK WITH A LAWYER]"],
              ],
              [
                ["You write to us through the contact form or the company form"],
                ["name, email, phone (optional), company, your message"],
                ["to reply to you and, for companies, to send you an offer"],
                ["steps taken before entering into a contract (art. 6 para. 1 letter b)"],
              ],
              [
                ["You subscribe to our news"],
                ["email"],
                ["to send you news about new workshops and the discount code"],
                ["your consent (art. 6 para. 1 letter a)"],
              ],
              [
                ["You give your consent for photos"],
                ["your image in the photos from the workshop"],
                ["to publish them on the site and on Instagram"],
                ["your consent (art. 6 para. 1 letter a)"],
              ],
            ],
          },
        },
        p("For children, the data is given by the parent or guardian, who also gives the consent for photos."),
        p("We don’t make automated decisions about you and we don’t profile you."),
      ],
    },
    {
      id: "cine-mai-vede-datele",
      h2: "Who else sees the data",
      blocks: [
        p(
          "We work with a few providers who help us run the site and the bookings. They use the data only to provide their service to us:",
        ),
        {
          ul: [
            [{ b: "Stripe" }, " (online payments), Stripe Payments Europe, Limited, Ireland;"],
            [{ b: "Cal.com" }, " (booking calendar), Cal.com, Inc., USA;"],
            [{ b: "MailerLite" }, " (news emails), MailerLite UAB, Lithuania;"],
            [{ b: "Web3Forms" }, " (sends form messages to our email), Web3Creative, India;"],
            [{ b: "Google" }, ` (the ${CONTACT.email} mailbox), Google Ireland Limited;`],
            [
              { b: "Cloudflare" },
              " (hosting the site, the sign-ups and a copy of the form messages, plus cookie-free visit statistics), Cloudflare, Inc., USA;",
            ],
            [
              { b: "Oblio" },
              " (invoicing software), Romania, and our accountant, for invoices and accounting records.",
            ],
          ],
        },
        p(
          "When data goes outside the European Economic Area (for example to the USA), the transfer is made with the safeguards provided by the GDPR, such as the European Commission’s standard contractual clauses or the EU–US Data Privacy Framework. [TO CHECK FOR EACH PROVIDER]",
        ),
        p("We don’t sell or rent your data to anyone."),
      ],
    },
    {
      id: "cat-timp-le-pastram",
      h2: "How long we keep it",
      blocks: [
        {
          ul: [
            ["invoice data: [PERIOD REQUIRED BY ACCOUNTING LAW, TO CONFIRM WITH THE ACCOUNTANT];"],
            ["registration and booking data: [PERIOD] after the workshop or session;"],
            ["notes from counselling sessions: [PERIOD], then we delete them;"],
            ["messages from the contact form: [PERIOD];"],
            ["email for news: until you unsubscribe;"],
            ["photos: until you withdraw your consent."],
          ],
        },
      ],
    },
    {
      id: "drepturile-tale",
      h2: "Your rights",
      blocks: [
        p(
          "You have the right to ask to see what data we hold about you, to correct it, to have it deleted, to restrict how it is used, to receive it in a format you can take elsewhere, and to object to its use. Where we use the data on the basis of your consent, you can withdraw it at any time, without affecting what was done until then.",
        ),
        p(`Write to us at ${CONTACT.email} and we’ll reply within one month at most (usually much sooner).`),
        p(
          "If you think your data is not being used properly, you can file a complaint with the National Supervisory Authority for Personal Data Processing (ANSPDCP), ",
          { href: "https://www.dataprotection.ro", text: "dataprotection.ro" },
          ".",
        ),
      ],
    },
    {
      id: "cum-le-protejam",
      h2: "How we protect it",
      blocks: [
        p(
          "Payments are made only on the secure Stripe page, so your card details never reach us. The site uses an encrypted connection (HTTPS), and only Alessia and, for invoices, the accountant have access to your data.",
        ),
      ],
    },
    {
      id: "modificari",
      h2: "Changes",
      blocks: [
        p(
          "If we change the way we use data, we’ll update this page and the date at the top. For important changes, we’ll let subscribers know by email.",
        ),
      ],
    },
  ],
};
