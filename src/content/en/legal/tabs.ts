// English translation of src/content/ro/legal/tabs.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.
import type { PageKey } from "@/lib/routes";

export const LEGAL_TABS: readonly { page: PageKey; label: string }[] = [
  { page: "intrebariFrecvente", label: "FAQ" },
  { page: "inscriere", label: "Registration, payment and cancellation" },
  { page: "termeni", label: "Terms and conditions" },
  { page: "confidentialitate", label: "Privacy policy" },
  { page: "cookies", label: "Cookies" },
];
// propus de Claude, aprobat de Vali (27 nov 2026) (aria-label of the tabs)
export const LEGAL_LABELS = {
  updated: "Last updated:",
  table: "Table:",
  // CLAUDE.md, „Bilingv”: the English legal pages say the Romanian version is the binding one.
  note: "This is an English translation, for your convenience. The Romanian version of this page is the legally binding one.",
};

export const TABS_LABEL = "Questions and rules";
