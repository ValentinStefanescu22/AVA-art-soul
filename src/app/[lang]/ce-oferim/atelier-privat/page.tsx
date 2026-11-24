import type { Metadata } from "next";
import { Booking } from "@/components/servicii/Booking";
import { HowItWorks } from "@/components/servicii/HowItWorks";
import { ServiceHero } from "@/components/servicii/ServiceHero";
import { Button } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { Picture } from "@/components/ui/Picture";
import { content } from "@/content";
import { toLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import band from "@/components/servicii/band.module.css";
import s from "./page.module.css";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "atelierPrivat");
}

/** Atelier privat 1:1, as on the approved canvas page. The footer comes from the layout. */
export default async function AtelierPrivat({ params }: Props) {
  const lang = toLocale((await params).lang);
  const { PRIV_BOOKING, PRIV_FAQ, PRIV_HERO, PRIV_HOW, PRIV_WORKSHOPS: W } = content(lang).serviciiAtelierPrivat;
  return (
    <>
      <ServiceHero lang={lang} page="atelierPrivat" copy={PRIV_HERO} />

      <section className={`${band.ps} ${s.pa}`} id="ateliere" aria-labelledby="pa-h">
        <div className={s.wrap}>
          <h2 id="pa-h" data-reveal="">
            {W.title}
          </h2>
          <div className={s.acc} data-reveal="">
            {W.items.map((w, i) => (
              <details key={w.title} name="priv" open={i === 0}>
                <summary>
                  <span className={s.th}>
                    <Picture image={w.image} alt={w.alt} sizes="120px" style={{ objectPosition: w.focus }} />
                  </span>
                  <span>
                    <b>{w.title}</b>
                    <span className={s.sub}>{w.sub}</span>
                  </span>
                  <span className={s.ic} aria-hidden="true">
                    <svg viewBox="0 0 16 16">
                      <path d="M3 8H13M8 3V13" />
                    </svg>
                  </span>
                </summary>
                <div className={s.bd}>
                  <div>
                    {w.lists.map((l) => (
                      <div className={s.ls} key={l.lead}>
                        <p className={s.lt}>{l.lead}</p>
                        <ul>
                          {l.items.map((it) => (
                            <li key={it}>{it}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    {"note" in w && <p className={s.note}>{w.note}</p>}
                  </div>
                  <div>
                    <dl className={s.fx}>
                      {w.facts.map((f) => (
                        <div key={f.term}>
                          <dt>{f.term}</dt>
                          <dd>{f.text}</dd>
                        </div>
                      ))}
                      <div>
                        <dt>Preț</dt>
                        <dd>
                          {w.prices.map((p) => (
                            <span className={s.pp} key={p.who}>
                              <b>{p.amount}</b> {p.who}
                            </span>
                          ))}
                          <small>{w.priceNote}</small>
                        </dd>
                      </div>
                    </dl>
                    <div className={s.act}>
                      <Button variant="accent" href="#programare" block={false} className={s.btn}>
                        {w.cta}
                      </Button>
                    </div>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <HowItWorks lang={lang} copy={PRIV_HOW} className={band.sp} />
      <Booking copy={PRIV_BOOKING} lang={lang} className={band.ps} />
      <Faq lang={lang} items={PRIV_FAQ} name="faq-privat" className={band.ss} />
    </>
  );
}
