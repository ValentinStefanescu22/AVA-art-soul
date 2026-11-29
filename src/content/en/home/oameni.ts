// English translation of src/content/ro/home/oameni.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.
import type { ImageKey } from "@/generated/images";

type BandItem = { image: ImageKey; alt: string; position: string };

export const OAMENI = {
  title: "What people say",
  gallery: "See the whole gallery",
  instagram: (handle: string) => `${handle} on Instagram`,
  carousel: "carousel",
  carouselLabel: "Testimonials",
  slide: "testimonial",
  slideLabel: (i: number, n: number) => `${i} of ${n}`,
  dot: (i: number) => `Testimonial ${i}`,
  prev: "Previous testimonial",
  next: "Next testimonial",
  stop: "Stop the motion",
  start: "Start the motion",
  bandTop: [
    {
      image: "galerie-pauza-1-img-0057",
      alt: "Two participants shape clay at a table with homemade cake, small pumpkins and tools",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-2-img-0129",
      alt: "The workshop table, everyone focused on their clay",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-1-img-0142",
      alt: "A participant carves a pattern into clay in warm lamplight",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-2-img-0191",
      alt: "Freshly shaped clay bowls on the table",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-2-img-0226",
      alt: "Participants painting their pieces at a table full of colours",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-2-img-0138",
      alt: "A participant smiles at the end of the table, by the tiled stove",
      position: "50% 50%",
    },
  ] satisfies BandItem[],
  bandBottom: [
    {
      image: "galerie-pauza-1-img-0128",
      alt: "Two participants shaping pots by the window",
      position: "50% 50%",
    },
    {
      image: "galerie-liceu-1-img-0965",
      alt: "The shelf of finished pieces: painted bowls and mugs",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-1-img-0065",
      alt: "The table from above: clay, cake, pumpkins and hands working a clay slab",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-1-img-0087",
      alt: "Participants working around the table, by the tiled stove",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-2-img-0091",
      alt: "Two participants rolling out clay",
      position: "50% 50%",
    },
    {
      image: "galerie-pauza-1-img-0072",
      alt: "The long workshop table, everyone leaning over their clay",
      position: "50% 50%",
    },
  ] satisfies BandItem[],
} as const;
