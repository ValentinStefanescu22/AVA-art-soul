"use client";

import { useEffect, useState } from "react";
import { liveSeats, seatsText, type SeatsCopy } from "@/lib/seats";

/** A workshop's seats left, live (it may help someone decide). Shows `initial` until the Worker answers. */
export function LiveSeats({ workshopId, initial, copy }: { workshopId: string; initial: string; copy: SeatsCopy }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    let on = true;
    liveSeats().then((all) => on && all && setLeft(all[workshopId] ?? 0));
    return () => {
      on = false;
    };
  }, [workshopId]);
  return <>{left === null ? initial : seatsText(left, copy)}</>;
}
