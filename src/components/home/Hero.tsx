import { Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { content } from "@/content";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { HeroStamp } from "./HeroStamp";
import s from "./hero.module.css";

export function Hero({ lang }: { lang: Locale }) {
  const { HERO } = content(lang).homeHero;
  return (
    <div className={s.root}>
      {/* data-hx-dark: the header shows cream text while it is over this section */}
      <section className={s.hero} id="top" data-hx-dark="">
        <Picture image="hero-lut" alt={HERO.photoAlt} sizes="100vw" priority className={s.photo} />
        <div className={s.stage}>
          <HeroStamp sealText={HERO.sealText} />
          <div className={s.copy}>
            <span className={`${s.soul} ${s.rise} ${s.d1}`} aria-hidden="true">
              {HERO.soul}
            </span>
            <h1 className={`${s.title} ${s.rise} ${s.d2}`}>
              <span className={s.srOnly}>{HERO.titleHidden}</span>
              <span className={s.nb}>{HERO.title[0]}</span> <span className={s.nb}>{HERO.title[1]}</span>
              <br /> <span className={s.nb}>{HERO.title[2]}</span>
            </h1>
            <p className={`${s.lede} ${s.rise} ${s.d3}`}>{HERO.lede}</p>
            <div className={`${s.ctas} ${s.rise} ${s.d4}`}>
              {/* cream, as before the green (Vali, 25 nov 2026): the green doesn't sit well on the clay photo */}
              <Button variant="cream" href={href(lang, "ceOferim")}>
                {HERO.forYou}
              </Button>
              <Button variant="terraOnDark" href={href(lang, "pentruCompanii")}>
                {HERO.forCompanies}
              </Button>
            </div>
          </div>
        </div>
        <svg className={s.edge} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 86C240 62 480 62 720 86C960 110 1200 110 1440 86L1440 120L0 120Z" fill="var(--color-paper)" />
        </svg>
      </section>
    </div>
  );
}
