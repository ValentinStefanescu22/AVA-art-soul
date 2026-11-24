import type { Metadata } from "next";
import { Confirmare, HomeLink, Steps } from "@/components/confirmare/Confirmare";
import { ProgramareAside } from "@/components/confirmare/ProgramareAside";
import { content } from "@/content";
import { LANG_TAG, toLocale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "programareFacuta");
}

/** After a Cal.com booking (E8): the calendar sends people here with the service, day and hour in the address. */
export default async function ProgramareFacuta({ params }: Props) {
  const lang = toLocale((await params).lang);
  const c = content(lang);
  const { CONF_COMMON, PROGRAMARE: C } = c.confirmare;
  const services = Object.fromEntries(
    [...c.serviciiConsiliere.CONS_BOOKING.types, ...c.serviciiAtelierPrivat.PRIV_BOOKING.types].map((t) => [
      t.cal,
      t.name,
    ]),
  );
  return (
    <Confirmare title={C.title} lede={C.lede} left={<Steps steps={C.steps} />}>
      <ProgramareAside
        services={services}
        copy={{
          generic: C.generic,
          stamp: C.stamp,
          pendingStamp: C.pendingStamp,
          detail: C.detail,
          pending: C.pending,
        }}
        dateTag={LANG_TAG[lang].og.replace("_", "-")}
      >
        <HomeLink href={href(lang, "acasa")} label={CONF_COMMON.home} />
      </ProgramareAside>
    </Confirmare>
  );
}
