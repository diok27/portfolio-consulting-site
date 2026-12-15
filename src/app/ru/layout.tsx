import type { Metadata } from "next";
import RootShell from "@/components/RootShell";
import { SITE } from "@/lib/i18n";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Portfolio Consulting — учёба за рубежом, визы и резидентство", template: "%s" },
  description: "С 2009 года: учёба за рубежом и гранты, студенческая виза, туристические визы (Шенген, США), виза и резидентство. 2500+ успешных клиентов.",
  openGraph: { siteName: SITE.name, locale: "ru_RU", type: "website", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image" },
  other: { "facebook-domain-verification": "9tmviwwygchz9sv7k5cgbxy5ajzpg8" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="ru">{children}</RootShell>;
}
