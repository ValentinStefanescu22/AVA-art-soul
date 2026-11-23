import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { content } from "@/content";
import type { Locale } from "@/lib/i18n";
import { breadcrumbs } from "@/lib/jsonld";
import { href, type PageKey } from "@/lib/routes";
import s from "./breadcrumb.module.css";

/**
 * „Ce oferim › Ateliere de grup” at the top of a service page's hero (desktop; on phones the same way back lives in
 * the header pill). Light text: it always sits on a dark hero. The same trail goes to search engines as JSON-LD.
 */
export function Breadcrumb({ lang, page, label }: { lang: Locale; page: PageKey; label: string }) {
  const { LAYOUT_COPY } = content(lang).layout;
  return (
    <nav className={s.crumb} aria-label={LAYOUT_COPY.breadcrumb}>
      <ol>
        <li>
          <Link href={href(lang, "ceOferim")}>{LAYOUT_COPY.back}</Link>
        </li>
        <li aria-current="page">{label}</li>
      </ol>
      <JsonLd data={breadcrumbs(lang, page, label)} />
    </nav>
  );
}
