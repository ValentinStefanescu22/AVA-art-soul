"use client";

import { usePathname } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/i18n";
import s from "./lang-switch.module.css";

/** "/ro/ce-oferim" → "/en/ce-oferim": the same page in the other language (slugs are the same in both). */
export function inLanguage(pathname: string, lang: Locale): string {
  const rest = pathname.replace(/^\/(ro|en)(?=\/|$)/, "");
  return `/${lang}${rest}`;
}

/**
 * RO / EN (Header 1 on the canvas: a segmented pill; in the footer, the current one ringed). A plain <a>, not
 * next/link: each language is its own document (<html lang>), so the switch is a full page load.
 */
export function LangSwitch({ lang, label, variant }: { lang: Locale; label: string; variant: "pill" | "ring" }) {
  const pathname = usePathname() ?? `/${lang}`;
  return (
    <div className={`${s.seg} ${s[variant]}`} role="group" aria-label={label}>
      {LOCALES.map((l) => (
        <a key={l} href={inLanguage(pathname, l)} lang={l} hrefLang={l} aria-current={l === lang ? "true" : undefined}>
          <span>{l.toUpperCase()}</span>
        </a>
      ))}
    </div>
  );
}
