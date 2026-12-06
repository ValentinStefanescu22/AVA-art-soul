import type { Metadata } from "next";
import { PopupNewsletter } from "@/components/home/PopupNewsletter";
import { HowItWorks } from "@/components/servicii/HowItWorks";
import { ServiceHero } from "@/components/servicii/ServiceHero";
import { Tickets } from "@/components/servicii/Tickets";
import { Button } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { Picture } from "@/components/ui/Picture";
import { content } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { ATELIERE } from "@/content/ateliere";
import { upcoming } from "@/lib/dates";
import { toLocale } from "@/lib/i18n";
import { workshopEvent } from "@/lib/jsonld";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import band from "@/components/servicii/band.module.css";
import s from "./page.module.css";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "ateliereDeGrup");
}

/**
 * Ateliere de grup, as on the approved canvas page: the photo hero, the upcoming workshops as tickets (from
 * src/content/ateliere.ts), „Ai deja un grup?”, „Cum funcționează”, the FAQ. The footer comes from the layout.
 */
export default async function AteliereDeGrup({ params }: Props) {
  const lang = toLocale((await params).lang);
  const t = content(lang);
  const { GRUP_FAQ, GRUP_HERO, GRUP_HOW, GRUP_SOLICITA: SOL } = t.serviciiAteliereDeGrup;
  const { LAYOUT_COPY } = t.layout;
  return (
    <>
      {/* every upcoming workshop as a schema.org Event (the nightly rebuild drops the past ones) */}
      <JsonLd data={upcoming(ATELIERE).map((a) => workshopEvent(lang, a))} />
      <ServiceHero lang={lang} page="ateliereDeGrup" copy={GRUP_HERO} />
      <Tickets lang={lang} className={s.tickets} />

      <section className={s.sol} id="solicita" aria-labelledby="gs-h">
        <div className={s.wrap}>
          <div className={s.card} data-reveal="">
            <div className={s.ph}>
              <Picture image="servicii-grup" alt={SOL.alt} sizes="(max-width: 980px) 100vw, 560px" />
            </div>
            <div className={s.tx}>
              <h2 id="gs-h">{SOL.title}</h2>
              <p>{SOL.text}</p>
              <Button variant="accent" href={href(lang, "contact")} className={s.btn}>
                {SOL.cta}
              </Button>
              <p className={s.note}>{SOL.note}</p>
            </div>
          </div>
        </div>
      </section>

      <HowItWorks lang={lang} copy={GRUP_HOW} className={band.sp} />
      <Faq lang={lang} items={GRUP_FAQ} name="faq-grup" className={band.ps} />
      {/* opened only by the button under the tickets, when every workshop is full */}
      <PopupNewsletter
        lang={lang}
        auto={false}
        copy={{ ...t.homePopup.POPUP_COPY, sealText: LAYOUT_COPY.footer.sealText, form: LAYOUT_COPY.newsletter }}
      />
    </>
  );
}
