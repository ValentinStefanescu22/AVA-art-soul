import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { content } from "@/content";
import { toLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "inscriere");
}

export default async function Inscriere({ params }: Props) {
  const lang = toLocale((await params).lang);
  return <LegalPage lang={lang} doc={content(lang).legalInscriere.INSCRIERE} />;
}
