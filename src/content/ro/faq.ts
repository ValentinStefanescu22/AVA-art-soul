import type { PageKey } from "@/lib/routes";

// What every „Întrebări frecvente” section shares (Acasă and the service pages, Faq3Carduri / GrupFaq on the canvas):
// the title and the dark card „Ai altă întrebare?”. Each page brings its own questions.

/** An answer is a list of pieces: plain text, or a link to a page of the site. */
export type FaqPart = string | { page: PageKey; text: string };
export type FaqItem = { q: string; a: readonly FaqPart[] };

export const FAQ_COMMON = {
  title: "Întrebări frecvente",
  other: {
    ask: "Ai altă întrebare?",
    reply: "Îți răspundem în maxim 24 de ore.",
    write: "Scrie-mi",
    all: "Toate întrebările",
  },
} as const;
