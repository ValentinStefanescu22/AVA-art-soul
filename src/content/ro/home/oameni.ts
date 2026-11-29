import type { ImageKey } from "@/generated/images";

// „Ce spun oamenii”: testimoniale + benzile de fotografii. Text copiat din .aidesigner/canvas/project/OameniB2.dc.html
// The testimonials themselves live in src/content/testimoniale.ts.

type BandItem = { image: ImageKey; alt: string; position: string };

export const OAMENI = {
  title: "Ce spun oamenii",
  gallery: "Vezi toată galeria",
  instagram: (handle: string) => `${handle} pe Instagram`,
  carousel: "carusel",
  carouselLabel: "Testimoniale",
  slide: "testimonial",
  slideLabel: (i: number, n: number) => `${i} din ${n}`,
  dot: (i: number) => `Testimonialul ${i}`,
  prev: "Testimonialul anterior",
  next: "Testimonialul următor",
  stop: "Oprește mișcarea",
  start: "Pornește mișcarea",
  bandTop: [
    {
      image: "galerie-pauza-1-img-0057",
      alt: "Două participante modelează lut la masa cu prăjitură de casă, dovlecei și unelte",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-2-img-0129",
      alt: "Masa atelierului, cu toată lumea concentrată pe lut",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-1-img-0142",
      alt: "Un participant gravează un model în lut, în lumina caldă a unei lămpi",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-2-img-0191",
      alt: "Boluri de lut proaspăt modelate pe masă",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-2-img-0226",
      alt: "Participantele pictează piesele la masa plină de culori",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-2-img-0138",
      alt: "O participantă zâmbește la capătul mesei, lângă soba de teracotă",
      position: "50% 50%",
    },
  ] satisfies BandItem[],
  bandBottom: [
    {
      image: "galerie-pauza-1-img-0128",
      alt: "Doi participanți modelează câte un vas lângă fereastră",
      position: "50% 50%",
    },
    {
      image: "galerie-liceu-1-img-0965",
      alt: "Raftul cu piesele terminate: boluri și căni pictate",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-1-img-0065",
      alt: "Masa văzută de sus: lut, prăjitură, dovlecei și mâini care lucrează o placă de lut",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-1-img-0087",
      alt: "Participanții lucrează în jurul mesei, lângă soba de teracotă",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-2-img-0091",
      alt: "Două participante întind lutul cu sucitorul",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-1-img-0072",
      alt: "Masa lungă a atelierului, cu toți participanții aplecați peste lut",
      position: "50% 50%",
    },
  ] satisfies BandItem[],
} as const;
