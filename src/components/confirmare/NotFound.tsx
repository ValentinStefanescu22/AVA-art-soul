import { content } from "@/content";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import Link from "next/link";
import { Act, Confirmare, Ticket } from "./Confirmare";
import s from "./confirmare.module.css";

/** The 404 page („Pagina asta s-a crăpat la ardere.”): the pill links on the left, the cracked-pot ticket on the right. */
export function NotFound({ lang }: { lang: Locale }) {
  const C = content(lang).confirmare.NOT_FOUND;
  return (
    <Confirmare
      title={C.title}
      lede={C.lede}
      left={
        <ul className={s.go}>
          {C.links.map((l) => (
            <li key={l.page}>
              <Link href={href(lang, l.page)}>{l.label}</Link>
            </li>
          ))}
        </ul>
      }
    >
      <Ticket {...C.ticket} stamp={C.stamp} red />
      <Act />
    </Confirmare>
  );
}
