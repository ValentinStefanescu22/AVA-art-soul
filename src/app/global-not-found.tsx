import type { Metadata, Viewport } from "next";
import "./globals.css";
import { NotFound } from "@/components/confirmare/NotFound";
import { Document } from "@/components/layout/Document";
import { content } from "@/content";
import { SITE } from "@/lib/site";

// The 404 page, for any address that matches no page (out/404.html; Cloudflare serves it with status 404).
// Next renders it without any layout (the [lang] layout needs a language from the URL), so it brings the whole
// document itself. Always in Romanian: the main language (an English one can follow in E7, at /en/404).

export const metadata: Metadata = {
  metadataBase: SITE.url,
  title: `${content("ro").confirmare.NOT_FOUND.ticket.title} · ${SITE.name}`, // „Pagina nu există”, the ticket's line
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F4EDE4",
};

export default function GlobalNotFound() {
  return (
    <Document lang="ro">
      <NotFound lang="ro" />
    </Document>
  );
}
