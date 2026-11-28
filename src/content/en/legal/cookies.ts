// English translation of src/content/ro/legal/cookies.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.
import { CONTACT } from "@/content/ro/layout";
import { p, type LegalDoc } from "./types";

export const COOKIES: LegalDoc = {
  page: "cookies",
  h1: "Cookies",
  updated: "27 November 2026",
  sections: [
    {
      id: "ce-sunt-cookie-urile",
      h2: "What cookies are",
      blocks: [
        p(
          "Cookies are small files that a site saves in your browser, to remember something about you or to track you from one page to another.",
        ),
      ],
    },
    {
      id: "ce-folosim-noi",
      h2: "What we use",
      blocks: [
        p(
          { b: "We don’t use tracking, advertising or social media cookies" },
          " (for example Google Analytics or the Meta pixel).",
        ),
        p(
          "For statistics we use Cloudflare Web Analytics, which counts visits without cookies and without identifying you. We only see general figures, such as how many people opened a page.",
        ),
        p(
          "The site may keep in your browser a few pieces of information strictly necessary for it to work, such as the fact that you have already closed the subscription window, so that it doesn’t show it to you again. This information never leaves your browser and doesn’t track you.",
        ),
        p("The site’s fonts are hosted on the site itself, not loaded from Google."),
      ],
    },
    {
      id: "serviciile-altora",
      h2: "Other people’s services",
      blocks: [
        p(
          "When you pay, you land on the secure Stripe page, and when you book a session, you use the Cal.com calendar, shown inside our page. These services may use their own cookies, needed for the payment or booking to work safely, according to their policies: ",
          { href: "https://stripe.com/cookie-settings", text: "stripe.com/cookie-settings" },
          " and ",
          { href: "https://cal.com/privacy", text: "cal.com/privacy" },
          ". The link to Instagram takes you to the Instagram site, which has its own rules.",
        ),
      ],
    },
    {
      id: "cum-controlezi-cookie-urile",
      h2: "How to control cookies",
      blocks: [
        p(
          "In your browser settings you can see, block or delete cookies. Our site works normally even if you block them.",
        ),
      ],
    },
    {
      id: "daca-se-schimba-ceva",
      h2: "If anything changes",
      blocks: [
        p(
          "If we ever add cookies that are not strictly necessary, we’ll ask for your consent first and update this page.",
        ),
        p(`Questions? Write to us at ${CONTACT.email}.`),
      ],
    },
  ],
};
