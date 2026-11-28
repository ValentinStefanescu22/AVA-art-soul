// Mulțumim, Programarea e făcută, 404. Text copied from the canvas: Confirmare2Bilet, ConfirmareProgramare, Pagina404.
// Pieces marked „propus de Claude, aprobat de Vali (27 nov 2026)” are generic stand-ins for details that arrive from Stripe / Cal.com in E8.

export const CONF_COMMON = {
  home: "Înapoi la pagina principală",
};

export const MULTUMIM = {
  title: "Mulțumim! Locul tău e confirmat.",
  lede: "Ți-am trimis pe email confirmarea plății și toate detaliile atelierului, inclusiv adresa exactă.",
  steps: [
    { title: "Verifică emailul", text: "Dacă nu-l găsești, uită-te și în Spam sau Promoții." },
    {
      title: "Vino așa cum ești",
      text: "Cu haine comode, pe care nu te deranjează să le murdărești cu lut. Vino doar cu curiozitate, de restul ne ocupăm noi.",
    },
    {
      title: "Dacă nu mai poți ajunge",
      text: "Anunță-ne cu cel puțin 48 de ore înainte și îți păstrăm locul la următorul atelier.",
    },
  ],
  stamp: "Confirmat",
  addToCalendar: "Adaugă în calendar",
  addressInEmail: "Adresa exactă e în email",
  paid: (price: string) => `1 loc · ${price} · plătit`,
  timeTodo: "[ORA]",
  /** propus de Claude, aprobat de Vali (27 nov 2026): the ticket when the link carries no known workshop (no date invented). */
  generic: {
    weekday: "data",
    day: "–",
    month: "în email",
    title: "Atelierul tău",
    detail: "Data, ora și adresa exactă sunt în email",
    who: "1 loc · plătit",
  },
};

export const PROGRAMARE = {
  title: "Programarea e făcută.",
  // propus de Claude, aprobat de Vali (27 nov 2026) (E8): the paid sessions wait for Alessia to confirm, so the lede no longer says „confirmarea”
  lede: "Ți-am trimis pe email toate detaliile programării.",
  steps: [
    { title: "Verifică emailul", text: "Dacă e o ședință online, linkul e în invitație." },
    {
      // propus de Claude, aprobat de Vali (27 nov 2026) (Vali, 27 nov 2026: plata cu cardul, în calendar, înainte de programare)
      title: "Ședințele plătite",
      text: "Le plătești cu cardul chiar în calendar, când te programezi; programarea se face după plată. Discuția de cunoaștere de 15 minute e gratuită.",
    },
    {
      title: "Dacă nu mai poți ajunge",
      text: "Reprogramează din emailul de confirmare, cu cel puțin 24 de ore înainte la consiliere și 48 de ore la ateliere.",
    },
  ],
  stamp: "Programat",
  // propus de Claude, aprobat de Vali (27 nov 2026) (E8): the ticket filled in from Cal.com
  pendingStamp: "Trimis",
  pending: "Alessia Văideanu · așteaptă confirmarea",
  detail: "ora {ora} · {min} de minute",
  /** propus de Claude, aprobat de Vali (27 nov 2026): Cal.com (E8) will fill in the real service, date and time. */
  generic: {
    weekday: "data",
    day: "–",
    month: "în email",
    title: "Programarea ta",
    detail: "Data, ora și linkul ședinței sunt în emailul de confirmare",
    who: "Alessia Văideanu",
  },
};

export const NOT_FOUND = {
  title: "Pagina asta s-a crăpat la ardere.",
  lede: "Adresa nu mai există sau s-a schimbat. Te ajutăm să găsești ce cauți:",
  links: [
    { page: "acasa", label: "Acasă" },
    { page: "ateliereDeGrup", label: "Ateliere de grup" },
    { page: "ceOferim", label: "Ce oferim" },
    { page: "contact", label: "Contact" },
  ],
  ticket: {
    weekday: "eroare",
    day: "404",
    month: "pagină",
    title: "Pagina nu există",
    detail: "Poate s-a mutat sau linkul s-a scris greșit.",
    who: "AVA Art & Soul",
  },
  stamp: "Crăpat",
} as const;
