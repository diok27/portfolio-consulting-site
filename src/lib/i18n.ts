import { MANAGER_URL } from "./quizMessage";

export type Lang = "uz" | "ru";
export const LANGS: Lang[] = ["uz", "ru"];

const DOMAIN = "portfolio-consulting.uz";

export const SITE = {
  domain: DOMAIN,
  url: `https://${DOMAIN}`,
  name: "Portfolio Consulting",
  phone: "+998 97 085 33 30",
  phoneHref: "tel:+998970853330",
  telegram: "https://t.me/Portfolio_Consulting",
  manager: MANAGER_URL,
  instagram: "https://www.instagram.com/portfolio.consulting/",
  address: {
    uz: "Toshkent, Mirobod tumani, Afrosiyob ko‘chasi, 4B",
    ru: "Ташкент, Мирабадский район, ул. Афросиаб, 4Б",
  },
};

export function href(lang: Lang, path = "/") {
  if (lang === "uz") return path;
  return path === "/" ? "/ru" : `/ru${path}`;
}

export const t = <T,>(lang: Lang, v: Record<Lang, T>) => v[lang];
