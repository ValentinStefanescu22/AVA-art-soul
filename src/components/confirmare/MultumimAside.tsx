"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { withTodos } from "@/components/ui/Todo";
import { MULTUMIM as C } from "@/content/ro/confirmare";
import { buildIcs } from "@/lib/ics";
import { Act, Ticket } from "./Confirmare";
import s from "./confirmare.module.css";

/** One upcoming workshop, already formatted on the server (this file must not import dates or ateliere). */
export type MultumimWorkshop = {
  id: string;
  weekday: string;
  day: string;
  month: string;
  title: string;
  /** „200 lei” */
  price: string;
  /** „HH:MM”, or null while undecided. */
  time: string | null;
  /** YYYY-MM-DD */
  date: string;
  durationHours: number;
  zone: string | null;
};

/** The calendar file is made in the browser: a Blob, an object URL and a download link. */
function download(w: MultumimWorkshop & { time: string }) {
  const ics = buildIcs({
    uid: w.id,
    title: w.title,
    date: w.date,
    time: w.time,
    durationHours: w.durationHours,
    location: w.zone ?? "București",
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
export function MultumimAside({ workshops, children }: { workshops: MultumimWorkshop[]; children: ReactNode }) {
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
        detail={w ? withTodos(`${w.time ? `ora ${w.time}` : C.timeTodo} · ${C.addressInEmail}`) : g.detail}
        who={w ? C.paid(w.price) : g.who}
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
