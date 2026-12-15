import type { Metadata } from "next";
import RootShell from "@/components/RootShell";
import { SITE } from "@/lib/i18n";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Portfolio Consulting — xorijda o‘qish, vizalar va rezidentlik", template: "%s" },
  description: "2009-yildan beri: xorijda o‘qish va grantlar, talaba vizasi, turistik vizalar (Shengen, AQSh), viza va rezidentlik. 2500+ muvaffaqiyatli mijoz.",
  openGraph: { siteName: SITE.name, locale: "uz_UZ", type: "website", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image" },
  other: { "facebook-domain-verification": "9tmviwwygchz9sv7k5cgbxy5ajzpg8" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="uz">{children}</RootShell>;
}
