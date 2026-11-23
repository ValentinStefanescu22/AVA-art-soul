import type { MetadataRoute } from "next";
import { LANG_TAG, PUBLISHED_LOCALES } from "@/lib/i18n";
import { PAGES, type PageKey } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * sitemap.xml: every page Google may index (not the thank-you pages), in every published language, each with its
 * language alternatives. robots.txt points to it once the site is indexable (launch); Search Console gets it then.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = (Object.keys(PAGES) as PageKey[]).filter((k) => PAGES[k].indexed);
  return PUBLISHED_LOCALES.flatMap((lang) =>
    pages.map((page) => ({
      url: absoluteUrl(lang, page),
      alternates: {
        languages: {
          ...Object.fromEntries(PUBLISHED_LOCALES.map((l) => [LANG_TAG[l].html, absoluteUrl(l, page)])),
          "x-default": absoluteUrl("ro", page),
        },
      },
    })),
  );
}
