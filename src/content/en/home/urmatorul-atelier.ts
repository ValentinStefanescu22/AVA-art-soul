// English translation of src/content/ro/home/urmatorul-atelier.ts (Claude, 2026-11-23); to be checked by Alessia.
import type { ImageKey } from "@/generated/images";

type Photo = { image: ImageKey; alt: string; position: string };

export const URMATORUL = {
  title: "Next workshop",
  soldOut: "Sold out",
  /** “15 November 2026, Sunday, at 17:00 (3 hours)” */
  at: "at",
  hours: (n: number | readonly [number, number]) =>
    n === 1 ? "1 hour" : `${typeof n === "number" ? n : n.join("–")} hours`,
  /** Visible placeholders while a workshop's time or place isn't decided. */
  todoTime: "[TIME]",
  todoZone: "[LOCATION]",
  facts: { where: "Where", price: "Price", seats: "Seats", facilitator: "Hosted by" },
  lei: (n: number) => `${n} lei`,
  facilitator: "Alessia, AVA Art & Soul",
  note: (lei: number) => `${lei} lei, including all materials, guidance, and a homemade drink and snack.`,
  seatsTaken: (n: number) => `All ${n} seats are taken`,
  seatsFree: (n: number) => `Only ${n} seats`,
  seatsCall: (n: number) => `Only ${n} seats, book yours now`,
  seatsLive: { one: "Last seat left", many: "{n} seats left", manyDe: "{n} seats left", none: "All seats are taken" },
  signUp: "Sign me up",
  seeNext: "See the next workshops",
  /** “Next: 6 and 13 December.” */
  nextList: (days: string) => `Next: ${days}.`,
  and: "and",
  story: {
    prev: "Previous frame",
    next: "Next frame",
    /** Last frame, after the description. */
    end: "The piece you shape and paint stays yours, after firing.",
    nextWorkshops: "Next workshops",
    avatarImage: "alessia-stamp" as ImageKey,
    photos: [
      {
        image: "atelier-hero",
        alt: "The October workshop table: people working with clay, with tea and cake",
        position: "62% 50%",
      },
      {
        image: "servicii-companii",
        alt: "Two participants passing a clay bowl from hand to hand at the October workshop",
        position: "40% 50%",
      },
      {
        image: "placeholder-pictat",
        alt: "A woman painting a ceramic bowl with a brush (temporary photo)",
        position: "42% 50%",
      },
      {
        image: "atelier-hero",
        alt: "Homemade cake and mugs on the October workshop table",
        position: "52% 60%",
      },
      {
        image: "placeholder-piese",
        alt: "Fired ceramic bowls in different colours (temporary photo)",
        position: "50% 50%",
      },
    ] satisfies Photo[],
  },
  // propus de Claude, de aprobat: shown only when no workshop date is set.
  empty: {
    text: "I’ll announce the next workshop date soon.",
    link: "See the group workshops",
  },
} as const;
