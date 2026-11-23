import type { Metadata } from "next";
import { ComingSoon } from "@/components/servicii/ComingSoon";
import { RETREATURI } from "@/content/ro/servicii/retreaturi";
import { toLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "retreaturi");
}

/** Retreaturi: „În curând” with an email sign-up (Retreat1Ecran on the canvas). The footer comes from the layout. */
export default async function Retreaturi({ params }: Props) {
  const lang = toLocale((await params).lang);
  return <ComingSoon lang={lang} page="retreaturi" copy={RETREATURI} id="rt" />;
}
