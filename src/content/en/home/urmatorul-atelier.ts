// English translation of src/content/ro/home/urmatorul-atelier.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.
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
        image: "galerie-pauza-2-img-0081",
        alt: "Participants shaping bowls at a table decorated with red berry sprigs",
        position: "40% 50%",
      },
      {
        image: "galerie-pauza-2-img-0178",
        alt: "A participant works a clay slab under the round lamp",
        position: "40% 50%",
      },
      {
        image: "galerie-pauza-2-img-0098",
        alt: "A participant gets help shaping her bowl",
        position: "50% 50%",
      },
      {
        image: "galerie-pauza-2-img-0232",
        alt: "A brush paints a clay bowl yellow and green",
        position: "45% 50%",
      },
      {
        image: "galerie-liceu-1-img-0949",
        alt: "A clay dish with eyes and its tongue sticking out, painted red",
        position: "50% 50%",
      },
    ] satisfies Photo[],
  },
  // propus de Claude, aprobat de Vali (27 nov 2026): shown only when no workshop date is set.
  empty: {
    text: "I’ll announce the next workshop date soon.",
    link: "See the group workshops",
  },
} as const;
