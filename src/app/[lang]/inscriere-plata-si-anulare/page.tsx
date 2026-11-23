import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { INSCRIERE } from "@/content/ro/legal/inscriere";
import { toLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "inscriere");
}

export default async function Inscriere({ params }: Props) {
  return <LegalPage lang={toLocale((await params).lang)} doc={INSCRIERE} />;
}
