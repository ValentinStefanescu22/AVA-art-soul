import type { CSSProperties } from "react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { Letters } from "@/components/ui/Letters";
import { Picture } from "@/components/ui/Picture";
import type { LAYOUT_COPY } from "@/content/ro/layout";
import type { ImageKey } from "@/generated/images";
import type { Locale } from "@/lib/i18n";
import { href, type PageKey } from "@/lib/routes";

import s from "./coming-soon.module.css";

export type ComingSoonCopy = {
  /** The breadcrumb's last step („Retreaturi”). Leave out on a top-level page (Evenimente has no breadcrumb). */
  crumb?: string;
  pill: string;
  title: string;
  lede: string;
  /** The second line, above the form. */
  note: string;
  image: ImageKey;
  alt: string;
  /** object-position of the photo, e.g. "50% 60%". */
  focus: string;
  /** Same keys as LAYOUT_COPY.newsletter (texts widened to string). */
  form: Record<keyof (typeof LAYOUT_COPY)["newsletter"], string>;
};

/**
 * „În curând” page (Retreat1Ecran / Evenimente1Ecran on the canvas): a photo over the whole screen, a pill, the title,
 * two lines and an email sign-up in it. `id` must be unique on the page (it names the form's fields).
 */
export function ComingSoon({
  lang,
  page,
  copy,
  id,
}: {
  lang: Locale;
  page: PageKey;
  copy: ComingSoonCopy;
  id: string;
}) {
  const { crumb, pill, title, lede, note, image, alt, focus, form } = copy;
  const delay = (d: string) => ({ "--d": d }) as CSSProperties;
  return (
    <section className={s.hero} aria-labelledby={`${id}-h`} data-hx-dark="">
      <div className={s.bg}>
        <Picture image={image} alt={alt} sizes="100vw" priority style={{ objectPosition: focus }} />
      </div>
      <div className={s.in}>
        {crumb && (
          <div className={s.up} style={delay(".1s")}>
            <Breadcrumb lang={lang} page={page} label={crumb} />
          </div>
        )}
        <span className={`${s.soon} ${s.up}`} style={delay(".2s")}>
          {pill}
        </span>
        <h1 className={s.title} id={`${id}-h`} aria-label={title}>
          <Letters text={title} />
        </h1>
        {/* Visible from the first frame, not faded in: on phones the lede is the page's LCP (the wide photo, cropped
            into a tall screen, counts for less), and Chrome only counts it once it shows (Lighthouse, E4). */}
        <p className={s.lede}>{lede}</p>
        <p className={s.note}>{note}</p>
        <div className={s.rise} style={delay(".85s")}>
          <NewsletterForm
            id={`${id}-nl`}
            copy={form as (typeof LAYOUT_COPY)["newsletter"]}
            privacyHref={href(lang, "confidentialitate")}
            styles={s}
            variant="accentOnDark"
          />
        </div>
      </div>
    </section>
  );
}
