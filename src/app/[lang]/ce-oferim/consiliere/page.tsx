import type { Metadata } from "next";
import { Booking } from "@/components/servicii/Booking";
import { HowItWorks } from "@/components/servicii/HowItWorks";
import { ServiceHero } from "@/components/servicii/ServiceHero";
import { Button } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { content } from "@/content";
import { toLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import band from "@/components/servicii/band.module.css";
import s from "./page.module.css";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "consiliere");
}

/** Consiliere 1:1, as on the approved canvas page. The footer comes from the layout. */
export default async function Consiliere({ params }: Props) {
  const lang = toLocale((await params).lang);
  const {
    CONS_BOOKING,
    CONS_DELIMIT,
    CONS_FAQ,
    CONS_HERO,
    CONS_HOW,
    CONS_QUESTIONS: Q,
  } = content(lang).serviciiConsiliere;
  return (
    <>
      <ServiceHero lang={lang} page="consiliere" copy={CONS_HERO} />

      <section className={`${band.ps} ${s.q}`} aria-labelledby="cq-h">
        <div className={`${s.wrap} ${s.stage}`}>
          <h2 id="cq-h" data-reveal="">
            {Q.title}
          </h2>
          <div>
            <ul>
              {Q.items.map((q) => (
                <li key={q} data-reveal="">
                  {q}
                </li>
              ))}
            </ul>
            <div className={s.go} data-reveal="">
              <Button variant="accent" href="#programare" block={false} className={s.btn}>
                {Q.cta}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <HowItWorks
        lang={lang}
        copy={CONS_HOW}
        className={band.sp}
        after={
          <div className={s.dl2} data-reveal="">
            <h3>{CONS_DELIMIT.title}</h3>
            <p>{CONS_DELIMIT.text}</p>
          </div>
        }
      />
      <Booking copy={CONS_BOOKING} lang={lang} className={band.ps} />
      <Faq lang={lang} items={CONS_FAQ} name="faq-consiliere" className={band.ss} />
    </>
  );
}
