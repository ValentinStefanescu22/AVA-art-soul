import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { content } from "@/content";
import { toLocale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import s from "./page.module.css";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "contact");
}

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

/** Contact, as on the canvas (Contact5Pasi): title and channels on the left, the step-by-step form on the right. */
export default async function Contact({ params }: Props) {
  const lang = toLocale((await params).lang);
  const C = content(lang).contact.CONTACT_PAGE;
  const { CONTACT } = content(lang).layout;
  const whatsapp = `https://wa.me/${CONTACT.phone.href.replace(/\D/g, "")}`;
  return (
    <section className={s.sec} aria-labelledby="ct-h">
      <div className={`${s.wrap} ${s.stage}`}>
        <div>
          <h1 id="ct-h">{C.title}</h1>
          <p className={s.lede}>{C.lede}</p>
          <ul className={s.chl}>
            <li>
              <Icon>
                <path d="M4 7h16v11H4z" />
                <path d="M4 8l8 6 8-6" />
              </Icon>
              <span>
                <small>{C.labels.email}</small>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </span>
            </li>
            <li>
              <Icon>
                <path d="M5 19l1.2-3.6A7.5 7.5 0 1 1 9 18.3z" />
                <path d="M9.5 9.5c.3 1.8 2 3.6 4 4l1-1.2 1.6.8c-.2 1.1-1 1.7-2 1.7-3 0-5.8-2.8-5.8-5.8 0-1 .6-1.8 1.7-2l.8 1.6z" />
              </Icon>
              <span>
                <small>{C.labels.phone}</small>
                <a href={whatsapp}>{CONTACT.phone.display}</a>
              </span>
            </li>
            <li>
              <Icon>
                <rect x="4.5" y="4.5" width="15" height="15" rx="4.5" />
                <circle cx="12" cy="12" r="3.6" />
                <circle cx="16.6" cy="7.4" r=".6" />
              </Icon>
              <span>
                <small>{C.labels.instagram}</small>
                <a href={CONTACT.instagram.href} rel="noopener">
                  {CONTACT.instagram.handle}
                </a>
              </span>
            </li>
            <li>
              <Icon>
                <path d="M12 20s-6-5.6-6-10a6 6 0 0 1 12 0c0 4.4-6 10-6 10z" />
                <circle cx="12" cy="10" r="2.2" />
              </Icon>
              <span>
                <small>{C.labels.where}</small>
                <b>{CONTACT.area}</b>
              </span>
            </li>
          </ul>
        </div>
        <div data-reveal="">
          <ContactForm copy={C} privacyHref={href(lang, "confidentialitate")} />
        </div>
      </div>
    </section>
  );
}
