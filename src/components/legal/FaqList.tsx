import Link from "next/link";
import { LegalShell } from "./LegalShell";
import { Pieces } from "./Pieces";
import { content } from "@/content";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import s from "./faq-list.module.css";

/** „Întrebări frecvente” (canvas Faq2Lista): categories with counts on the left, every question as an accordion on the right. */
export function FaqList({ lang }: { lang: Locale }) {
  const { FAQ_CATEGORIES, FAQ_PAGE } = content(lang).intrebariFrecvente;
  return (
    <LegalShell lang={lang} current="intrebariFrecvente" title={FAQ_PAGE.title}>
      <p className={s.lede}>{FAQ_PAGE.lede}</p>
      <div className={s.stage}>
        <nav className={s.side} aria-label={FAQ_PAGE.categories}>
          <ol>
            {FAQ_CATEGORIES.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`}>
                  {c.label}
                  <small>{c.items.length}</small>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div>
          {FAQ_CATEGORIES.map((c) => (
            <section key={c.id} className={s.cat} id={c.id} aria-labelledby={`${c.id}-h`} data-reveal="">
              <h2 id={`${c.id}-h`}>{c.label}</h2>
              {c.items.map((item) => (
                <details key={item.q} name={c.id} className={s.q}>
                  <summary>
                    <span>{item.q}</span>
                    <span className={s.ic} aria-hidden="true">
                      <svg viewBox="0 0 16 16">
                        <path d="M3 8H13" />
                        <path className={s.v} d="M8 3V13" />
                      </svg>
                    </span>
                  </summary>
                  <div className={s.a}>
                    <p>
                      <Pieces lang={lang} parts={item.a} />
                    </p>
                  </div>
                </details>
              ))}
            </section>
          ))}
          <div className={s.ask} data-reveal="">
            <p>
              {FAQ_PAGE.ask.ask}
              <small>{FAQ_PAGE.ask.reply}</small>
            </p>
            <Link href={href(lang, "contact")}>{FAQ_PAGE.ask.write}</Link>
          </div>
        </div>
      </div>
    </LegalShell>
  );
}
