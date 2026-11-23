import type { ImageKey } from "@/generated/images";
import type { Locale } from "@/lib/i18n";

// Galeria: fotografiile și albumele. Le actualizează Vali. Ordinea din PHOTOS e ordinea din „Toate fotografiile”.
// Un album = un `id` + titlu + nota de sub titlu; fiecare fotografie spune în ce album e (`album`).
// Fotografiile cu `placeholder: true` sunt provizorii (stoc): ai grijă să le înlocuiești cu poze de la ateliere.
// Engleza (paginile /en) e opțională: `en: { alt }` la o fotografie, `en: { title, note }` la un album. Ce lipsește
// apare în română.

export type AlbumId = "oct" | "piese" | "altele";

export type Photo = {
  id: number;
  image: ImageKey;
  /** Descriere în română; la cele provizorii se termină cu „(fotografie provizorie)”. */
  alt: string;
  /** object-position la decupare (partea care trebuie să rămână în cadru). */
  pos: string;
  album: AlbumId;
  placeholder?: boolean;
  /** Opțional, pentru /en; fără el, descrierea în română. */
  en?: { alt?: string };
};

export const PHOTOS: readonly Photo[] = [
  {
    id: 0,
    image: "atelier-hero",
    alt: "Atelierul din octombrie: opt oameni în jurul unei mese cu lut, ceai și prăjitură",
    en: { alt: "The October workshop: eight people around a table with clay, tea and cake" }, // en: Claude, to be checked by Alessia
    pos: "50% 55%",
    album: "oct",
  },
  {
    id: 1,
    image: "placeholder-pictat",
    alt: "O femeie pictează un bol de ceramică (fotografie provizorie)",
    en: { alt: "A woman paints a ceramic bowl (placeholder photo)" }, // en: Claude, to be checked by Alessia
    pos: "40% 50%",
    album: "piese",
    placeholder: true,
  },
  {
    id: 2,
    image: "servicii-companii",
    alt: "Doi participanți își dau din mână în mână un bol de lut, la atelierul din octombrie",
    en: { alt: "Two participants pass a clay bowl from hand to hand at the October workshop" }, // en: Claude, to be checked by Alessia
    pos: "40% 50%",
    album: "oct",
  },
  {
    id: 3,
    image: "placeholder-piese",
    alt: "Boluri de ceramică arse, în culori diferite (fotografie provizorie)",
    en: { alt: "Fired ceramic bowls in different colours (placeholder photo)" }, // en: Claude, to be checked by Alessia
    pos: "50% 40%",
    album: "piese",
    placeholder: true,
  },
  {
    id: 4,
    image: "servicii-privat",
    alt: "O participantă concentrată pe piesa ei de lut",
    en: { alt: "A participant focused on her clay piece" }, // en: Claude, to be checked by Alessia
    pos: "50% 35%",
    album: "oct",
  },
  {
    id: 5,
    image: "placeholder-grup",
    alt: "Un grup lucrează lutul într-un atelier de ceramică (fotografie provizorie)",
    en: { alt: "A group working clay in a ceramics studio (placeholder photo)" }, // en: Claude, to be checked by Alessia
    pos: "50% 45%",
    album: "altele",
    placeholder: true,
  },
  {
    id: 6,
    image: "placeholder-privat",
    alt: "Mâini care modelează un bol de lut (fotografie provizorie)",
    en: { alt: "Hands shaping a clay bowl (placeholder photo)" }, // en: Claude, to be checked by Alessia
    pos: "50% 40%",
    album: "piese",
    placeholder: true,
  },
  {
    id: 7,
    image: "servicii-grup",
    alt: "Masa atelierului din octombrie văzută de sus, cu lut, căni și pensule",
    en: { alt: "The October workshop table seen from above, with clay, mugs and brushes" }, // en: Claude, to be checked by Alessia
    pos: "50% 50%",
    album: "oct",
  },
  {
    id: 8,
    image: "placeholder-companii",
    alt: "Mâini care își dau din mână în mână un vas de lut (fotografie provizorie)",
    en: { alt: "Hands passing a clay pot from one to another (placeholder photo)" }, // en: Claude, to be checked by Alessia
    pos: "50% 45%",
    album: "piese",
    placeholder: true,
  },
  {
    id: 9,
    image: "placeholder-consiliere",
    alt: "Două persoane stau la masă, cu câte o cană în mâini (fotografie provizorie)",
    en: { alt: "Two people sitting at a table, each holding a mug (placeholder photo)" }, // en: Claude, to be checked by Alessia
    pos: "50% 50%",
    album: "altele",
    placeholder: true,
  },
  {
    id: 10,
    image: "placeholder-copii",
    alt: "Un copil zâmbește, cu un vas de lut în mâini (fotografie provizorie)",
    en: { alt: "A child smiling, holding a clay pot (placeholder photo)" }, // en: Claude, to be checked by Alessia
    pos: "60% 35%",
    album: "altele",
    placeholder: true,
  },
];

export type Album = {
  /** "toate" = toate fotografiile; celelalte filtrează după `Photo.album`. */
  id: "toate" | AlbumId;
  title: string;
  note: string;
  /** Cele trei fotografii din teancul de copertă (id din PHOTOS), cea din față prima. */
  covers: readonly [number, number, number];
  /** Opțional, pentru /en; fără el, textele în română. */
  en?: { title?: string; note?: string };
};

export const ALBUMS: readonly Album[] = [
  // en: Claude, to be checked by Alessia
  {
    id: "toate",
    title: "Toate fotografiile",
    note: "din toate albumele",
    covers: [3, 4, 5],
    en: { title: "All photos", note: "from every album" },
  },
  {
    id: "oct",
    title: "Atelierul din octombrie",
    note: "octombrie 2026",
    covers: [0, 2, 4],
    en: { title: "The October workshop", note: "October 2026" },
  },
  {
    id: "piese",
    title: "Piese",
    note: "ce a prins formă",
    covers: [1, 3, 6],
    en: { title: "Pieces", note: "what took shape" },
  },
  {
    id: "altele",
    title: "Din alte ateliere",
    note: "fotografii provizorii",
    covers: [5, 9, 10],
    en: { title: "From other workshops", note: "placeholder photos" },
  },
];

/** A photo's description in a language (English where given, otherwise Romanian). */
export const photoAlt = (p: Photo, lang: Locale): string => (lang === "en" ? p.en?.alt : undefined) ?? p.alt;

/** An album's title and note in a language (English where given, otherwise Romanian). */
export function albumText(a: Album, lang: Locale): { title: string; note: string } {
  const t = lang === "en" ? a.en : undefined;
  return { title: t?.title ?? a.title, note: t?.note ?? a.note };
}
