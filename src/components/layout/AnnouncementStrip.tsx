import { Arrow } from "@/components/icons";
import { content } from "@/content";
import { ATELIERE, atelierText, ticketId, type Atelier } from "@/content/ateliere";
import { dateParts, upcoming } from "@/lib/dates";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import s from "./strip.module.css";

/** „duminică, 6 decembrie, ora 17:00” (or „ora [ORA]” while the time isn't set). */
export function stripDate(w: Atelier, lang: Locale): string {
  const { HERO, PLACEHOLDER } = content(lang).homeHero;
  const d = dateParts(w.date, lang);
  return `${d.weekday}, ${d.day} ${d.month}, ${HERO.strip.at} ${w.time ?? PLACEHOLDER.time}`;
}

/**
 * The next group workshop, in a strip above the header on every page (Vali, 25 nov 2026). Its link goes straight to
 * that workshop's ticket on „Ateliere de grup” (the ticket lights up there, :target). A plain <a>, not next/link:
 * a client-side page change doesn't update :target. Hidden when nothing is scheduled.
 */
export function AnnouncementStrip({ lang }: { lang: Locale }) {
  const next = upcoming(ATELIERE)[0];
  if (!next) return null;
  const { HERO, PLACEHOLDER } = content(lang).homeHero;
  return (
    // aside: a landmark of its own, so screen readers can find or skip it (it sits outside header / main / footer)
    <aside className={s.strip} aria-label={HERO.strip.label}>
      <span className={s.live} aria-hidden="true" />
      <b>{HERO.strip.label}</b>
      <i aria-hidden="true">·</i>
      <span className={s.num}>{stripDate(next, lang)}</span>
      <i className={`${s.hide} ${s.hideNarrow}`} aria-hidden="true">
        ·
      </i>
      <span className={`${s.hide} ${s.hideNarrow}`}>{atelierText(next, lang).zone ?? PLACEHOLDER.zone}</span>
      <a href={`${href(lang, "ateliereDeGrup")}#${ticketId(next)}`}>
        {next.soldOut ? HERO.strip.soldOut : HERO.strip.signUp}
        <Arrow />
      </a>
    </aside>
  );
}
