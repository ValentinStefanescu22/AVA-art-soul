import type { ImageKey } from "@/generated/images";
import type { Locale } from "@/lib/i18n";

// Galeria: fotografiile și albumele. Le actualizează Vali. Ordinea din PHOTOS e ordinea din „Toate fotografiile”.
// Un album = un `id` + titlu + nota de sub titlu; fiecare fotografie spune în ce album e (`album`).
// Fotografiile sunt în assets/images/galerie/<album>/ (redimensionate la 2000px; scripts/images.mjs face restul).
// Engleza (paginile /en) e opțională: `en: { alt }` la o fotografie, `en: { title, note }` la un album. Ce lipsește
// apare în română.

export type AlbumId = "pauza-1" | "pauza-2" | "liceu-1";

export type Photo = {
  id: number;
  image: ImageKey;
  /** Descriere în română. */
  alt: string;
  /** object-position la decupare (partea care trebuie să rămână în cadru). */
  pos: string;
  album: AlbumId;
  /** Opțional, pentru /en; fără el, descrierea în română. */
  en?: { alt?: string };
};

// Cel mai nou atelier primul. en: Claude, de verificat de Alessia.
export const PHOTOS: readonly Photo[] = [
  {
    id: 24,
    image: "galerie-liceu-1-img-0389",
    alt: "Elevii de liceu modelează lut în jurul mesei",
    en: { alt: "High-school students shaping clay around the table" },
    pos: "50% 55%",
    album: "liceu-1",
  },
  {
    id: 25,
    image: "galerie-liceu-1-img-0395",
    alt: "Elevii lucrează la masă, lângă soba de teracotă",
    en: { alt: "Students working at the table, by the tiled stove" },
    pos: "50% 60%",
    album: "liceu-1",
  },
  {
    id: 26,
    image: "galerie-liceu-1-img-0442",
    alt: "O elevă zâmbește în timp ce modelează lut, alături de colegi",
    en: { alt: "A student smiles while shaping clay with her classmates" },
    pos: "50% 45%",
    album: "liceu-1",
  },
  {
    id: 27,
    image: "galerie-liceu-1-img-0455",
    alt: "Doi elevi lucrează piese de lut, cu boluri pictate pe masă",
    en: { alt: "Two students working on clay pieces, painted bowls on the table" },
    pos: "50% 55%",
    album: "liceu-1",
  },
  {
    id: 28,
    image: "galerie-liceu-1-img-0521",
    alt: "Doi elevi modelează câte un bol",
    en: { alt: "Two students each shaping a bowl" },
    pos: "50% 50%",
    album: "liceu-1",
  },
  {
    id: 15,
    image: "galerie-liceu-1-img-0563",
    alt: "Poză de grup: elevii zâmbesc în jurul meselor atelierului",
    en: { alt: "Group photo: students smiling around the workshop tables" },
    pos: "50% 55%",
    album: "liceu-1",
  },
  {
    id: 16,
    image: "galerie-liceu-1-img-0592",
    alt: "Doi elevi modelează boluri la masă",
    en: { alt: "Two students shaping bowls" },
    pos: "50% 55%",
    album: "liceu-1",
  },
  {
    id: 17,
    image: "galerie-liceu-1-img-0632",
    alt: "Elevii modelează lut în jurul mesei, lângă fereastră",
    en: { alt: "Students shaping clay around the table, by the window" },
    pos: "50% 55%",
    album: "liceu-1",
  },
  {
    id: 18,
    image: "galerie-liceu-1-img-0707",
    alt: "Elevii lucrează concentrați la boluri",
    en: { alt: "Students focused on their bowls" },
    pos: "50% 60%",
    album: "liceu-1",
  },
  {
    id: 19,
    image: "galerie-liceu-1-img-0741",
    alt: "Atelierul plin: două mese de elevi care modelează lut",
    en: { alt: "A full workshop: two tables of students shaping clay" },
    pos: "50% 60%",
    album: "liceu-1",
  },
  {
    id: 20,
    image: "galerie-liceu-1-img-0792",
    alt: "Elevii modelează și decupează forme din lut",
    en: { alt: "Students shaping and cutting shapes from clay" },
    pos: "50% 55%",
    album: "liceu-1",
  },
  {
    id: 21,
    image: "galerie-liceu-1-img-0943",
    alt: "Elevii pictează piesele de lut",
    en: { alt: "Students painting their clay pieces" },
    pos: "50% 50%",
    album: "liceu-1",
  },
  {
    id: 22,
    image: "galerie-liceu-1-img-0949",
    alt: "O farfurie de lut cu ochi și limba scoasă, pictată în roșu",
    en: { alt: "A clay dish with eyes and its tongue sticking out, painted red" },
    pos: "50% 50%",
    album: "liceu-1",
  },
  {
    id: 23,
    image: "galerie-liceu-1-img-0965",
    alt: "Raftul cu piesele terminate: boluri și căni pictate",
    en: { alt: "The shelf of finished pieces: painted bowls and mugs" },
    pos: "50% 50%",
    album: "liceu-1",
  },
  {
    id: 6,
    image: "galerie-pauza-2-img-0081",
    alt: "Participante modelează boluri la masa decorată cu crenguțe roșii",
    en: { alt: "Participants shaping bowls at a table decorated with red berry sprigs" },
    pos: "50% 50%",
    album: "pauza-2",
  },
  {
    id: 7,
    image: "galerie-pauza-2-img-0091",
    alt: "Două participante întind lutul cu sucitorul",
    en: { alt: "Two participants rolling out clay" },
    pos: "50% 50%",
    album: "pauza-2",
  },
  {
    id: 8,
    image: "galerie-pauza-2-img-0098",
    alt: "O participantă primește ajutor la modelarea bolului",
    en: { alt: "A participant gets help shaping her bowl" },
    pos: "50% 45%",
    album: "pauza-2",
  },
  {
    id: 9,
    image: "galerie-pauza-2-img-0129",
    alt: "Masa atelierului, cu toată lumea concentrată pe lut",
    en: { alt: "The workshop table, everyone focused on their clay" },
    pos: "50% 55%",
    album: "pauza-2",
  },
  {
    id: 10,
    image: "galerie-pauza-2-img-0138",
    alt: "O participantă zâmbește la capătul mesei, lângă soba de teracotă",
    en: { alt: "A participant smiles at the end of the table, by the tiled stove" },
    pos: "50% 60%",
    album: "pauza-2",
  },
  {
    id: 11,
    image: "galerie-pauza-2-img-0178",
    alt: "O participantă lucrează o placă de lut sub lampa rotundă",
    en: { alt: "A participant works a clay slab under the round lamp" },
    pos: "50% 55%",
    album: "pauza-2",
  },
  {
    id: 12,
    image: "galerie-pauza-2-img-0191",
    alt: "Boluri de lut proaspăt modelate pe masă",
    en: { alt: "Freshly shaped clay bowls on the table" },
    pos: "50% 45%",
    album: "pauza-2",
  },
  {
    id: 13,
    image: "galerie-pauza-2-img-0226",
    alt: "Participantele pictează piesele la masa plină de culori",
    en: { alt: "Participants painting their pieces at a table full of colours" },
    pos: "50% 55%",
    album: "pauza-2",
  },
  {
    id: 14,
    image: "galerie-pauza-2-img-0232",
    alt: "O pensulă pictează un bol de lut în galben și verde",
    en: { alt: "A brush paints a clay bowl yellow and green" },
    pos: "50% 40%",
    album: "pauza-2",
  },
  {
    id: 0,
    image: "galerie-pauza-1-img-0057",
    alt: "Două participante modelează lut la masa cu prăjitură de casă, dovlecei și unelte",
    en: { alt: "Two participants shape clay at a table with homemade cake, small pumpkins and tools" },
    pos: "50% 45%",
    album: "pauza-1",
  },
  {
    id: 1,
    image: "galerie-pauza-1-img-0065",
    alt: "Masa văzută de sus: lut, prăjitură, dovlecei și mâini care lucrează o placă de lut",
    en: { alt: "The table from above: clay, cake, pumpkins and hands working a clay slab" },
    pos: "50% 50%",
    album: "pauza-1",
  },
  {
    id: 2,
    image: "galerie-pauza-1-img-0072",
    alt: "Masa lungă a atelierului, cu toți participanții aplecați peste lut",
    en: { alt: "The long workshop table, everyone leaning over their clay" },
    pos: "50% 60%",
    album: "pauza-1",
  },
  {
    id: 3,
    image: "galerie-pauza-1-img-0087",
    alt: "Participanții lucrează în jurul mesei, lângă soba de teracotă",
    en: { alt: "Participants working around the table, by the tiled stove" },
    pos: "50% 60%",
    album: "pauza-1",
  },
  {
    id: 4,
    image: "galerie-pauza-1-img-0128",
    alt: "Doi participanți modelează câte un vas lângă fereastră",
    en: { alt: "Two participants shaping pots by the window" },
    pos: "50% 50%",
    album: "pauza-1",
  },
  {
    id: 5,
    image: "galerie-pauza-1-img-0142",
    alt: "Un participant gravează un model în lut, în lumina caldă a unei lămpi",
    en: { alt: "A participant carves a pattern into clay in warm lamplight" },
    pos: "50% 50%",
    album: "pauza-1",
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
  // en: Claude; approved by Vali, 2026-11-27
  {
    id: "toate",
    title: "Toate fotografiile",
    note: "din toate atelierele",
    covers: [5, 23, 26],
    en: { title: "All photos", note: "from every workshop" },
  },
  {
    id: "liceu-1",
    title: "Atelier cu studenți de liceu #1",
    note: "21 noiembrie 2026",
    covers: [15, 23, 28],
    en: { title: "Workshop with high-school students #1", note: "21 November 2026" },
  },
  {
    id: "pauza-2",
    title: "Pauza de suflet #2",
    note: "15 noiembrie 2026",
    covers: [7, 12, 14],
    en: { title: "Pauza de suflet #2", note: "15 November 2026" },
  },
  {
    id: "pauza-1",
    title: "Pauza de suflet #1",
    note: "18 octombrie 2026",
    covers: [1, 5, 0],
    en: { title: "Pauza de suflet #1", note: "18 October 2026" },
  },
];

/** A photo's description in a language (English where given, otherwise Romanian). */
export const photoAlt = (p: Photo, lang: Locale): string => (lang === "en" ? p.en?.alt : undefined) ?? p.alt;

/** An album's title and note in a language (English where given, otherwise Romanian). */
export function albumText(a: Album, lang: Locale): { title: string; note: string } {
  const t = lang === "en" ? a.en : undefined;
  return { title: t?.title ?? a.title, note: t?.note ?? a.note };
}
