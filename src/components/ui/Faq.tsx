import { Arrow } from "@/components/icons";
import { content } from "@/content";
import type { FaqItem } from "@/content/ro/faq";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import Link from "next/link";
import s from "./faq.module.css";

type Props = {
  lang: Locale;
  items: readonly FaqItem[];
  /** Shared by the page's <details>, so the browser keeps only one open (no JS). Unique per page. */
  name: string;
  /** Background and vertical padding: set by the page. */
  className?: string;
};

/** „Întrebări frecvente” as cards (Faq3Carduri on the canvas): the questions, first one open, and „Ai altă întrebare?”. */
export function Faq({ lang, items, name, className }: Props) {
  const { title, other } = content(lang).faq.FAQ_COMMON;
  return (
    <section className={[s.fq, className].filter(Boolean).join(" ")} id="intrebari" aria-labelledby="fq-h">
      <div className={s.wrap}>
        <div className={s.head} data-reveal="">
          <h2 id="fq-h">{title}</h2>
        </div>
        <div className={s.cards}>
          <div className={s.acc}>
            {items.map((item, i) => (
              <details key={item.q} name={name} open={i === 0} data-reveal="">
                <summary>
                  <span className={s.qq}>{item.q}</span>
                  <span className={s.ic} aria-hidden="true">
                    <svg viewBox="0 0 16 16">
                      <path d="M3 8H13" />
                      <path className={s.v} d="M8 3V13" />
                    </svg>
                  </span>
                </summary>
                <div className={s.ans}>
                  <p>
                    {item.a.map((part, k) =>
                      typeof part === "string" ? (
                        part
                      ) : (
                        <Link key={k} href={href(lang, part.page)}>
                          {part.text}
                        </Link>
                      ),
                    )}
                  </p>
                </div>
              </details>
            ))}
          </div>
          <aside className={s.other} aria-label={other.ask} data-reveal="">
            <p className={s.ask}>{other.ask}</p>
            <p className={s.reply}>{other.reply}</p>
            <div className={s.links}>
              <Link className={s.more} href={href(lang, "contact")}>
                {other.write} <Arrow className={s.ar} />
              </Link>
              <Link className={s.more} href={href(lang, "intrebariFrecvente")}>
                {other.all} <Arrow className={s.ar} />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
