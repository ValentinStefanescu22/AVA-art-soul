import { Picture } from "@/components/ui/Picture";
import { content } from "@/content";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import type { PartyCopy } from "@/lib/cal";
import { CalBooking, type CalType } from "./CalBooking";
import s from "./booking.module.css";

export type BookingCopy = {
  title: string;
  intro: string;
  /** aria-label of the session type buttons. */
  typesLabel: string;
  types: readonly CalType[];
  /** Dezvoltare prin artă: adults and children instead of the type buttons */
  party?: PartyCopy;
};

/**
 * „Programează …” on Consiliere and Dezvoltare prin artă (ConsProgramare1Luna / PrivProgramare on the canvas): Alessia, the
 * session types, and her Cal.com calendar for the chosen one (E8).
 */
export function Booking({ copy, lang, className }: { copy: BookingCopy; lang: Locale; className?: string }) {
  return (
    <section className={[s.bk, className].filter(Boolean).join(" ")} id="programare" aria-labelledby="bk-h">
      <div className={s.wrap}>
        <div className={s.head}>
          <div>
            <h2 id="bk-h" data-reveal="">
              {copy.title}
            </h2>
            <p className={s.intro} data-reveal="">
              {copy.intro}
            </p>
          </div>
          <div className={s.who} data-reveal="">
            <span className={s.av}>
              <Picture image="alessia-stamp" alt="" sizes="44px" />
            </span>
            Alessia Văideanu
          </div>
        </div>
        <div data-reveal="">
          <CalBooking
            types={copy.types}
            label={copy.typesLabel}
            copy={content(lang).layout.CAL_COPY}
            doneHref={href(lang, "programareFacuta")}
            party={copy.party}
          />
        </div>
      </div>
    </section>
  );
}
