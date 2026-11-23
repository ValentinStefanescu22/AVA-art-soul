import type { Metadata } from "next";
import { Act, Confirmare, HomeLink, Steps, Ticket } from "@/components/confirmare/Confirmare";
import { content } from "@/content";
import { toLocale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "programareFacuta");
}

/** After a Cal.com booking. Until Cal.com is wired (E8) the ticket is generic: no date or service is invented. */
export default async function ProgramareFacuta({ params }: Props) {
  const lang = toLocale((await params).lang);
  const { CONF_COMMON, PROGRAMARE: C } = content(lang).confirmare;
  return (
    <Confirmare title={C.title} lede={C.lede} left={<Steps steps={C.steps} />}>
      <Ticket {...C.generic} stamp={C.stamp} />
      <Act>
        <HomeLink href={href(lang, "acasa")} label={CONF_COMMON.home} />
      </Act>
    </Confirmare>
  );
}
