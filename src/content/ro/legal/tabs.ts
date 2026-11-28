import type { PageKey } from "@/lib/routes";

/** The strip of tabs across the five „Informații” pages (labels as on the canvas: „Înscriere”, not the footer's „Înscrieri”). */
export const LEGAL_TABS: readonly { page: PageKey; label: string }[] = [
  { page: "intrebariFrecvente", label: "Întrebări frecvente" },
  { page: "inscriere", label: "Înscriere, plată și anulare" },
  { page: "termeni", label: "Termeni și condiții" },
  { page: "confidentialitate", label: "Politica de confidențialitate" },
  { page: "cookies", label: "Cookies" },
];
// propus de Claude, aprobat de Vali (27 nov 2026) (aria-label of the tabs; not „Informații”: the footer column already has that name)
/** Words around the legal texts. `note`: shown under the title (empty in Romanian, the binding version). */
export const LEGAL_LABELS = {
  updated: "Ultima actualizare:",
  table: "Tabel:", // propus de Claude, aprobat de Vali (27 nov 2026) (screen readers)
  note: "",
};

export const TABS_LABEL = "Întrebări și reguli";
