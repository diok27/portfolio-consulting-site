import type { MetadataRoute } from "next";
import { VISA_COUNTRIES } from "@/content/visas";
import { ARTICLES } from "@/lib/articles";
import { SITE, href, LANGS } from "@/lib/i18n";
import { PRIVACY_PATH } from "@/views/Privacy";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/chet-elda-oqish",
    "/grantlar",
    "/talaba-vizasi",
    "/turistik-viza",
    "/turistik-viza/shengen",
    "/turistik-viza/aqsh",
    "/rezidentlik",
    "/biz-haqimizda",
    ...VISA_COUNTRIES.map((v) => `/talaba-vizasi/${v.slug}`),
    "/maqolalar",
    ...ARTICLES.map((a) => `/maqolalar/${a.slug}`),
  ];
  const abs = (l: (typeof LANGS)[number], p: string) => SITE.url + (href(l, p) === "/" ? "" : href(l, p));
  const upd = new Map(ARTICLES.map((a) => [`/maqolalar/${a.slug}`, a.upd ?? "2026-10-13"]));
  const privacy = LANGS.map((l) => ({
    url: SITE.url + PRIVACY_PATH[l],
    lastModified: new Date("2026-10-30"),
    changeFrequency: "yearly" as const,
    priority: 0.3,
    alternates: { languages: { uz: SITE.url + PRIVACY_PATH.uz, ru: SITE.url + PRIVACY_PATH.ru, "x-default": SITE.url + PRIVACY_PATH.uz } },
  }));
  return [
    ...paths.flatMap((p) =>
    LANGS.map((l) => ({
      url: abs(l, p),
      lastModified: new Date(upd.get(p) ?? "2026-10-22"),
      changeFrequency: p.startsWith("/maqolalar/") ? ("monthly" as const) : ("weekly" as const),
      priority: p === "/" ? 1 : p.startsWith("/maqolalar/") ? 0.6 : 0.8,
      alternates: { languages: { uz: abs("uz", p), ru: abs("ru", p), "x-default": abs("uz", p) } },
    })),
    ),
    ...privacy,
  ];
}
