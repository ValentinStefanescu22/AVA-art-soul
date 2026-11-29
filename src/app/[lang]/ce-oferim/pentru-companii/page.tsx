import type { Metadata } from "next";
import { Arrow } from "@/components/icons";
import { HowItWorks } from "@/components/servicii/HowItWorks";
import { OfferForm } from "@/components/servicii/OfferForm";
import { ServiceHero } from "@/components/servicii/ServiceHero";
import { Faq } from "@/components/ui/Faq";
import { Todo } from "@/components/ui/Todo";
import { content } from "@/content";
import { toLocale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import band from "@/components/servicii/band.module.css";
import s from "./page.module.css";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "pentruCompanii");
}

/**
 * Pentru companii, as assembled on the canvas (12 nov): the photo hero, the formats side by side like pricing plans,
 * „Cum funcționează” with who facilitates, „Cere o ofertă” step by step, the FAQ.
 */
export default async function PentruCompanii({ params }: Props) {
  const lang = toLocale((await params).lang);
  const {
    COMP_FAQ,
    COMP_FORMATE: F,
    COMP_HERO,
    COMP_HOW,
    COMP_OFERTA: O,
    COMP_PROOF,
  } = content(lang).serviciiPentruCompanii;
  return (
    <>
      <ServiceHero lang={lang} page="pentruCompanii" copy={COMP_HERO} />

      <section className={`${s.formate} ${band.ps}`} aria-labelledby="cf-h">
        <div className={s.wrap}>
          <div className={s.top}>
            <div data-reveal="">
              <h2 id="cf-h">{F.title}</h2>
              <p className={s.intro}>{F.intro}</p>
            </div>
            <div data-reveal="">
              <p className={s.lab}>{F.helpLabel}</p>
              <ul className={s.help}>
                {F.help.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
          <ul className={s.plans}>
            {F.plans.map((p) => (
              <li key={p.name} data-reveal="">
                <span className={s.d}>{p.when}</span>
                <h3>{p.name}</h3>
                <p className={s.pr}>{F.price}</p>
                <a className={s.more} href="#oferta">
                  {F.ask} <Arrow className={s.ar} />
                </a>
              </li>
            ))}
          </ul>
          <div className={s.th} data-reveal="">
            <p className={s.lab}>{F.themesLabel}</p>
            <ul className={s.chips}>
              {F.themes.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <HowItWorks lang={lang} copy={COMP_HOW} className={band.sp}>
        {COMP_PROOF.length > 0 && (
          <div className={s.proof} data-reveal="">
            {COMP_PROOF.map((p) => (
              <Todo key={p}>{p}</Todo>
            ))}
          </div>
        )}
      </HowItWorks>

      <section className={`${s.oferta} ${band.ps}`} id="oferta" aria-labelledby="of-h">
        <div className={`${s.wrap} ${s.stage}`}>
          <div data-reveal="">
            <h2 id="of-h">{O.title}</h2>
            <p className={s.intro}>{O.intro}</p>
            <p className={s.note}>{O.note}</p>
          </div>
          <div data-reveal="">
            <OfferForm copy={O} privacyHref={href(lang, "confidentialitate")} />
          </div>
        </div>
      </section>

      <Faq lang={lang} items={COMP_FAQ} name="faq-companii" className={band.ss} />
    </>
  );
}
