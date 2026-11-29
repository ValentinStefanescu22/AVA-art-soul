import type { ReactNode } from "react";
import { Arrow } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { withTodos } from "@/components/ui/Todo";
import type { Locale } from "@/lib/i18n";
import { targetHref, type LinkTarget } from "@/lib/routes";
import Link from "next/link";
import s from "./how.module.css";

/** A detail's text; `[LIKE THIS]` pieces are still missing and show as visible placeholders. */
export type HowCopy = {
  how: string;
  details: readonly { term: string; text: string }[];
  /** The dark card under the details. */
  card: {
    title: string;
    text: string;
    /**
     * accent: the page's main action (green, „Programează discuția”); cream: a secondary one („Scrie-ne”);
     * more: a text link with an arrow („Povestea mea”).
     */
    action: { label: string; kind: "accent" | "cream" | "more"; to: LinkTarget };
    /** Alessia's round portrait at the start of the card („Cine facilitează”). */
    portrait?: { alt: string };
  };
};

/**
 * „Cum funcționează” on every service page (GrupDetalii on the canvas): one line, four details in columns, and a dark
 * card with an action. `children` go between the details and the card (Pentru companii's placeholders) or after it
 * (`after`: the counselling page's „Consiliere sau psihoterapie?”).
 */
export function HowItWorks({
  lang,
  copy,
  className,
  children,
  after,
}: {
  lang: Locale;
  copy: HowCopy;
  className?: string;
  children?: ReactNode;
  after?: ReactNode;
}) {
  const { how, details, card } = copy;
  const { action } = card;
  const target = targetHref(lang, action.to);
  return (
    <section className={[s.gd, className].filter(Boolean).join(" ")} aria-labelledby="gd-h">
      <div className={s.wrap}>
        <h2 id="gd-h" data-reveal="">
          Cum funcționează
        </h2>
        <p className={s.how} data-reveal="">
          {how}
        </p>
        <dl>
          {details.map((d) => (
            <div key={d.term} data-reveal="">
              <dt>{d.term}</dt>
              <dd>{withTodos(d.text)}</dd>
            </div>
          ))}
        </dl>
        {children}
        <aside className={`${s.co} ${card.portrait ? s.withPt : ""}`} aria-label={card.title} data-reveal="">
          {card.portrait && (
            <div className={s.pt}>
              <Picture image="alessia-stamp" alt={card.portrait.alt} sizes="96px" />
            </div>
          )}
          <div>
            <p className={s.q}>{card.title}</p>
            <p>{card.text}</p>
          </div>
          {action.kind === "more" ? (
            <Link className={s.more} href={target}>
              {action.label} <Arrow className={s.ar} />
            </Link>
          ) : (
            <Button variant={action.kind === "accent" ? "accentOnDark" : "cream"} href={target}>
              {action.label}
            </Button>
          )}
        </aside>
        {after}
      </div>
    </section>
  );
}
