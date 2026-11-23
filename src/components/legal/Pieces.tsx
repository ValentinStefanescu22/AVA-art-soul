import Link from "next/link";
import { Fragment } from "react";
import { withTodos } from "@/components/ui/Todo";
import type { Piece } from "@/content/ro/legal/types";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";

/** Renders a list of pieces: text (with visible „[PLACEHOLDERS]”), bold, line breaks, links to pages and outside links. */
export function Pieces({ lang, parts }: { lang: Locale; parts: readonly Piece[] }) {
  return (
    <>
      {parts.map((x, i) => {
        if (typeof x === "string") return <Fragment key={i}>{withTodos(x)}</Fragment>;
        if ("br" in x) return <br key={i} />;
        if ("b" in x) return <b key={i}>{withTodos(x.b)}</b>;
        if ("page" in x)
          return (
            <Link key={i} href={href(lang, x.page)}>
              {x.text}
            </Link>
          );
        return (
          <a key={i} href={x.href} target="_blank" rel="noopener noreferrer">
            {x.text}
          </a>
        );
      })}
    </>
  );
}
