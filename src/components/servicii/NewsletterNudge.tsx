"use client";

import { useEffect, useState } from "react";
import { OPEN_NEWSLETTER } from "@/components/home/PopupNewsletter";
import { Button } from "@/components/ui/Button";
import { liveSeats } from "@/lib/seats";

/**
 * „Află primul când apare un nou atelier”, under the tickets, only while every one of them is full: by the build
 * (`full`) or by the seats left live. It opens the newsletter pop-up of the page.
 */
export function NewsletterNudge({
  tickets,
  label,
  className,
}: {
  tickets: { id: string; full: boolean }[];
  label: string;
  className?: string;
}) {
  const [live, setLive] = useState<Record<string, number> | null>(null);
  useEffect(() => {
    let on = true;
    liveSeats().then((all) => on && setLive(all));
    return () => {
      on = false;
    };
  }, []);

  const allFull = tickets.every((t) => t.full || (live !== null && (live[t.id] ?? 0) === 0));
  if (!allFull) return null;
  return (
    <Button variant="accent" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_NEWSLETTER))}>
      {label}
    </Button>
  );
}
