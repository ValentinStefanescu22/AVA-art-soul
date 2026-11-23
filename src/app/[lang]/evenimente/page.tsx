import type { Metadata } from "next";
import { ComingSoon } from "@/components/servicii/ComingSoon";
import { content } from "@/content";
import { toLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "evenimente");
}

/** Evenimente: „În curând” with an email sign-up (Evenimente1Ecran on the canvas), like Retreaturi. */
export default async function Evenimente({ params }: Props) {
  const lang = toLocale((await params).lang);
  return <ComingSoon lang={lang} page="evenimente" copy={content(lang).evenimente.EVENIMENTE} id="ev" />;
}
