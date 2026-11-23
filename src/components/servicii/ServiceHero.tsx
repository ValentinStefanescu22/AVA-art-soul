import type { CSSProperties } from "react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Letters } from "@/components/ui/Letters";
import { Picture } from "@/components/ui/Picture";
import type { ImageKey } from "@/generated/images";
import type { Locale } from "@/lib/i18n";
import { targetHref, type LinkTarget, type PageKey } from "@/lib/routes";

import s from "./service-hero.module.css";

export type ServiceHeroCopy = {
  /** The breadcrumb's last step, e.g. „Consiliere 1:1”. */
  label: string;
  title: string;
  lede: string;
  pills: readonly string[];
  cta: { label: string; to: LinkTarget };
  image: ImageKey;
  alt: string;
  /** object-position of the photo, e.g. "50% 35%": the part that must stay in view when it is cropped. */
  focus: string;
};

/**
 * The opening of every service page (GrupHero2Aman on the canvas, „aman.com”): a photo over the whole screen under a
 * dark veil, the title centred, letter by letter, and the photo melting into the paper of the next section.
 * The main action is the green button, to a section of the page („#ateliere”) or to another page.
 */
export function ServiceHero({ lang, page, copy }: { lang: Locale; page: PageKey; copy: ServiceHeroCopy }) {
  const { label, title, lede, pills, cta, image, alt, focus } = copy;
  return (
    <section className={s.hero} aria-labelledby="sh-h" data-hx-dark="">
      <div className={s.bg}>
        <Picture image={image} alt={alt} sizes="100vw" priority style={{ objectPosition: focus }} />
      </div>
      <div className={s.in}>
        <div className={s.up} style={{ "--d": ".1s" } as CSSProperties}>
          <Breadcrumb lang={lang} page={page} label={label} />
        </div>
        <h1 className={s.title} id="sh-h" aria-label={title}>
          <Letters text={title} />
        </h1>
        <p className={`${s.lede} ${s.up}`} style={{ "--d": ".55s" } as CSSProperties}>
          {lede}
        </p>
        <ul className={`${s.pills} ${s.up}`} style={{ "--d": ".7s" } as CSSProperties}>
          {pills.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className={`${s.cta} ${s.up}`} style={{ "--d": ".85s" } as CSSProperties}>
          <Button variant="accentOnDark" href={targetHref(lang, cta.to)} block={false}>
            {cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
