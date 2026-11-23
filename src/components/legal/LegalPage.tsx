import { withTodos } from "@/components/ui/Todo";
import { content } from "@/content";
import type { LegalDoc } from "@/content/ro/legal/types";
import type { Locale } from "@/lib/i18n";
import { LegalShell } from "./LegalShell";
import { Pieces } from "./Pieces";
import s from "./legal-page.module.css";

/** A legal text (canvas „Legal… 4”: tabs, title, last update, sections; no „Pe scurt”). */
export function LegalPage({ lang, doc }: { lang: Locale; doc: LegalDoc }) {
  const L = content(lang).legalTabs.LEGAL_LABELS;
  return (
    <LegalShell lang={lang} current={doc.page} title={doc.h1}>
      <p className={s.upd}>
        {L.updated} {withTodos(doc.updated)}
      </p>
      {L.note && <p className={s.note}>{L.note}</p>}
      <article className={s.art}>
        {doc.sections.map((sec) => (
          <section key={sec.id} className={s.s} id={sec.id} aria-labelledby={`${sec.id}-h`} data-reveal="">
            <h2 id={`${sec.id}-h`}>{sec.h2}</h2>
            {sec.blocks.map((b, i) => {
              if ("p" in b)
                return (
                  <p key={i}>
                    <Pieces lang={lang} parts={b.p} />
                  </p>
                );
              if ("ul" in b)
                return (
                  <ul key={i}>
                    {b.ul.map((li, k) => (
                      <li key={k}>
                        <Pieces lang={lang} parts={li} />
                      </li>
                    ))}
                  </ul>
                );
              return (
                <div key={i} className={s.tw} tabIndex={0} role="region" aria-label={`${L.table} ${sec.h2}`}>
                  <table>
                    <thead>
                      <tr>
                        {b.table.head.map((h) => (
                          <th key={h} scope="col">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.table.rows.map((row, r) => (
                        <tr key={r}>
                          {row.map((cell, c) => (
                            <td key={c} data-l={b.table.head[c]}>
                              <Pieces lang={lang} parts={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </section>
        ))}
      </article>
    </LegalShell>
  );
}
