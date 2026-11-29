"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Picture } from "@/components/ui/Picture";
import type { CE_OFERIM } from "@/content/ro/home/ce-oferim";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import s from "./ce-oferim.module.css";

/**
 * Horizontal accordion of photo panels. Client component only because hover / focus / click
 * pick the open panel (`data-a`); every panel is a real link, so it works without the accordion too.
 * On a touch screen there is no hover: the first tap opens a panel, a tap on the open one follows its link
 * (Vali, 29 nov 2026). A mouse and the keyboard work as before (hover or focus opens, click or Enter follows).
 * The texts come in as a prop from the (server) page, not as an import: the content module works out the prices from
 * src/content/ateliere.ts with Intl date formatters, which would otherwise ship to the phone and run at load
 * (Lighthouse, total blocking time, 23 nov 2026).
 */
export function CeOferim({ lang, copy, className }: { lang: Locale; copy: typeof CE_OFERIM; className?: string }) {
  const [active, setActive] = useState(0);
  /** The panel a touch just landed on while closed: its click only opens it. Read before focus moves `active`. */
  const opening = useRef<number | null>(null);
  return (
    <section className={[s.cf, className].filter(Boolean).join(" ")} id="ce-facem" aria-labelledby="cf-h">
      <div className={s.wrap}>
        <div className={s.head} data-reveal="">
          <h2 id="cf-h">{copy.title}</h2>
          <p>{copy.lede}</p>
        </div>
        <div className={s.panels} data-a={active} data-reveal="">
          {copy.panels.map((p, i) => (
            <Link
              key={p.page}
              className={s.p}
              href={href(lang, p.page)}
              data-active={i === active}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onPointerDown={(e) => {
                opening.current = e.pointerType !== "mouse" && i !== active ? i : null;
              }}
              onFocus={() => setActive(i)}
              onClick={(e) => {
                if (opening.current === i) e.preventDefault();
                opening.current = null;
                setActive(i);
              }}
            >
              <Picture
                image={p.image}
                alt={p.alt}
                sizes="(max-width: 820px) 100vw, 60vw"
                style={{ objectPosition: p.position }}
              />
              <span className={s.vl} aria-hidden="true">
                {p.name}
              </span>
              <span className={s.tx}>
                <span className={s.m}>{p.meta}</span>
                <span className={s.n}>{p.name}</span>
                <span className={s.l}>{p.text}</span>
                <span className={s.cta}>{p.cta}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
