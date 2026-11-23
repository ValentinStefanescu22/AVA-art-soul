import type { Metadata } from "next";
import { HowItWorks } from "@/components/servicii/HowItWorks";
import { ServiceHero } from "@/components/servicii/ServiceHero";
import { Faq } from "@/components/ui/Faq";
import { content } from "@/content";
import { toLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import band from "@/components/servicii/band.module.css";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "scoliCopii");
}

/** Pentru școli și copii: the photo hero, „Cum funcționează”, the FAQ (canvas: ScoliHero, ScoliDetalii, ScoliFaq). */
export default async function ScoliCopii({ params }: Props) {
  const lang = toLocale((await params).lang);
  const { SCOLI_FAQ, SCOLI_HERO, SCOLI_HOW } = content(lang).serviciiScoliSiCopii;
  return (
    <>
      <ServiceHero lang={lang} page="scoliCopii" copy={SCOLI_HERO} />
      <HowItWorks lang={lang} copy={SCOLI_HOW} className={band.ps} />
      <Faq lang={lang} items={SCOLI_FAQ} name="faq-scoli" className={band.ss} />
    </>
  );
}
