export const MANAGER_URL = "https://t.me/Portfolio_Menejer";
export const MANAGER_HANDLE = "@Portfolio_Menejer";
export const MESSAGE_MAX = 350;

type L = "uz" | "ru";
type Pair = Record<L, string>;

export const GOAL_SHORT: Record<string, Pair> = {
  g_study: { ru: "учёба или грант", uz: "o‘qish yoki grant" },
  g_student_visa: { ru: "студенческая виза", uz: "talaba vizasi" },
  g_tourist: { ru: "туристическая виза", uz: "turistik viza" },
  g_residency: { ru: "виза и резидентство", uz: "viza va rezidentlik" },
};

export const COUNTRY_SHORT: Record<string, Pair> = {
  c_usa: { ru: "США", uz: "AQSH" },
  c_uk: { ru: "Великобритания", uz: "Buyuk Britaniya" },
  c_canada: { ru: "Канада", uz: "Kanada" },
  c_australia: { ru: "Австралия", uz: "Avstraliya" },
  c_europe: { ru: "Европа (Шенген)", uz: "Yevropa (Shengen)" },
  c_asia: { ru: "Корея или Япония", uz: "Koreya yoki Yaponiya" },
  c_other: { ru: "другая страна", uz: "boshqa davlat" },
};

export const STAGE_SHORT: Record<string, Pair> = {
  s_start: { ru: "пока ничего не готовил(а)", uz: "hali hech narsa tayyorlamaganman" },
  s_docs: { ru: "готовлю документы", uz: "hujjatlarni tayyorlayapman" },
  s_applied: { ru: "уже подал(а), жду ответа", uz: "topshirganman, javob kutyapman" },
  s_refusal: { ru: "мне отказали в визе", uz: "vizaga rad javobi olganman" },
};

export const EMPLOYER_SHORT: Record<string, Pair> = {
  e_yes: { ru: "есть", uz: "bor" },
  e_talks: { ru: "веду переговоры", uz: "muzokara olib boryapman" },
  e_none: { ru: "пока нет", uz: "hozircha yo‘q" },
};

export type QuizAnswers = { q1: string; q2: string; q3: string };

export function displayCode(code: string): string {
  return code.replace(/^PC-/, "");
}

export function cleanCreative(raw: string | undefined): string {
  return (raw ?? "").replace(/[^A-Za-z\u0400-\u04FF0-9 _.-]/g, "").trim().slice(0, 40).trim();
}

export function buildManagerMessage(lang: L, a: QuizAnswers, code: string, creative?: string): string {
  const ru = lang === "ru";
  const n = displayCode(code);
  const lines = ru
    ? [`Здравствуйте! Пишу по заявке № ${n} с сайта Portfolio Consulting.`, `Что нужно: ${GOAL_SHORT[a.q1][lang]}`, `Страна: ${COUNTRY_SHORT[a.q2][lang]}`]
    : [`Assalomu alaykum! Portfolio Consulting saytidagi № ${n} arizam bo‘yicha yozyapman.`, `Nima kerak: ${GOAL_SHORT[a.q1][lang]}`, `Davlat: ${COUNTRY_SHORT[a.q2][lang]}`];
  lines.push(
    a.q1 === "g_residency"
      ? `${ru ? "Работодатель или приглашение" : "Ish beruvchi yoki taklifnoma"}: ${EMPLOYER_SHORT[a.q3][lang]}`
      : `${ru ? "Этап" : "Bosqich"}: ${STAGE_SHORT[a.q3][lang]}`,
  );
  const c = cleanCreative(creative);
  if (c) lines.push(`${ru ? "Реклама" : "Reklama"}: ${c}`);
  return lines.join("\n");
}

export function buildTelegramUrl(text: string): string {
  return `${MANAGER_URL}?text=${encodeURIComponent(text)}`;
}

export function sourceUrl(lang: L, page: "home" | "study"): string {
  const label =
    lang === "ru"
      ? `Здравствуйте! Пишу с сайта, страница: ${page === "home" ? "главная" : "учёба"}.`
      : `Assalomu alaykum! Saytdan yozyapman, sahifa: ${page === "home" ? "bosh sahifa" : "o‘qish"}.`;
  return buildTelegramUrl(label);
}
