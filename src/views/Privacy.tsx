import Link from "next/link";
import { parse } from "@/components/Prose";
import { orgRef } from "@/lib/company";
import { SITE, href, type Lang } from "@/lib/i18n";


export const PRIVACY_PATH: Record<Lang, string> = { uz: "/maxfiylik-siyosati", ru: "/ru/privacy" };

export function privacyAlternates(lang: Lang) {
  const abs = (l: Lang) => SITE.url + PRIVACY_PATH[l];
  return { canonical: abs(lang), languages: { uz: abs("uz"), ru: abs("ru"), "x-default": abs("uz") } };
}

export const PRIVACY_META: Record<Lang, { title: string; description: string }> = {
  uz: { title: "Maxfiylik siyosati — Portfolio Consulting", description: "«PORTFOLIO CONSULTING» MChJ shaxsiy ma’lumotlarni qanday yig‘ishi, saqlashi va qayta ishlashi." },
  ru: { title: "Политика конфиденциальности — Portfolio Consulting", description: "Как ООО «PORTFOLIO CONSULTING» собирает, хранит и обрабатывает персональные данные." },
};

const C: Record<Lang, { home: string; h1: string; lead: string; body: string }> = {
  uz: {
    home: "Bosh sahifa",
    h1: "Maxfiylik siyosati",
    lead: "«PORTFOLIO CONSULTING» MChJ sayt foydalanuvchilari va mijozlarning shaxsiy ma’lumotlarini qanday qayta ishlashi. Tahrir sanasi: 30.10.2026.",
    body: `
## 1. Shaxsiy ma’lumotlar operatori
- **Nomi:** «PORTFOLIO CONSULTING» MChJ
- **STIR:** 313124921
- **Manzil:** Toshkent sh., Mirobod tumani, Afrosiyob ko‘chasi, 4B
- **Telefon:** +998 97 085 33 30
- **Telegram:** @portfolio_consulting

## 2. Qanday ma’lumotlarni yig‘amiz
- ism;
- telefon raqami;
- anketa javoblari: yo‘nalish, mamlakat, muddatlar, moliyalashtirish;
- Meta reklama shakllari (Facebook, Instagram) orqali qoldirilgan ma’lumotlar;
- Instagram va Telegramdagi yozishmalar.

Pasport ma’lumotlari va hujjatlar nusxalarini sayt va shakllar orqali yig‘maymiz.

## 3. Qayta ishlash maqsadlari
- siz bilan bog‘lanish va so‘rovingiz bo‘yicha maslahat berish;
- siz uchun taklif tayyorlash.

## 4. Topshiriq bo‘yicha qayta ishlovchi
Ma’lumotlarni bizning topshirig‘imiz bo‘yicha marketing va CRM bo‘yicha pudratchi — YaTT MUSURMONOV OTABEK XAYRULLA O‘G‘LI (Jar Agency) qayta ishlaydi.

Ma’lumotlar O‘zbekiston Respublikasi hududidan tashqaridagi serverda joylashgan CRM tizimida standart shartnoma shartlari asosida, O‘zbekiston Respublikasining «Shaxsga doir ma’lumotlar to‘g‘risida»gi Qonuniga (26.03.2026 yildagi O‘RQ-1125-son Qonun tahririda) muvofiq saqlanadi.

## 5. Uchinchi shaxslar
- **Meta Platforms** — Facebook va Instagramdagi reklama shakllari;
- **Telegram** — yozishmalar va arizalar haqidagi bildirishnomalar.

Shaxsiy ma’lumotlarni sotmaymiz.

## 6. Saqlash muddati
Ma’lumotlar qayta ishlash maqsadlariga erishilgunga qadar yoki rozilik qaytarib olingunga qadar, biroq 3 yildan ko‘p bo‘lmagan muddat saqlanadi. Reklama shakllarida qoldirilgan ma’lumotlarni Meta o‘zida 90 kun saqlaydi.

## 7. Sizning huquqlaringiz
Siz haqingizda qanday ma’lumotlar saqlanayotganini bilish, ularni tuzatish yoki o‘chirish, shuningdek ma’lumotlarni qayta ishlashga berilgan rozilikni qaytarib olish huquqiga egasiz. Buning uchun +998 97 085 33 30 telefoni yoki Telegramdagi @portfolio_consulting orqali murojaat qiling.

## 8. Tahrir
Tahrir sanasi: 30.10.2026.
`,
  },
  ru: {
    home: "Главная",
    h1: "Политика конфиденциальности",
    lead: "Как ООО «PORTFOLIO CONSULTING» обрабатывает персональные данные посетителей сайта и клиентов. Редакция от 30.10.2026.",
    body: `
## 1. Оператор персональных данных
- **Наименование:** ООО «PORTFOLIO CONSULTING»
- **СТИР (ИНН):** 313124921
- **Адрес:** г. Ташкент, Мирабадский район, ул. Афросиаб, 4Б
- **Телефон:** +998 97 085 33 30
- **Telegram:** @portfolio_consulting

## 2. Какие данные мы собираем
- имя;
- номер телефона;
- ответы анкеты: направление, страна, сроки, финансирование;
- данные, оставленные в рекламных формах Meta (Facebook, Instagram);
- переписку с нами в Instagram и Telegram.

Паспортные данные и копии документов через сайт и формы мы не собираем.

## 3. Цели обработки
- связаться с вами и проконсультировать по вашему запросу;
- подготовить для вас предложение.

## 4. Обработчик по нашему поручению
Данные по нашему поручению обрабатывает подрядчик по маркетингу и CRM — ИП MUSURMONOV OTABEK XAYRULLA O‘G‘LI (Jar Agency).

Данные хранятся в CRM на сервере за пределами Республики Узбекистан на основании стандартных договорных условий в соответствии с Законом Республики Узбекистан «О персональных данных» (в редакции Закона ЗРУ-1125 от 26.03.2026).

## 5. Третьи лица
- **Meta Platforms** — рекламные формы в Facebook и Instagram;
- **Telegram** — переписка и уведомления о заявках.

Мы не продаём персональные данные.

## 6. Срок хранения
Данные хранятся до достижения целей обработки или до отзыва согласия, но не дольше 3 лет. Данные из рекламных форм Meta хранит у себя 90 дней.

## 7. Ваши права
Вы можете узнать, какие данные о вас мы храним, исправить или удалить их, а также отозвать согласие на обработку. Для этого свяжитесь с нами по телефону +998 97 085 33 30 или в Telegram @portfolio_consulting.

## 8. Редакция
Дата редакции: 30.10.2026.
`,
  },
};

export default function Privacy({ lang }: { lang: Lang }) {
  const c = C[lang];
  const { nodes } = parse(c.body);
  const url = SITE.url + PRIVACY_PATH[lang];
  return (
    <article className="wrap py-10 md:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            { "@context": "https://schema.org", "@type": "WebPage", url, name: c.h1, inLanguage: lang, dateModified: "2026-10-30", publisher: orgRef },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: c.home, item: SITE.url + href(lang) },
                { "@type": "ListItem", position: 2, name: c.h1, item: url },
              ],
            },
          ]),
        }}
      />
      <nav className="text-[13.5px] text-ink-3">
        <Link href={href(lang)} className="hover:text-ink">
          {c.home}
        </Link>{" "}
        / {c.h1}
      </nav>
      <div className="mt-6 min-w-0 max-w-[720px]">
        <h1 className="text-balance text-[32px] font-extrabold leading-[1.05] tracking-[-0.035em] md:text-[48px]">{c.h1}</h1>
        <p className="mt-4 text-[18px] leading-[1.55] text-ink-2">{c.lead}</p>
        <div className="prose-pc mt-8">{nodes}</div>
      </div>
    </article>
  );
}
