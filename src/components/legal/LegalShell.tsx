import type { ReactNode } from "react";
import { content } from "@/content";
import type { Locale } from "@/lib/i18n";
import type { PageKey } from "@/lib/routes";
import { LegalTabs } from "./LegalTabs";
import s from "./legal-shell.module.css";

type Props = { lang: Locale; current: PageKey; title: string; children: ReactNode };

/** What the five „Informații” pages share: the page background, the tabs strip and the h1. */
export function LegalShell({ lang, current, title, children }: Props) {
  const { LEGAL_TABS, TABS_LABEL } = content(lang).legalTabs;
  return (
    <section className={s.page} aria-labelledby="gh-h">
      <div className={s.wrap}>
        <LegalTabs lang={lang} current={current} tabs={LEGAL_TABS} label={TABS_LABEL} />
        <h1 id="gh-h">{title}</h1>
        {children}
      </div>
    </section>
  );
}
