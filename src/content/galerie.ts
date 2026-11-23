import type { ImageKey } from "@/generated/images";

// Galeria: fotografiile și albumele. Le actualizează Vali. Ordinea din PHOTOS e ordinea din „Toate fotografiile”.
// Un album = un `id` + titlu + nota de sub titlu; fiecare fotografie spune în ce album e (`album`).
// Fotografiile cu `placeholder: true` sunt provizorii (stoc): ai grijă să le înlocuiești cu poze de la ateliere.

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
};

export const PHOTOS: readonly Photo[] = [
  {
    id: 0,
    image: "atelier-hero",
    alt: "Atelierul din octombrie: opt oameni în jurul unei mese cu lut, ceai și prăjitură",
    pos: "50% 55%",
    album: "oct",
  },
  {
    id: 1,
    image: "placeholder-pictat",
    alt: "O femeie pictează un bol de ceramică (fotografie provizorie)",
    pos: "40% 50%",
    album: "piese",
    placeholder: true,
  },
  {
    id: 2,
    image: "servicii-companii",
    alt: "Doi participanți își dau din mână în mână un bol de lut, la atelierul din octombrie",
    pos: "40% 50%",
    album: "oct",
  },
  {
    id: 3,
    image: "placeholder-piese",
    alt: "Boluri de ceramică arse, în culori diferite (fotografie provizorie)",
    pos: "50% 40%",
    album: "piese",
    placeholder: true,
  },
  {
    id: 4,
    image: "servicii-privat",
    alt: "O participantă concentrată pe piesa ei de lut",
    pos: "50% 35%",
    album: "oct",
  },
  {
    id: 5,
    image: "placeholder-grup",
    alt: "Un grup lucrează lutul într-un atelier de ceramică (fotografie provizorie)",
    pos: "50% 45%",
    album: "altele",
    placeholder: true,
  },
  {
    id: 6,
    image: "placeholder-privat",
    alt: "Mâini care modelează un bol de lut (fotografie provizorie)",
    pos: "50% 40%",
    album: "piese",
    placeholder: true,
  },
  {
    id: 7,
    image: "servicii-grup",
    alt: "Masa atelierului din octombrie văzută de sus, cu lut, căni și pensule",
    pos: "50% 50%",
    album: "oct",
  },
  {
    id: 8,
    image: "placeholder-companii",
    alt: "Mâini care își dau din mână în mână un vas de lut (fotografie provizorie)",
    pos: "50% 45%",
    album: "piese",
    placeholder: true,
  },
  {
    id: 9,
    image: "placeholder-consiliere",
    alt: "Două persoane stau la masă, cu câte o cană în mâini (fotografie provizorie)",
    pos: "50% 50%",
    album: "altele",
    placeholder: true,
  },
  {
    id: 10,
    image: "placeholder-copii",
    alt: "Un copil zâmbește, cu un vas de lut în mâini (fotografie provizorie)",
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
};

export const ALBUMS: readonly Album[] = [
  { id: "toate", title: "Toate fotografiile", note: "din toate albumele", covers: [3, 4, 5] },
  { id: "oct", title: "Atelierul din octombrie", note: "octombrie 2026", covers: [0, 2, 4] },
  { id: "piese", title: "Piese", note: "ce a prins formă", covers: [1, 3, 6] },
  { id: "altele", title: "Din alte ateliere", note: "fotografii provizorii", covers: [5, 9, 10] },
];
