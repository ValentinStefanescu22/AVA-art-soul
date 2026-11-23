"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { withTodos } from "@/components/ui/Todo";
import type { MULTUMIM } from "@/content/ro/confirmare";
import { buildIcs } from "@/lib/ics";
import { Act, Ticket } from "./Confirmare";
import s from "./confirmare.module.css";

/** The texts the ticket needs beyond the workshop (plain strings: they cross from the server to the browser). */
export type MultumimCopy = Pick<typeof MULTUMIM, "generic" | "stamp" | "addToCalendar">;

/** One upcoming workshop, already formatted on the server in the page's language (no dates or ateliere here). */
export type MultumimWorkshop = {
  id: string;
  weekday: string;
  day: string;
  month: string;
  title: string;
  /** „ora 16:00 · Adresa exactă e în email” ([ORA] while the time isn't set) */
  detail: string;
  /** „1 loc · 200 lei · plătit” */
  who: string;
  /** „HH:MM”, or null while undecided. */
  time: string | null;
  /** YYYY-MM-DD */
  date: string;
  durationHours: number;
  /** Where, for the calendar file: the area, or the city while it isn't known. */
  location: string;
};

/** The calendar file is made in the browser: a Blob, an object URL and a download link. */
function download(w: MultumimWorkshop & { time: string }) {
  const ics = buildIcs({
    uid: w.id,
    title: w.title,
    date: w.date,
    time: w.time,
    durationHours: w.durationHours,
    location: w.location,
  });
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${w.id}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * The ticket for the workshop just paid for. Stripe redirects to /multumim?atelier=<id> (E8); the static HTML has the
 * generic ticket and, after mount, the id in the address picks the real one. Without a known id: generic, no calendar.
 */
export function MultumimAside({
  workshops,
  copy: C,
  children,
}: {
  workshops: MultumimWorkshop[];
  copy: MultumimCopy;
  children: ReactNode;
}) {
  // null on the server and during hydration (the generic ticket), then the id from the address.
  const id = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(location.search).get("atelier"),
    () => null,
  );
  const w = workshops.find((x) => x.id === id);
  const g = C.generic;
  return (
    <>
      <Ticket
        weekday={w?.weekday ?? g.weekday}
        day={w?.day ?? g.day}
        month={w?.month ?? g.month}
        title={w?.title ?? g.title}
        detail={w ? withTodos(w.detail) : g.detail}
        who={w ? w.who : g.who}
        stamp={C.stamp}
      />
      <Act>
        {w?.time && (
          <Button variant="accent" className={s.cal} onClick={() => download({ ...w, time: w.time! })}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="4" y="5.5" width="16" height="14" rx="2.5" />
              <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M12 13v4M10 15h4" />
            </svg>
            {C.addToCalendar}
          </Button>
        )}
        {children}
      </Act>
    </>
  );
}
