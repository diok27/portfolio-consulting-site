import type { Lang } from "@/lib/i18n";
import { SHOW_RESIDENCY } from "./flags";

export { SHOW_RESIDENCY, DISCOUNT_LINE } from "./flags";

type T = Record<Lang, string>;

export type Goal = { code: string; slug: string; funnel: "admission" | "visa" | "tourist" | "residency"; t: T };

export const GOALS: Goal[] = [
  { code: "g_study", slug: "oqish-va-grant", funnel: "admission", t: { ru: "Учёба за рубежом или грант", uz: "Chet elda o‘qish yoki grant" } },
  { code: "g_student_visa", slug: "talaba-vizasi", funnel: "visa", t: { ru: "Студенческая виза (вуз уже выбран)", uz: "Talaba vizasi (universitet tanlangan)" } },
  { code: "g_tourist", slug: "turistik-viza", funnel: "tourist", t: { ru: "Туристическая виза", uz: "Turistik viza" } },
  { code: "g_residency", slug: "ishlash-huquqi-vizasi", funnel: "residency", t: { ru: "Виза и резидентство", uz: "Viza va rezidentlik" } },
];
export const JOB: { code: string; t: T } = { code: "g_job", t: { ru: "Ищу работу за рубежом", uz: "Chet elda ish qidiryapman" } };

export const goalByCode = (c: string) => GOALS.find((g) => g.code === c);
export const goalBySlug = (s: string) => GOALS.find((g) => g.slug === s);
export const q1Options = () => [...GOALS.filter((g) => g.code !== "g_residency" || SHOW_RESIDENCY), JOB];

export const Q1_TITLE: T = { ru: "Что вам нужно?", uz: "Sizga nima kerak?" };
export const Q1_NOTE: T = {
  ru: "Работу за рубежом мы не подбираем, только оформляем визу и помогаем с поступлением.",
  uz: "Biz ish topib bermaymiz, faqat vizani rasmiylashtiramiz.",
};

export const Q2_TITLE: T = { ru: "Какая страна?", uz: "Asosan qaysi davlatga bormoqchisiz?" };
export const COUNTRIES: { code: string; t: T }[] = [
  { code: "c_usa", t: { ru: "США", uz: "AQSH" } },
  { code: "c_uk", t: { ru: "Великобритания", uz: "Buyuk Britaniya" } },
  { code: "c_canada", t: { ru: "Канада", uz: "Kanada" } },
  { code: "c_australia", t: { ru: "Австралия", uz: "Avstraliya" } },
  { code: "c_europe", t: { ru: "Европа (Шенген)", uz: "Yevropa (Shengen)" } },
  { code: "c_asia", t: { ru: "Корея или Япония", uz: "Koreya yoki Yaponiya" } },
  { code: "c_other", t: { ru: "Другая страна или пока не выбрал(а)", uz: "Boshqa / hali tanlamadim" } },
];

export const Q3_TITLE: T = { ru: "На каком вы этапе?", uz: "Hozir qaysi bosqichdasiz?" };
export const STAGES: { code: string; t: T }[] = [
  { code: "s_start", t: { ru: "Пока ничего не готовил(а)", uz: "Hali hech narsa tayyorlamaganman" } },
  { code: "s_docs", t: { ru: "Готовлю документы", uz: "Hujjatlarni tayyorlayapman" } },
  { code: "s_applied", t: { ru: "Уже подал(а), жду ответа", uz: "Topshirganman, javob kutyapman" } },
  { code: "s_refusal", t: { ru: "Мне отказали в визе", uz: "Vizaga rad javobi olganman" } },
];

export const Q3_EMPLOYER_TITLE: T = { ru: "У вас есть работодатель или приглашение за рубежом?", uz: "Chet eldagi ish beruvchingiz yoki taklifnomangiz bormi?" };
export const EMPLOYER: { code: string; t: T }[] = [
  { code: "e_yes", t: { ru: "Да, есть", uz: "Ha, bor" } },
  { code: "e_talks", t: { ru: "Веду переговоры", uz: "Ish beruvchi bilan gaplashyapman" } },
  { code: "e_none", t: { ru: "Пока нет", uz: "Hali yo‘q" } },
];

export const QUESTION_ID = { 1: "goal", 2: "country", 3: "stage" } as const;
