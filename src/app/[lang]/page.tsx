import type { Metadata } from "next";
import { CeOferim } from "@/components/home/CeOferim";
import { Coperta } from "@/components/home/Coperta";
import { Faq } from "@/components/ui/Faq";
import { Hero } from "@/components/home/Hero";
import { PopupNewsletter } from "@/components/home/PopupNewsletter";
import { Testimoniale } from "@/components/home/Testimoniale";
import { UrmatorulAtelier } from "@/components/home/UrmatorulAtelier";
import { JsonLd } from "@/components/JsonLd";
import { content } from "@/content";
import { toLocale } from "@/lib/i18n";
import { organization, person } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import s from "./page.module.css";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "acasa");
}

/** Acasă, in the order of the approved canvas page „Acasă: lucru”. The footer comes from the layout. */
export default async function Home({ params }: Props) {
  const lang = toLocale((await params).lang);
  const t = content(lang);
  const { LAYOUT_COPY } = t.layout;
  return (
    <>
      <JsonLd data={[organization(lang), person(lang)]} />
      <Hero lang={lang} />
      <Coperta lang={lang} copy={t.homeCoperta.COPERTA} className={s.despre} />
      <CeOferim lang={lang} copy={t.homeCeOferim.CE_OFERIM} className={s.ceOferim} />
      <UrmatorulAtelier lang={lang} className={s.urmator} />
      <Testimoniale lang={lang} className={s.oameni} />
      <Faq lang={lang} items={t.homeFaq.FAQ_ACASA} name="faq-acasa" className={s.faq} />
      <PopupNewsletter
        lang={lang}
        copy={{ ...t.homePopup.POPUP_COPY, sealText: LAYOUT_COPY.footer.sealText, form: LAYOUT_COPY.newsletter }}
      />
    </>
  );
}
