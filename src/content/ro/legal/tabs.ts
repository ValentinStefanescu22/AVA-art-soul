import type { PageKey } from "@/lib/routes";

/** The strip of tabs across the five „Informații” pages (labels as on the canvas: „Înscriere”, not the footer's „Înscrieri”). */
export const LEGAL_TABS: readonly { page: PageKey; label: string }[] = [
  { page: "intrebariFrecvente", label: "Întrebări frecvente" },
  { page: "inscriere", label: "Înscriere, plată și anulare" },
  { page: "termeni", label: "Termeni și condiții" },
  { page: "confidentialitate", label: "Politica de confidențialitate" },
  { page: "cookies", label: "Cookies" },
];
// propus de Claude, de aprobat (aria-label of the tabs; not „Informații”: the footer column already has that name)
export const TABS_LABEL = "Întrebări și reguli";
