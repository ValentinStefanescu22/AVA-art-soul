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
      image: "atelier-hero",
      alt: "The October workshop: eight people around a table with clay, tea and cake",
      position: "50% 55%",
    },
    {
      image: "placeholder-pictat",
      alt: "A woman painting a ceramic bowl (temporary photo)",
      position: "40% 50%",
    },
    {
      image: "placeholder-consiliere",
      alt: "Two people sitting at a table, each holding a mug (temporary photo)",
      position: "50% 50%",
    },
    {
      image: "placeholder-piese",
      alt: "Fired ceramic bowls in different colours (temporary photo)",
      position: "50% 40%",
    },
    {
      image: "servicii-companii",
      alt: "Two participants passing a clay bowl from hand to hand at the October workshop",
      position: "40% 50%",
    },
    {
      image: "placeholder-copii",
      alt: "A child smiling, holding a clay bowl (temporary photo)",
      position: "60% 35%",
    },
  ] satisfies BandItem[],
  bandBottom: [
    {
      image: "placeholder-privat",
      alt: "Hands shaping a clay bowl (temporary photo)",
      position: "50% 40%",
    },
    {
      image: "placeholder-grup",
      alt: "A group working with clay in a ceramics workshop (temporary photo)",
      position: "50% 45%",
    },
    {
      image: "servicii-grup",
      alt: "The October workshop table seen from above, with clay, mugs and brushes",
      position: "50% 50%",
    },
    {
      image: "placeholder-companii",
      alt: "Hands passing a clay bowl from one to another (temporary photo)",
      position: "50% 45%",
    },
    {
      image: "placeholder-retreat",
      alt: "A wooden cabin in a pine forest (temporary photo)",
      position: "50% 60%",
    },
    {
      image: "placeholder-pictat",
      alt: "A woman painting a ceramic bowl (temporary photo)",
      position: "40% 50%",
    },
  ] satisfies BandItem[],
} as const;
