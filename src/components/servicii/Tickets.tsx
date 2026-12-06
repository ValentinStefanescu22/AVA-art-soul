import type { CSSProperties } from "react";
import { Todo } from "@/components/ui/Todo";
import { content } from "@/content";
import { ATELIERE, atelierText, ticketId } from "@/content/ateliere";
import { dateParts, thisMonthOn, todayInBucharest } from "@/lib/dates";
import { LANG_TAG, type Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { NewsletterNudge } from "./NewsletterNudge";
import { TicketActions } from "./TicketActions";
import s from "./tickets.module.css";

/**
 * The string of lights on a Christmas ticket (GrupCraciun2Beculete): 17 bulbs hanging along the curve
 * M0 0 Q50 40 100 0, each tilted with the wire, in the brand's warm colours, twinkling out of step.
 */
const BULBS = Array.from({ length: 17 }, (_, i) => {
  const t = (i + 0.5) / 17;
  return {
    left: `${(t * 100).toFixed(2)}%`,
    top: `${(80 * t * (1 - t) + 1).toFixed(1)}px`,
    rotate: `${Math.round(36 * (0.5 - t))}deg`,
    "--c": ["#B4583A", "#E2A65F", "#6F7B5C", "#C07A4E", "#E2A65F"][i % 5],
    "--dl": `${((i * 2.59) % 4.07).toFixed(2)}s`,
  } as CSSProperties;
});

/**
 * „Atelierele care urmează”: every upcoming group workshop as a ticket (date stub, details, sign-up). A full one keeps
 * its „Sold out” stamp and, instead of a button, links to the next workshop that still has seats (DESIGN.md).
 * This month's past workshops stay, full, until the month is over (thisMonthOn); when every ticket is full, a button
 * under them opens the newsletter pop-up (NewsletterNudge). The actions (TicketActions) ask the payment Worker for the seats left:
 * „Sold out” as they run out, and paying by bank transfer next to the card (E8). No Stripe link yet → Contact.
 */
export function Tickets({ lang, className }: { lang: Locale; className?: string }) {
  const { GRUP_TICKETS: C, GRUP_TRANSFER: T } = content(lang).serviciiAteliereDeGrup;
  const { LEGAL } = content(lang).layout;
  const today = todayInBucharest();
  // a past workshop can't be booked any more: it shows as full, like a sold-out one
  const list = thisMonthOn(ATELIERE, today).map((a) => ({ ...a, soldOut: a.soldOut || a.date < today }));
  const nextFree = (from: number) => list.slice(from + 1).find((a) => !a.soldOut);
  return (
    <section className={[s.ga, className].filter(Boolean).join(" ")} id="ateliere" aria-labelledby="ga-h">
      <div className={s.wrap}>
        <h2 id="ga-h" data-reveal="">
          {C.title}
        </h2>
        {list.length === 0 ? (
          <p className={s.none} data-reveal="">
            {C.none}
          </p>
        ) : (
          <ul>
            {list.map((a, i) => {
              const d = dateParts(a.date, lang);
              const t = atelierText(a, lang);
              const next = nextFree(i);
              return (
                <li
                  key={a.id}
                  id={ticketId(a)}
                  className={[a.soldOut && s.sold, a.garland && s.xmas].filter(Boolean).join(" ")}
                  data-reveal=""
                >
                  <article className={s.card} aria-labelledby={`${ticketId(a)}-t`}>
                    <p className={s.stub}>
                      <span className={s.wd}>{d.weekday}</span>
                      <b>{d.day}</b>
                      <span className={s.mo}>{d.month}</span>
                      <span className={s.pr}>{C.lei(a.priceLei)}</span>
                    </p>
                    <div className={s.bd}>
                      <div>
                        <h3 className={s.t} id={`${ticketId(a)}-t`}>
                          {t.title}
                        </h3>
                        <p className={s.w}>
                          {a.time ? C.time(a.time) : <Todo>{C.timeTodo}</Todo>} · {t.zone ?? <Todo>{C.zoneTodo}</Todo>}
                        </p>
                        <p className={s.d}>{t.description}</p>
                      </div>
                      <TicketActions
                        workshopId={a.id}
                        title={t.title}
                        cardHref={a.stripe?.url}
                        contactHref={href(lang, "contact")}
                        soldOut={a.soldOut}
                        nextHref={next && `#${ticketId(next)}`}
                        copy={{
                          signUp: C.signUp,
                          payCard: C.payCard,
                          soldOut: C.soldOut,
                          nextOne: C.nextOne,
                          transfer: T,
                        }}
                        termsHref={href(lang, "inscriere")}
                        bank={{ beneficiary: LEGAL.company, name: LEGAL.bank.name, iban: LEGAL.bank.iban }}
                        dateTag={LANG_TAG[lang].og.replace("_", "-")}
                      />
                    </div>
                    {a.garland && (
                      <span className={s.fx} aria-hidden="true">
                        <svg viewBox="0 0 100 40" preserveAspectRatio="none">
                          <path d="M0 0Q50 40 100 0" />
                        </svg>
                        {BULBS.map((style, k) => (
                          <i key={k} style={style} />
                        ))}
                      </span>
                    )}
                  </article>
                </li>
              );
            })}
          </ul>
        )}
        <NewsletterNudge
          tickets={list.map((a) => ({ id: a.id, full: a.soldOut }))}
          label={C.notify}
          className={s.nudge}
        />
      </div>
    </section>
  );
}
