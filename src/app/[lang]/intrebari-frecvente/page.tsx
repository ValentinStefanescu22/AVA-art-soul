import type { Metadata } from "next";
import { FaqList } from "@/components/legal/FaqList";
import { toLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "intrebariFrecvente");
}

export default async function IntrebariFrecvente({ params }: Props) {
  return <FaqList lang={toLocale((await params).lang)} />;
}
