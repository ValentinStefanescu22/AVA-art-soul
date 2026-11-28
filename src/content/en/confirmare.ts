// English translation of src/content/ro/confirmare.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.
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
      text: "Let us know at least 48 hours ahead and we’ll keep your seat for the next workshop.",
    },
  ],
  stamp: "Confirmed",
  addToCalendar: "Add to calendar",
  addressInEmail: "The exact address is in the email",
  paid: (price: string) => `1 seat · ${price} · paid`,
  timeTodo: "[TIME]",
  /** propus de Claude, aprobat de Vali (27 nov 2026): the ticket when the link carries no known workshop (no date invented). */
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
  lede: "I’ve emailed you all the details of your booking.",
  steps: [
    { title: "Check your email", text: "If it’s an online session, the link is in the invitation." },
    {
      title: "Paid sessions",
      text: "You pay by card in the calendar itself, when you book; the booking is made once you’ve paid. The 15-minute introductory chat is free.",
    },
    {
      title: "If you can’t make it",
      text: "Reschedule from the confirmation email, at least 24 hours ahead for counselling and 48 hours for workshops.",
    },
  ],
  stamp: "Booked",
  pendingStamp: "Sent",
  pending: "Alessia Văideanu · awaiting confirmation",
  detail: "{ora} · {min} minutes",
  /** propus de Claude, aprobat de Vali (27 nov 2026): Cal.com (E8) will fill in the real service, date and time. */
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
