import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { COOKIES } from "@/content/ro/legal/cookies";
import { toLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "cookies");
}

export default async function Cookies({ params }: Props) {
  return <LegalPage lang={toLocale((await params).lang)} doc={COOKIES} />;
}
