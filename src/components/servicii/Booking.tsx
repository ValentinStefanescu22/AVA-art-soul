import { Picture } from "@/components/ui/Picture";
import s from "./booking.module.css";

export type BookingCopy = {
  title: string;
  intro: string;
  /** aria-label of the list of session types. */
  typesLabel: string;
  types: readonly { name: string; meta: string }[];
};

/**
 * „Programează …” on Consiliere and Atelier privat (ConsProgramare1Luna / PrivProgramare on the canvas). Alessia and
 * the session types are real; the calendar itself is the Cal.com embed that comes with the payments stage (E8).
 */
export function Booking({ copy, className }: { copy: BookingCopy; className?: string }) {
  return (
    <section className={[s.bk, className].filter(Boolean).join(" ")} id="programare" aria-labelledby="bk-h">
      <div className={s.wrap}>
        <h2 id="bk-h" data-reveal="">
          {copy.title}
        </h2>
        <p className={s.intro} data-reveal="">
          {copy.intro}
        </p>
        <div className={s.box} data-reveal="">
          <div className={s.info}>
            <div className={s.who}>
              <span className={s.av}>
                <Picture image="alessia" alt="" sizes="44px" />
              </span>
              Alessia Văideanu
            </div>
            <ul className={s.types} aria-label={copy.typesLabel}>
              {copy.types.map((t) => (
                <li key={t.name}>
                  <b>{t.name}</b>
                  <span>{t.meta}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* the Cal.com embed takes this place in E8 */}
          <div className={s.cal}>
            <p className={s.todo}>[CALENDARUL DE PROGRAMARE (CAL.COM): SE LEAGĂ LA ETAPA PLĂȚILOR]</p>
          </div>
        </div>
      </div>
    </section>
  );
}
