// Every text of the site, by language. Pages and components take their texts from here, in the language of the page:
//   const { CONTACT_PAGE } = content(lang).contact;
// src/content/ro/** is the original; src/content/en/** has the same files with the same exports (Claude translates,
// Alessia checks). TypeScript checks that every English module has the same shape as the Romanian one, so a text can't
// be missing in one language. Client components never import this file: they get their texts as props (server-side).
import type { Locale } from "@/lib/i18n";

import * as ro_ceOferim from "./ro/ce-oferim";
import * as ro_confirmare from "./ro/confirmare";
import * as ro_contact from "./ro/contact";
import * as ro_despreNoi from "./ro/despre-noi";
import * as ro_evenimente from "./ro/evenimente";
import * as ro_faq from "./ro/faq";
import * as ro_galerie from "./ro/galerie";
import * as ro_homeCeOferim from "./ro/home/ce-oferim";
import * as ro_homeCoperta from "./ro/home/coperta";
import * as ro_homeFaq from "./ro/home/faq";
import * as ro_homeHero from "./ro/home/hero";
import * as ro_homeOameni from "./ro/home/oameni";
import * as ro_homePopup from "./ro/home/popup";
import * as ro_homeUrmatorulAtelier from "./ro/home/urmatorul-atelier";
import * as ro_intrebariFrecvente from "./ro/intrebari-frecvente";
import * as ro_layout from "./ro/layout";
import * as ro_legalConfidentialitate from "./ro/legal/confidentialitate";
import * as ro_legalCookies from "./ro/legal/cookies";
import * as ro_legalInscriere from "./ro/legal/inscriere";
import * as ro_legalTabs from "./ro/legal/tabs";
import * as ro_legalTermeni from "./ro/legal/termeni";
import * as ro_legalTypes from "./ro/legal/types";
import * as ro_serviciiAtelierPrivat from "./ro/servicii/atelier-privat";
import * as ro_serviciiAteliereDeGrup from "./ro/servicii/ateliere-de-grup";
import * as ro_serviciiConsiliere from "./ro/servicii/consiliere";
import * as ro_serviciiPentruCompanii from "./ro/servicii/pentru-companii";
import * as ro_serviciiRetreaturi from "./ro/servicii/retreaturi";
import * as ro_serviciiScoliSiCopii from "./ro/servicii/scoli-si-copii";

import * as en_ceOferim from "./en/ce-oferim";
import * as en_confirmare from "./en/confirmare";
import * as en_contact from "./en/contact";
import * as en_despreNoi from "./en/despre-noi";
import * as en_evenimente from "./en/evenimente";
import * as en_faq from "./en/faq";
import * as en_galerie from "./en/galerie";
import * as en_homeCeOferim from "./en/home/ce-oferim";
import * as en_homeCoperta from "./en/home/coperta";
import * as en_homeFaq from "./en/home/faq";
import * as en_homeHero from "./en/home/hero";
import * as en_homeOameni from "./en/home/oameni";
import * as en_homePopup from "./en/home/popup";
import * as en_homeUrmatorulAtelier from "./en/home/urmatorul-atelier";
import * as en_intrebariFrecvente from "./en/intrebari-frecvente";
import * as en_layout from "./en/layout";
import * as en_legalConfidentialitate from "./en/legal/confidentialitate";
import * as en_legalCookies from "./en/legal/cookies";
import * as en_legalInscriere from "./en/legal/inscriere";
import * as en_legalTabs from "./en/legal/tabs";
import * as en_legalTermeni from "./en/legal/termeni";
import * as en_legalTypes from "./en/legal/types";
import * as en_serviciiAtelierPrivat from "./en/servicii/atelier-privat";
import * as en_serviciiAteliereDeGrup from "./en/servicii/ateliere-de-grup";
import * as en_serviciiConsiliere from "./en/servicii/consiliere";
import * as en_serviciiPentruCompanii from "./en/servicii/pentru-companii";
import * as en_serviciiRetreaturi from "./en/servicii/retreaturi";
import * as en_serviciiScoliSiCopii from "./en/servicii/scoli-si-copii";

const ro = {
  ceOferim: ro_ceOferim,
  confirmare: ro_confirmare,
  contact: ro_contact,
  despreNoi: ro_despreNoi,
  evenimente: ro_evenimente,
  faq: ro_faq,
  galerie: ro_galerie,
  homeCeOferim: ro_homeCeOferim,
  homeCoperta: ro_homeCoperta,
  homeFaq: ro_homeFaq,
  homeHero: ro_homeHero,
  homeOameni: ro_homeOameni,
  homePopup: ro_homePopup,
  homeUrmatorulAtelier: ro_homeUrmatorulAtelier,
  intrebariFrecvente: ro_intrebariFrecvente,
  layout: ro_layout,
  legalConfidentialitate: ro_legalConfidentialitate,
  legalCookies: ro_legalCookies,
  legalInscriere: ro_legalInscriere,
  legalTabs: ro_legalTabs,
  legalTermeni: ro_legalTermeni,
  legalTypes: ro_legalTypes,
  serviciiAtelierPrivat: ro_serviciiAtelierPrivat,
  serviciiAteliereDeGrup: ro_serviciiAteliereDeGrup,
  serviciiConsiliere: ro_serviciiConsiliere,
  serviciiPentruCompanii: ro_serviciiPentruCompanii,
  serviciiRetreaturi: ro_serviciiRetreaturi,
  serviciiScoliSiCopii: ro_serviciiScoliSiCopii,
};

/** The same structure with every text widened to `string`: what a translation must provide. */
export type Shape<T> = T extends string
  ? string
  : T extends number | boolean | null | undefined
    ? T
    : T extends (...args: infer A) => infer R
      ? (...args: A) => Shape<R>
      : T extends readonly (infer U)[]
        ? readonly Shape<U>[]
        : { readonly [K in keyof T]: Shape<T[K]> };

export type Content = typeof ro;

const en: Shape<Content> = {
  ceOferim: en_ceOferim,
  confirmare: en_confirmare,
  contact: en_contact,
  despreNoi: en_despreNoi,
  evenimente: en_evenimente,
  faq: en_faq,
  galerie: en_galerie,
  homeCeOferim: en_homeCeOferim,
  homeCoperta: en_homeCoperta,
  homeFaq: en_homeFaq,
  homeHero: en_homeHero,
  homeOameni: en_homeOameni,
  homePopup: en_homePopup,
  homeUrmatorulAtelier: en_homeUrmatorulAtelier,
  intrebariFrecvente: en_intrebariFrecvente,
  layout: en_layout,
  legalConfidentialitate: en_legalConfidentialitate,
  legalCookies: en_legalCookies,
  legalInscriere: en_legalInscriere,
  legalTabs: en_legalTabs,
  legalTermeni: en_legalTermeni,
  legalTypes: en_legalTypes,
  serviciiAtelierPrivat: en_serviciiAtelierPrivat,
  serviciiAteliereDeGrup: en_serviciiAteliereDeGrup,
  serviciiConsiliere: en_serviciiConsiliere,
  serviciiPentruCompanii: en_serviciiPentruCompanii,
  serviciiRetreaturi: en_serviciiRetreaturi,
  serviciiScoliSiCopii: en_serviciiScoliSiCopii,
};

/** The texts of a language. English is checked against Romanian's shape above; its page links come from Romanian. */
export const CONTENT: Record<Locale, Content> = { ro, en: en as Content };

export function content(lang: Locale): Content {
  return CONTENT[lang];
}
