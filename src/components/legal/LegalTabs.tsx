"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import { href, type PageKey } from "@/lib/routes";
import s from "./legal-tabs.module.css";

type Props = { lang: Locale; current: PageKey; tabs: readonly { page: PageKey; label: string }[]; label: string };

/** The strip of tabs across the „Informații” pages (apple.com/legal style); scrolls sideways on phones, current tab in view. */
export function LegalTabs({ lang, current, tabs, label }: Props) {
  const ul = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const list = ul.current;
    const cur = list?.querySelector<HTMLElement>("[aria-current]");
    if (list && cur && list.scrollWidth > list.clientWidth) list.scrollLeft = (cur.parentElement?.offsetLeft ?? 0) - 20;
  }, []);
  return (
    <nav aria-label={label}>
      <ul className={s.tabs} ref={ul}>
        {tabs.map((t) => (
          <li key={t.page}>
            <Link href={href(lang, t.page)} aria-current={t.page === current ? "page" : undefined}>
              {t.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
