import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "@/components/icons";
import s from "./confirmare.module.css";

/** Title and lede on the left (plus `left`: the steps or the pill links), the ticket and its actions in `children`. */
export function Confirmare({
  title,
  lede,
  left,
  children,
}: {
  title: string;
  lede: string;
  left: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className={s.sec} aria-labelledby="conf-h">
      <div className={s.wrap}>
        <div className={s.stage}>
          <div>
            <h1 className={s.title} id="conf-h">
              {title}
            </h1>
            <p className={s.lead}>{lede}</p>
            {left}
          </div>
          <div>{children}</div>
        </div>
      </div>
    </section>
  );
}

export function Steps({ steps }: { steps: readonly { title: string; text: string }[] }) {
  return (
    <ol className={s.nx}>
      {steps.map((x) => (
        <li key={x.title}>
          <b>{x.title}</b>
          <span>{x.text}</span>
        </li>
      ))}
    </ol>
  );
}

export type TicketProps = {
  weekday: string;
  day: string;
  month: string;
  title: string;
  detail: ReactNode;
  who: ReactNode;
  stamp: string;
  /** The terracotta stamp (404) and the smaller day text („404”). */
  red?: boolean;
};

/** The paper ticket: date stub, title, details, round stamp. */
export function Ticket({ weekday, day, month, title, detail, who, stamp, red }: TicketProps) {
  return (
    <div className={s.tk}>
      <p className={s.stub}>
        <small>{weekday}</small>
        <b className={red ? s.sm : undefined}>{day}</b>
        <i>{month}</i>
      </p>
      <div className={s.bd}>
        <h2>{title}</h2>
        <p>{detail}</p>
        <p className={s.who}>{who}</p>
      </div>
      <span className={[s.stamp, red && s.red].filter(Boolean).join(" ")}>{stamp}</span>
    </div>
  );
}

export function Act({ children }: { children?: ReactNode }) {
  return <div className={s.act}>{children}</div>;
}

export function HomeLink({ href, label }: { href: string; label: string }) {
  return (
    <Link className={s.more} href={href}>
      {label} <Arrow />
    </Link>
  );
}
