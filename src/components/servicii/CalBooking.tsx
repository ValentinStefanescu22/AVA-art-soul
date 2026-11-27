"use client";

import { useEffect, useRef, useState } from "react";
import { CAL_ORIGIN, CAL_USER, PARTY_MAX, bookedHref, calPage, partySlug, partyText, type PartyCopy } from "@/lib/cal";
import s from "./booking.module.css";

export type CalType = { name: string; meta: string; /** the event type's slug on cal.com */ cal: string };
export type CalCopy = { loading: string; frameTitle: string; fallback: string; fallbackLink: string };

type CalEvent = {
  detail: { data?: { startTime?: string; endTime?: string; status?: string; paymentRequired?: boolean } };
};
type CalFn = ((...args: unknown[]) => void) & { q: unknown[][]; ns: Record<string, CalFn>; loaded?: boolean };

/**
 * Cal.com's loader snippet, typed: calls wait in a queue until embed.js arrives, which then plays them (and, from then
 * on, runs new ones at once). Loading embed.js is the first call, so nothing is fetched before the calendar is needed.
 */
function cal(): CalFn {
  const w = window as unknown as { Cal?: CalFn };
  if (!w.Cal) {
    const C = ((...args: unknown[]) => {
      if (!C.loaded) {
        const script = document.createElement("script");
        script.src = `${CAL_ORIGIN}/embed/embed.js`;
        document.head.appendChild(script);
        C.loaded = true;
      }
      if (args[0] === "init" && typeof args[1] === "string") {
        const ns = args[1];
        const api = ((...a: unknown[]) => void api.q.push(a)) as CalFn;
        api.q = [];
        C.ns[ns] ??= api;
        C.ns[ns].q.push(args);
        C.q.push(["initNamespace", ns]);
        return;
      }
      C.q.push(args);
    }) as CalFn;
    C.q = [];
    C.ns = {};
    w.Cal = C;
  }
  return w.Cal;
}

/**
 * The session types (on top) and Alessia's calendar for the chosen one; or, with `party` (Dezvoltare prin artă), how
 * many adults and children are coming, which picks the type for that mix. The calendar loads when
 * the section comes near the screen, one Cal.com namespace per type, so switching back is instant. After booking,
 * Cal.com tells us and we go to „Programarea e făcută” (its own redirect is a paid feature).
 */
export function CalBooking({
  types,
  label,
  copy,
  doneHref,
  party,
}: {
  types: readonly CalType[];
  label: string;
  copy: CalCopy;
  /** /ro/programare-facuta */
  doneHref: string;
  party?: PartyCopy;
}) {
  const [sel, setSel] = useState(0);
  const [mix, setMix] = useState({ adults: 1, kids: 0 });
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState<Record<string, true>>({});
  const box = useRef<HTMLDivElement>(null);
  const started = useRef(new Set<string>());
  const slug = types[sel]!.cal;

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return; // jsdom; every browser we support has it (the link stays)
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = document.getElementById(`cal-${slug}`);
    if (!near || !el || started.current.has(slug)) return;
    started.current.add(slug);
    const C = cal();
    C("init", slug, { origin: CAL_ORIGIN });
    const ns = C.ns[slug]!;
    ns("inline", {
      elementOrSelector: el,
      calLink: `${CAL_USER}/${slug}`,
      config: { layout: "month_view", theme: "light" },
    });
    ns("ui", {
      theme: "light",
      layout: "month_view",
      cssVarsPerTheme: { light: { "cal-brand": "#9C472C", "cal-brand-text": "#FFFFFF" } },
    });
    ns("on", {
      action: "linkReady",
      callback: () => {
        el.querySelector("iframe")?.setAttribute("title", copy.frameTitle);
        setReady((r) => ({ ...r, [slug]: true }));
      },
    });
    ns("on", {
      action: "bookingSuccessfulV2",
      callback: (e: CalEvent) => {
        // A paid session (Stripe in Cal.com, 27 Nov 2026) reports the booking before it is paid: stay, so Cal.com shows
        // its payment step in the calendar; the booking is made, and confirmed by email, once paid.
        if (e.detail.data?.paymentRequired) return;
        location.assign(bookedHref(doneHref, slug, e.detail.data ?? {}));
      },
    });
  }, [near, slug, copy.frameTitle, doneHref]);

  return (
    <div className={s.box} ref={box}>
      {party ? (
        <Party
          copy={party}
          label={label}
          mix={mix}
          onChange={(m) => {
            setMix(m);
            setSel(
              Math.max(
                0,
                types.findIndex((t) => t.cal === partySlug(m.adults, m.kids)),
              ),
            );
          }}
        />
      ) : (
        <div className={s.types} role="group" aria-label={label}>
          {types.map((t, i) => (
            <button key={t.cal} type="button" aria-pressed={i === sel} onClick={() => setSel(i)}>
              <b>{t.name}</b>
              <span>{t.meta}</span>
            </button>
          ))}
        </div>
      )}
      <div className={s.cal}>
        {types.map((t) => (
          <div key={t.cal} id={`cal-${t.cal}`} className={s.frame} hidden={t.cal !== slug} />
        ))}
        {!ready[slug] && (
          <p className={s.loading} role="status">
            {copy.loading}
          </p>
        )}
        <p className={s.fallback}>
          {copy.fallback}{" "}
          <a href={calPage(slug)} target="_blank" rel="noopener">
            {copy.fallbackLink}
          </a>
        </p>
      </div>
    </div>
  );
}

type Mix = { adults: number; kids: number };

/**
 * Adults and children, − and + like a theatre booking: 1 to PARTY_MAX people in all, the total live. aria-disabled, not
 * disabled, at the limits: the button just pressed keeps the keyboard focus.
 */
function Party({
  copy: p,
  label,
  mix,
  onChange,
}: {
  copy: PartyCopy;
  label: string;
  mix: Mix;
  onChange: (m: Mix) => void;
}) {
  const total = mix.adults + mix.kids;
  const lei = mix.adults * p.adults.price + mix.kids * p.kids.price;
  return (
    <div className={s.party} role="group" aria-label={label}>
      {(["adults", "kids"] as const).map((k) => {
        const kind = p[k];
        const n = mix[k];
        return (
          <div className={s.row} key={k}>
            <p>
              <b>{kind.name}</b>
              <span>
                {kind.price} lei{kind.note && ` · ${kind.note}`}
              </span>
            </p>
            <div className={s.step}>
              <button
                type="button"
                aria-label={`${p.less}: ${kind.name}`}
                aria-disabled={n === 0 || total === 1}
                onClick={() => !(n === 0 || total === 1) && onChange({ ...mix, [k]: n - 1 })}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8H13" />
                </svg>
              </button>
              <span className={s.n}>{n}</span>
              <button
                type="button"
                aria-label={`${p.more}: ${kind.name}`}
                aria-disabled={total === PARTY_MAX}
                onClick={() => !(total === PARTY_MAX) && onChange({ ...mix, [k]: n + 1 })}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8H13M8 3V13" />
                </svg>
              </button>
            </div>
          </div>
        );
      })}
      <p className={s.sum} role="status">
        <span>{partyText(p, mix.adults, mix.kids)}</span>
        <b>{lei} lei</b>
      </p>
      <p className={s.max}>{p.max}</p>
    </div>
  );
}
