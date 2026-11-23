import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { CONFIDENTIALITATE } from "@/content/ro/legal/confidentialitate";
import { toLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "confidentialitate");
}

export default async function Confidentialitate({ params }: Props) {
  return <LegalPage lang={toLocale((await params).lang)} doc={CONFIDENTIALITATE} />;
}
