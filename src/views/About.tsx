import Image from "next/image";
import Link from "next/link";
import { Cta, Head, Section } from "@/components/ui";
import { AUTHORS, FACTS, FOUNDED, Ld, WHY, authorLd, orgLd } from "@/lib/company";
import { SITE, href, type Lang } from "@/lib/i18n";

const C = {
  uz: {
    eyebrow: "Biz haqimizda",
    h1: `${FOUNDED}-yildan beri — xorijdagi kelajak uchun strategiya.`,
    sub: "Portfolio Consulting mijozlarga shunchaki hujjat topshirishda emas, balki ularning xorijdagi kelajagi uchun to‘g‘ri strategiya tuzishda yordam beradi. Tavakkalchiliksiz, xatosiz va shaffof yondashuv.",
    dirTitle: "Uch yo‘nalish.",
    dirs: [
      ["/chet-elda-oqish", "Xorijda o‘qish va talaba vizasi", "Bakalavriat, magistratura, til kurslari va foundation: universitet tanlash, CV va Motivation Letter, grant strategiyasi va talaba vizasi."],
      ["/turistik-viza", "Turistik vizalar", "Shengen (Yevropaning 29 davlati), AQSh B1/B2 va boshqa yo‘nalishlar: xatosiz anketa, hujjatlar va suhbatga tayyorgarlik."],
      ["/rezidentlik", "Viza va rezidentlik", "Xorijda uzoq muddat yashash: investitsiya, passiv daromad yoki oila asosida. Mos dastur va hujjatlar."],
    ],
    whyTitle: "Nima uchun aynan Portfolio Consulting.",
    study: ["Natija", "Talaba vizasini noldan oxirigacha to‘liq nazorat qilamiz. Mijozlarimiz orasida hozirgacha o‘qishga kira olmay qolgan talabalar bo‘lmagan."],
    cta: "Bepul konsultatsiya",
    contacts: "Ofis",
    edTitle: "Maqolalar qanday tayyorlanadi.",
    ed: [
      ["Rasmiy manbalar", "To‘lovlar, muddatlar, til talablari va viza qoidalari universitet, elchixona, migratsiya idorasi va grant tashkilotchisining rasmiy saytlaridan olinadi."],
      ["Amaliyot", "Maqolalarni mijozlarning hujjatlari va vizalari bilan har kuni ishlaydigan konsultantlar tayyorlaydi va tekshiradi."],
      ["Yangilanish", "Qoidalar o‘zgarganda matn yangilanadi, sana maqola boshida ko‘rsatiladi. Xato topsangiz, Telegram orqali yozing."],
    ],
  },
  ru: {
    eyebrow: "О нас",
    h1: `С ${FOUNDED} года — стратегия для вашего будущего за рубежом.`,
    sub: "Portfolio Consulting помогает не просто подать документы, а выстроить правильную стратегию для будущего за рубежом. Без рисков, без ошибок, прозрачно.",
    dirTitle: "Три направления.",
    dirs: [
      ["/chet-elda-oqish", "Учёба за рубежом и студенческая виза", "Бакалавриат, магистратура, языковые курсы и foundation: выбор вуза, CV и мотивационное письмо, стратегия по грантам и студенческая виза."],
      ["/turistik-viza", "Туристические визы", "Шенген (29 стран Европы), США B1/B2 и другие направления: анкета без ошибок, документы и подготовка к собеседованию."],
      ["/rezidentlik", "Виза и резидентство", "Долгосрочное проживание за рубежом: через инвестиции, пассивный доход или семью. Подбор программы и документы."],
    ],
    whyTitle: "Почему именно Portfolio Consulting.",
    study: ["Результат", "Студенческую визу ведём от начала до конца. Среди наших клиентов пока не было студентов, которые так и не смогли поступить."],
    cta: "Бесплатная консультация",
    contacts: "Офис",
    edTitle: "Как готовятся статьи.",
    ed: [
      ["Официальные источники", "Стоимость, сроки, языковые требования и визовые правила берём с официальных сайтов вузов, посольств, миграционных ведомств и организаторов грантов."],
      ["Практика", "Статьи готовят и проверяют консультанты, которые каждый день работают с документами и визами клиентов."],
      ["Обновление", "Когда правила меняются, текст обновляется, дата стоит в начале статьи. Нашли ошибку — напишите в Telegram."],
    ],
  },
};

export const ABOUT_META: Record<Lang, { title: string; description: string }> = {
  uz: { title: `Portfolio Consulting haqida: ${FOUNDED}-yildan beri, 2500+ mijoz`, description: `Portfolio Consulting ${FOUNDED}-yildan beri: xorijda o‘qish, turistik vizalar va rezidentlik. 2500+ mijoz, Premium paketda rad bo‘lsa 100% qaytarish.` },
  ru: { title: `О Portfolio Consulting: с ${FOUNDED} года, 2500+ клиентов`, description: `Portfolio Consulting с ${FOUNDED} года: учёба за рубежом, туристические визы и резидентство. 2500+ клиентов, в Premium — 100% возврат при отказе в визе.` },
};

export default function About({ lang }: { lang: Lang }) {
  const c = C[lang];
  return (
    <>
      <Ld
        data={[
          { "@context": "https://schema.org", "@type": "AboutPage", url: SITE.url + href(lang, "/biz-haqimizda"), name: ABOUT_META[lang].title, inLanguage: lang, mainEntity: { ...orgLd(lang), employee: [authorLd("ilhom", lang), authorLd("jasur", lang)] } },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: lang === "uz" ? "Bosh sahifa" : "Главная", item: SITE.url + href(lang) },
              { "@type": "ListItem", position: 2, name: c.eyebrow, item: SITE.url + href(lang, "/biz-haqimizda") },
            ],
          },
        ]}
      />
      <section className="relative -mt-16 overflow-hidden bg-night text-white">
        <Image src="/img/grads-group.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-45" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,31,23,0.97)_0%,rgba(11,31,23,0.8)_50%,rgba(11,31,23,0.45)_100%)]" />
        <div className="wrap relative pb-14 pt-28 md:pt-36">
          <p className="text-[15px] font-semibold text-emerald">{c.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-[38px] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[52px] xl:text-[64px]">{c.h1}</h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.6] text-white/75 md:text-[18px]">{c.sub}</p>
          <div className="mt-12 grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
            {FACTS[lang].map((f) => (
              <div key={f.n}>
                <p className="text-[48px] font-extrabold leading-none tracking-[-0.04em] text-emerald md:text-[60px]">{f.n}</p>
                <p className="mt-2 max-w-[260px] text-[15px] leading-snug text-white/75">{f.t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section>
        <Head title={c.dirTitle} />
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {c.dirs.map(([to, t, d], i) => (
            <Link key={to} href={href(lang, to)} className="group flex flex-col rounded-2xl border border-ink/10 p-7 transition-colors hover:border-ink">
              <span className="text-[13px] font-semibold text-emerald-deep tnum">0{i + 1}</span>
              <p className="mt-3 text-[24px] font-extrabold leading-tight tracking-[-0.02em]">{t}</p>
              <p className="mt-3 flex-1 text-[15px] leading-[1.6] text-ink-2">{d}</p>
              <span className="mt-6 text-[15px] font-semibold text-emerald-deep group-hover:text-ink">{lang === "uz" ? "Batafsil →" : "Подробнее →"}</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="night">
        <Head night title={c.whyTitle} />
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {WHY[lang].map(([t, d]) => (
            <div key={t} className="bg-night p-7">
              <span className="block h-1 w-8 bg-emerald" />
              <p className="mt-4 text-[20px] font-bold text-white">{t}</p>
              <p className="mt-2 text-[15px] leading-[1.6] text-white/65">{d}</p>
            </div>
          ))}
          <div className="bg-night p-7">
            <span className="block h-1 w-8 bg-emerald" />
            <p className="mt-4 text-[20px] font-bold text-white">{c.study[0]}</p>
            <p className="mt-2 text-[15px] leading-[1.6] text-white/65">{c.study[1]}</p>
          </div>
        </div>
      </Section>

      <Section>
        <Head title={c.edTitle} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {(["ilhom", "jasur"] as const).map((id) => (
            <div key={id} id={id} className="rounded-2xl bg-cream p-6">
              <p className="text-[20px] font-bold">{AUTHORS[id][lang]}</p>
              <p className="mt-1 text-[15px] text-ink-2">{AUTHORS[id].role[lang]}</p>
            </div>
          ))}
        </div>
        <div id="tahririyat" className="mt-10 grid gap-4 lg:grid-cols-3">
          {c.ed.map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-ink/10 p-7">
              <p className="text-[20px] font-bold">{t}</p>
              <p className="mt-2 text-[15px] leading-[1.6] text-ink-2">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-cream">
        <div className="wrap flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between md:py-20">
          <div>
            <p className="text-[14px] font-semibold text-ink-3">{c.contacts}</p>
            <p className="mt-1 text-[20px] font-bold">{SITE.address[lang]}</p>
            <a href={SITE.phoneHref} className="mt-1 inline-block text-[18px] font-semibold text-emerald-deep tnum">{SITE.phone}</a>
          </div>
          <Cta href={href(lang, "/#anketa")}>{c.cta} →</Cta>
        </div>
      </section>
    </>
  );
}
