import type { Metadata } from "next";
import { Confirmare, HomeLink, Steps } from "@/components/confirmare/Confirmare";
import { MultumimAside } from "@/components/confirmare/MultumimAside";
import { ATELIERE } from "@/content/ateliere";
import { CONF_COMMON, MULTUMIM as C } from "@/content/ro/confirmare";
import { GRUP_TICKETS } from "@/content/ro/servicii/ateliere-de-grup";
import { dateParts, upcoming } from "@/lib/dates";
import { toLocale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "multumim");
}

/**
 * After paying for a group workshop. In E8 each Stripe Payment Link sends people to /ro/multumim?atelier=<id>; the
 * dates are formatted here, on the server, so the browser never loads the date code.
 */
export default async function Multumim({ params }: Props) {
  const lang = toLocale((await params).lang);
  const workshops = upcoming(ATELIERE).map((a) => {
    const d = dateParts(a.date);
    return {
      id: a.id,
      weekday: d.weekday,
      day: d.day,
      month: d.month,
      title: a.title,
      price: GRUP_TICKETS.lei(a.priceLei),
      time: a.time,
      date: a.date,
      durationHours: Array.isArray(a.durationHours) ? a.durationHours[1] : (a.durationHours as number),
      zone: a.zone,
    };
  });
  return (
    <Confirmare title={C.title} lede={C.lede} left={<Steps steps={C.steps} />}>
      <MultumimAside workshops={workshops}>
        <HomeLink href={href(lang, "acasa")} label={CONF_COMMON.home} />
      </MultumimAside>
    </Confirmare>
  );
}
