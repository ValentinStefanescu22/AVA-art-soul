import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { TERMENI } from "@/content/ro/legal/termeni";
import { toLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "termeni");
}

export default async function Termeni({ params }: Props) {
  return <LegalPage lang={toLocale((await params).lang)} doc={TERMENI} />;
}
