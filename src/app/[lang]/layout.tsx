import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import { Document } from "@/components/layout/Document";
import { PUBLISHED_LOCALES, toLocale } from "@/lib/i18n";
import { SITE } from "@/lib/site";

// Only the languages listed here are generated; any other /xx/ path is a 404 (nothing is rendered on demand).
export const dynamicParams = false;
export function generateStaticParams() {
  return PUBLISHED_LOCALES.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: SITE.url,
  title: { default: SITE.name, template: `%s · ${SITE.name}` },
  applicationName: SITE.name,
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // lets the layout use env(safe-area-inset-*) on phones with a notch
  themeColor: "#F4EDE4",
};

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  return <Document lang={toLocale((await params).lang)}>{children}</Document>;
}
