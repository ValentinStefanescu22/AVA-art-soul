import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { content } from "@/content";
import { bodoni, bodoniItalic, literata, pinyon } from "@/lib/fonts";
import { LANG_TAG, type Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";

/**
 * The whole HTML document around a page: header, main, footer. Shared by the [lang] layout and by
 * app/global-not-found.tsx (the 404 page, which Next renders without any layout).
 */
export function Document({ lang, children }: { lang: Locale; children: ReactNode }) {
  const { CONTACT, LAYOUT_COPY, NAV, SERVICES } = content(lang).layout;
  return (
    <html
      lang={LANG_TAG[lang].html}
      className={`${bodoni.variable} ${bodoniItalic.variable} ${literata.variable} ${pinyon.variable}`}
    >
      <body>
        <a className="skip" href="#continut">
          {LAYOUT_COPY.skip}
        </a>
        <Header lang={lang} nav={NAV} services={SERVICES} copy={LAYOUT_COPY} instagram={CONTACT.instagram} />
        <main id="continut" tabIndex={-1}>
          {children}
        </main>
        <Footer lang={lang} />
        <RevealObserver />
        {SITE.analyticsToken && (
          // Cloudflare Web Analytics: no cookies, no personal data, so no cookie banner is needed.
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: SITE.analyticsToken })}
          />
        )}
      </body>
    </html>
  );
}
