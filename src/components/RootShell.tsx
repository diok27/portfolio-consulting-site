import Script from "next/script";
import { Onest, Prata } from "next/font/google";
import Header from "./Header";
import Footer from "./Footer";
import UtmCapture from "./UtmCapture";
import FloatingContacts from "./FloatingContacts";
import Metrika from "./Metrika";
import type { Lang } from "@/lib/i18n";

const onest = Onest({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-onest", display: "swap" });
const ADS_ID = "AW-18512773070";

const prata = Prata({ subsets: ["latin", "cyrillic"], weight: "400", variable: "--font-prata", display: "swap" });

export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${onest.variable} ${prata.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <UtmCapture />
        <Header lang={lang} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} />
        <FloatingContacts lang={lang} />
        <Metrika />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`} strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ADS_ID}');`}
        </Script>
      </body>
    </html>
  );
}
