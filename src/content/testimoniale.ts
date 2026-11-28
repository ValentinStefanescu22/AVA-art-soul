// What people said after a workshop, shown on Acasă („Ce spun oamenii”). The file Vali updates.
// To add one: copy a block, paste the words exactly as the person wrote them (with their consent), keep the order you
// want them shown in. The carousel counts them by itself.
// English (the /en pages) is optional: `en: { quote }`. Without it, /en shows the Romanian words.
import type { Locale } from "@/lib/i18n";

export type Testimonial = {
  quote: string;
  /** First name only. */
  name: string;
  /** Optional English translation for /en; falls back to the Romanian quote. */
  en?: { quote?: string };
};

/** A testimonial in a language (the name stays as written). */
export function testimonialText(t: Testimonial, lang: Locale): { quote: string; name: string } {
  return { quote: (lang === "en" ? t.en?.quote : undefined) ?? t.quote, name: t.name };
}

// en: Claude; approved by Vali, 2026-11-27
export const TESTIMONIALE: Testimonial[] = [
  {
    quote: "Foarte frumos și cozy, chiar am reușit să reflect asupra mea cât timp lucram cu lutul.",
    name: "Costin",
    en: { quote: "Really lovely and cosy, I actually managed to reflect on myself while I was working with the clay." },
  },
  {
    quote:
      "A fost o experiență foarte plăcută și relaxantă. Pauzele de socializare dintre activități au fost exact ce trebuia.",
    name: "Mario",
    en: {
      quote:
        "It was a really pleasant and relaxing experience. The breaks to socialise between activities were just what was needed.",
    },
  },
  {
    quote:
      "Mi-a plăcut «intenția» cu care am pornit atelierul și faptul că acum obiectul semnifică ceva cu adevărat deosebit pentru fiecare.",
    name: "Mădălina",
    en: {
      quote:
        "I loved the “intention” we started the workshop with, and that now the object means something truly special to each of us.",
    },
  },
  {
    quote: "O activitate foarte relaxantă într-un cadru intim și frumos. Revin cu siguranță!",
    name: "Adina",
    en: { quote: "A very relaxing activity in an intimate, beautiful setting. I'll definitely be back!" },
  },
];
