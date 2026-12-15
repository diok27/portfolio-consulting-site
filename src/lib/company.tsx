import type { Lang } from "./i18n";

export const FOUNDED = 2009;
export const CLIENTS = "2500+";

export const FACTS: Record<Lang, { n: string; t: string }[]> = {
  uz: [
    { n: String(FOUNDED), t: "yildan beri faoliyat yuritib kelamiz" },
    { n: CLIENTS, t: "muvaffaqiyatli mijoz" },
    { n: "100%", t: "Premium paketda viza chiqmasa — to‘lov qaytariladi" },
  ],
  ru: [
    { n: String(FOUNDED), t: "год основания компании" },
    { n: CLIENTS, t: "успешных клиентов" },
    { n: "100%", t: "возврат оплаты в Premium-пакете, если виза не выдана" },
  ],
};

export const VISA_GUARANTEE: Record<Lang, string> = {
  uz: "Vizani konsul beradi va qarorni hech kim oldindan bilmaydi. Shuning uchun Premium paketlarda xavfni o‘zimiz olamiz: viza chiqmasa, xizmat uchun to‘langan mablag‘ 100% qaytariladi. Shartlari shartnomada yoziladi.",
  ru: "Визу выдаёт консул, и его решение заранее не знает никто. Поэтому в Premium-пакетах риск берём на себя: если виза не выдана, оплата за услугу возвращается на 100%. Условия прописываем в договоре.",
};

export const WHY: Record<Lang, [string, string][]> = {
  uz: [
    ["Ishonchli kafolat", "Premium paketlarimizda viza chiqmasa, xizmat uchun to‘lov 100% qaytariladi."],
    ["Xatosiz anketa va hujjatlar", "Bitta imlo xatosi yoki noto‘g‘ri sana butun vizaning rad etilishiga sabab bo‘lishi mumkin. Barcha xavflarni oldindan bartaraf etamiz."],
    ["A dan Z gacha nazorat", "Mijozni yolg‘iz qoldirmaymiz: universitet yoki davlat tanlashdan tortib, viza chiqqunga qadar yoningizdamiz."],
    ["Individual yondashuv", "Shablon ishlatmaymiz: har bir universitet, dastur va konsullik uchun hujjatlar alohida tayyorlanadi."],
    ["Tajribali mutaxassislar", "Jamoamizda o‘zlari xorijda o‘qib va yashab kelgan ekspertlar ishlaydi."],
  ],
  ru: [
    ["Надёжная гарантия", "В Premium-пакетах, если виза не выдана, оплата за услугу возвращается на 100%."],
    ["Анкеты и документы без ошибок", "Одна опечатка или неверная дата может стоить всей визы. Убираем такие риски заранее."],
    ["Контроль от А до Я", "Не оставляем клиента одного: от выбора вуза или страны до готовой визы мы рядом."],
    ["Индивидуальный подход", "Без шаблонов: документы готовим отдельно под каждый вуз, программу и консульство."],
    ["Опытные специалисты", "В команде эксперты, которые сами учились и жили за рубежом."],
  ],
};

export const ORG_ID = "https://portfolio-consulting.uz/#org";

export function orgLd(lang: Lang) {
  const ru = lang === "ru";
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: "Portfolio Consulting",
    legalName: "«PORTFOLIO CONSULTING» MChJ",
    taxID: "313124921",
    url: "https://portfolio-consulting.uz",
    logo: "https://portfolio-consulting.uz/icon.svg",
    image: "https://portfolio-consulting.uz/opengraph-image",
    foundingDate: String(FOUNDED),
    telephone: "+998970853330",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: ru ? "ул. Афросиаб, 4Б" : "Afrosiyob ko‘chasi, 4B",
      addressLocality: ru ? "Ташкент" : "Toshkent",
      addressCountry: "UZ",
    },
    areaServed: { "@type": "Country", name: ru ? "Узбекистан" : "O‘zbekiston" },
    knowsAbout: ru
      ? ["Поступление в зарубежные университеты", "Гранты и стипендии", "Студенческая виза", "Туристическая виза", "Вид на жительство"]
      : ["Chet el universitetlariga qabul", "Grantlar va stipendiyalar", "Talaba vizasi", "Turistik viza", "Rezidentlik"],
    sameAs: ["https://www.instagram.com/portfolio.consulting/", "https://t.me/Portfolio_Consulting"],
  };
}

export const orgRef = { "@type": "Organization", "@id": ORG_ID, name: "Portfolio Consulting", url: "https://portfolio-consulting.uz" } as const;

export function Ld({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export const AUTHORS = {
  ilhom: { uz: "Ilhom", ru: "Ильхом", role: { uz: "xorijda o‘qish va grantlar bo‘yicha konsultant", ru: "консультант по учёбе за рубежом и грантам" } },
  jasur: { uz: "Jasur", ru: "Жасур", role: { uz: "vizalar va rezidentlik bo‘yicha konsultant", ru: "консультант по визам и резидентству" } },
} as const;
export type AuthorId = keyof typeof AUTHORS;
export const authorOf = (cat: string): AuthorId => (cat === "visa" || cat === "migration" ? "jasur" : "ilhom");

export function authorLd(id: AuthorId, lang: Lang) {
  const a = AUTHORS[id];
  return {
    "@type": "Person",
    "@id": `https://portfolio-consulting.uz/biz-haqimizda#${id}`,
    name: a[lang],
    jobTitle: a.role[lang],
    url: "https://portfolio-consulting.uz" + (lang === "ru" ? "/ru" : "") + "/biz-haqimizda#tahririyat",
    worksFor: { "@id": ORG_ID },
  };
}
