import type { Lang } from "@/lib/i18n";

export type CountryCard = {
  slug: string;
  visa: string;
  doc: string;
  money: Record<Lang, string>;
  weeks: number;
  apply: Record<Lang, string>;
  exam: string;
  grant: string;
  article: string;
};

export const COUNTRY_CARDS: CountryCard[] = [
  { slug: "aqsh", visa: "F-1", doc: "I-20", money: { uz: "SEVIS $350", ru: "SEVIS $350" }, weeks: 16, apply: { uz: "Common App", ru: "Common App" }, exam: "SAT · IELTS", grant: "Financial aid", article: "amerikada-oqish" },
  { slug: "buyuk-britaniya", visa: "Student", doc: "CAS", money: { uz: "IHS £776/yil", ru: "IHS £776/год" }, weeks: 12, apply: { uz: "UCAS", ru: "UCAS" }, exam: "IELTS", grant: "Chevening", article: "angliyada-oqish" },
  { slug: "germaniya", visa: "D", doc: "Zulassung", money: { uz: "€992/oy", ru: "€992/мес" }, weeks: 20, apply: { uz: "uni-assist", ru: "uni-assist" }, exam: "TestDaF · IELTS", grant: "DAAD", article: "germaniyada-oqish" },
  { slug: "kanada", visa: "Study permit", doc: "LOA + PAL", money: { uz: "CAD 22,895", ru: "CAD 22,895" }, weeks: 14, apply: { uz: "Universitet", ru: "Через вуз" }, exam: "IELTS", grant: "Lester Pearson", article: "kanadada-oqish" },
  { slug: "koreya", visa: "D-2 / D-4", doc: "Admission cert.", money: { uz: "Universitet", ru: "По вузу" }, weeks: 10, apply: { uz: "To‘g‘ridan-to‘g‘ri", ru: "Напрямую" }, exam: "TOPIK", grant: "GKS", article: "koreyada-oqish" },
  { slug: "yaponiya", visa: "Student", doc: "CoE", money: { uz: "Homiy", ru: "Спонсор" }, weeks: 24, apply: { uz: "EJU", ru: "EJU" }, exam: "JLPT", grant: "MEXT", article: "yaponiyada-oqish" },
  { slug: "italiya", visa: "D", doc: "Universitaly", money: { uz: "Yillik minimum", ru: "Минимум/год" }, weeks: 14, apply: { uz: "Universitaly", ru: "Universitaly" }, exam: "IELTS", grant: "DSU", article: "italiyada-oqish" },
  { slug: "polsha", visa: "D", doc: "Acceptance", money: { uz: "Yillik minimum", ru: "Минимум/год" }, weeks: 12, apply: { uz: "To‘g‘ridan-to‘g‘ri", ru: "Напрямую" }, exam: "IELTS", grant: "NAWA", article: "polshada-oqish" },
  { slug: "turkiya", visa: "Student", doc: "Kabul + ikamet", money: { uz: "Universitet", ru: "По вузу" }, weeks: 8, apply: { uz: "YÖS / SAT", ru: "YÖS / SAT" }, exam: "IELTS", grant: "Türkiye Bursları", article: "turkiyada-oqish" },
  { slug: "xitoy", visa: "X1", doc: "JW202", money: { uz: "Universitet", ru: "По вузу" }, weeks: 10, apply: { uz: "Universitet / CSC", ru: "Вуз / CSC" }, exam: "HSK", grant: "CSC", article: "xitoyda-oqish" },
];

export const cardFor = (slug: string) => COUNTRY_CARDS.find((c) => c.slug === slug);
