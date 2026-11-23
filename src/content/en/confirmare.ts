// English translation of src/content/ro/confirmare.ts (Claude, 2026-11-23); to be checked by Alessia.
export const CONF_COMMON = {
  home: "Back to the home page",
};

export const MULTUMIM = {
  title: "Thank you! Your seat is confirmed.",
  lede: "I’ve emailed you the payment confirmation and all the workshop details, including the exact address.",
  steps: [
    { title: "Check your email", text: "If you can’t find it, look in Spam or Promotions too." },
    {
      title: "Come as you are",
      text: "In comfortable clothes you don’t mind getting clay on. Just bring your curiosity; we’ll take care of the rest.",
    },
    {
      title: "If you can’t make it",
      text: "Let us know at least 24 hours ahead and we’ll keep your seat for the next workshop.",
    },
  ],
  stamp: "Confirmed",
  addToCalendar: "Add to calendar",
  addressInEmail: "The exact address is in the email",
  paid: (price: string) => `1 seat · ${price} · paid`,
  timeTodo: "[TIME]",
  /** Propus de Claude, de aprobat: the ticket when the link carries no known workshop (no date invented). */
  generic: {
    weekday: "date",
    day: "–",
    month: "in the email",
    title: "Your workshop",
    detail: "The date, time and exact address are in the email",
    who: "1 seat · paid",
  },
};

export const PROGRAMARE = {
  title: "Your booking is made.",
  lede: "I’ve emailed you the confirmation and the calendar invitation, with all the details of your session.",
  steps: [
    { title: "Check your email", text: "If it’s an online session, the link is in the invitation." },
    {
      title: "The first chat is free",
      text: "If you booked the 15-minute introductory chat, there’s nothing to pay.",
    },
    {
      title: "If you can’t make it",
      text: "Cancel or reschedule from the confirmation email, at least 24 hours ahead.",
    },
  ],
  stamp: "Booked",
  /** Propus de Claude, de aprobat: Cal.com (E8) will fill in the real service, date and time. */
  generic: {
    weekday: "date",
    day: "–",
    month: "in the email",
    title: "Your booking",
    detail: "The date, time and session link are in the confirmation email",
    who: "Alessia Văideanu",
  },
};

export const NOT_FOUND = {
  title: "This page cracked in the kiln.",
  lede: "The address no longer exists or has changed. Let us help you find what you’re looking for:",
  links: [
    { page: "acasa", label: "Home" },
    { page: "ateliereDeGrup", label: "Group workshops" },
    { page: "ceOferim", label: "What we offer" },
    { page: "contact", label: "Contact" },
  ],
  ticket: {
    weekday: "error",
    day: "404",
    month: "page",
    title: "Page not found",
    detail: "Maybe it moved, or the link was mistyped.",
    who: "AVA Art & Soul",
  },
  stamp: "Cracked",
} as const;
