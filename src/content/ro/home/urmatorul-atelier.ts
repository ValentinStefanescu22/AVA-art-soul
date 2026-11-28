import type { ImageKey } from "@/generated/images";

// „Următorul atelier”: cardul + povestea foto. Text copiat din .aidesigner/canvas/project/UrmatorulA.dc.html
// (varianta sold out); varianta cu locuri libere din UrmatorulB.dc.html. Datele atelierului (dată, oră, zonă, preț,
// locuri, descriere) vin din src/content/ateliere.ts.

type Photo = { image: ImageKey; alt: string; position: string };

export const URMATORUL = {
  title: "Următorul atelier",
  soldOut: "Sold out",
  /** „15 noiembrie 2026, duminică, ora 17:00 (3 ore)” */
  at: "ora",
  hours: (n: number | readonly [number, number]) => `${typeof n === "number" ? n : n.join("–")} ore`,
  /** Visible placeholders while a workshop's time or place isn't decided (as on the Ateliere de grup tickets). */
  todoTime: "[ORA]",
  todoZone: "[LOCAȚIA]",
  facts: { where: "Unde", price: "Preț", seats: "Locuri", facilitator: "Facilitează" },
  lei: (n: number) => `${n} lei`,
  facilitator: "Alessia, AVA Art & Soul",
  note: (lei: number) => `${lei} lei, include toate materialele, îndrumarea și o băutură și o gustare făcute în casă.`,
  seatsTaken: (n: number) => `Toate cele ${n} locuri sunt ocupate`,
  seatsFree: (n: number) => `Doar ${n} locuri`,
  seatsCall: (n: number) => `Doar ${n} locuri, rezervă-ți locul acum`,
  /** Live, once the site knows how many are left (propus de Claude, aprobat de Vali (27 nov 2026)). */
  seatsLive: {
    one: "Ultimul loc liber",
    many: "Mai sunt {n} locuri libere",
    manyDe: "Mai sunt {n} de locuri libere",
    none: "Toate locurile sunt ocupate",
  },
  signUp: "Mă înscriu",
  seeNext: "Vezi următoarele ateliere",
  /** „Următoarele: 6 și 13 decembrie.” */
  nextList: (days: string) => `Următoarele: ${days}.`,
  and: "și",
  story: {
    prev: "Cadrul anterior",
    next: "Cadrul următor",
    /** Last frame, after the description. */
    end: "Piesa modelată și pictată de tine rămâne a ta, după ardere.",
    nextWorkshops: "Următoarele ateliere",
    avatarImage: "alessia-stamp" as ImageKey,
    /** One per frame: cover, the description in three parts, the last frame. From the gallery (Vali, 27 nov 2026). */
    photos: [
      {
        image: "galerie-pauza-2-img-0081",
        alt: "Participante modelează boluri la masa decorată cu crenguțe roșii",
        position: "40% 50%",
      },
      {
        image: "galerie-pauza-2-img-0178",
        alt: "O participantă lucrează o placă de lut sub lampa rotundă",
        position: "40% 50%",
      },
      {
        image: "galerie-pauza-2-img-0098",
        alt: "O participantă primește ajutor la modelarea bolului",
        position: "50% 50%",
      },
      {
        image: "galerie-pauza-2-img-0232",
        alt: "O pensulă pictează un bol de lut în galben și verde",
        position: "45% 50%",
      },
      {
        image: "galerie-liceu-1-img-0949",
        alt: "O farfurie de lut cu ochi și limba scoasă, pictată în roșu",
        position: "50% 50%",
      },
    ] satisfies Photo[],
  },
  // propus de Claude, aprobat de Vali (27 nov 2026): shown only when no workshop date is set.
  empty: {
    text: "Data următorului atelier o anunț în curând.",
    link: "Vezi atelierele de grup",
  },
} as const;
