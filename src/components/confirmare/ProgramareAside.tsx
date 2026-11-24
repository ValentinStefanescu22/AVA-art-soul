"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import type { PROGRAMARE } from "@/content/ro/confirmare";
import { Act, Ticket } from "./Confirmare";

export type ProgramareCopy = Pick<typeof PROGRAMARE, "generic" | "stamp" | "pendingStamp" | "detail" | "pending">;

const query = () => location.search;

/**
 * The ticket for the session just booked. After booking, the calendar (CalBooking) comes here with
 * ?serviciu=<slug>&start=<ISO>&end=<ISO>[&stare=asteapta]; the static HTML has the generic ticket, and after mount the
 * address fills in the service, day and hour. Only a known service is shown, so the address can't put any text here.
 */
export function ProgramareAside({
  services,
  copy: C,
  dateTag,
  children,
}: {
  /** slug → the service's name, in the page's language */
  services: Record<string, string>;
  copy: ProgramareCopy;
  /** „ro-RO”, „en-GB” */
  dateTag: string;
  children: ReactNode;
}) {
  // "" on the server and during hydration (the generic ticket), then the query string.
  const q = new URLSearchParams(
    useSyncExternalStore(
      () => () => {},
      query,
      () => "",
    ),
  );
  const slug = q.get("serviciu") ?? "";
  const title = Object.hasOwn(services, slug) ? services[slug] : undefined; // not "constructor" & co.
  const start = new Date(q.get("start") ?? "");
  const end = new Date(q.get("end") ?? "");
  const known = title !== undefined && !Number.isNaN(start.getTime());
  const pending = q.get("stare") === "asteapta";
  const g = C.generic;
  const f = (o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(dateTag, { timeZone: "Europe/Bucharest", ...o }).format(start);
  const minutes = Math.round((end.getTime() - start.getTime()) / 60000);
  return (
    <>
      <Ticket
        weekday={known ? f({ weekday: "long" }) : g.weekday}
        day={known ? f({ day: "numeric" }) : g.day}
        month={known ? f({ month: "long" }) : g.month}
        title={title ?? g.title}
        detail={
          known && minutes > 0
            ? C.detail
                .replace("{ora}", f({ hour: "2-digit", minute: "2-digit", hourCycle: "h23" }))
                .replace("{min}", String(minutes))
            : g.detail
        }
        who={pending ? C.pending : g.who}
        stamp={pending ? C.pendingStamp : C.stamp}
      />
      <Act>{children}</Act>
    </>
  );
}
