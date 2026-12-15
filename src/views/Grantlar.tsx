import Image from "next/image";
import Link from "next/link";
import { Cta, Faq, FaqLd, Head, Section } from "@/components/ui";
import { ARTICLES } from "@/lib/articles";
import { href, type Lang } from "@/lib/i18n";

const PROGRAMS = [
  "turkiye-burslari",
  "el-yurt-umidi",
  "stipendium-hungarikum",
  "daad-stipendiyasi",
  "gks-koreya-granti",
  "mext-yaponiya-granti",
  "chevening",
  "fulbright",
  "erasmus-mundus",
  "csc-xitoy-hukumat-granti",
  "campus-france-eiffel",
  "global-ugrad",
];

const C = {
  uz: {
    eyebrow: "Grantlar va scholarship",
    h1: "To‘liq grant — bu strategiya natijasi.",
    sub: "Birinchi savol «qaysi grantga topshiraman?» emas, «mening profilim qaysi grant uchun kuchli?». Shu savoldan boshlaymiz.",
    cta: "Grant imkoniyatimni baholash",
    covers: { title: "Full scholarship nimalarni qoplashi mumkin.", items: ["O‘qish to‘lovi", "Oylik stipendiya", "Tibbiy sug‘urta", "Aviachipta", "Viza konsullik to‘lovi"], note: "Mijozlarimiz natijalarida shu xarajatlarning barchasi qoplangan grantlar bor." },
    types: {
      title: "Uch xil moliyalashtirish.",
      items: [
        ["Scholarship", "Akademik natija, iste’dod, liderlik uchun. «Siz kuchli nomzodsiz» degan baho."],
        ["Grant", "Dastur yoki tashkilot beradi: soha, davlat yoki maqsadga bog‘liq talablar bilan."],
        ["Financial aid", "Oilaning moliyaviy holatiga qarab — ayniqsa AQSh universitetlarida."],
      ],
    },
    progTitle: "Hukumat va xalqaro dasturlar.",
    progLead: "O‘zbekistondan topshirish mumkin bo‘lgan asosiy dasturlar bo‘yicha batafsil qo‘llanmalar.",
    moreTitle: "Grant strategiyasi bo‘yicha.",
    faq: [
      ["Grantni kafolatlaysizmi?", "Yo‘q. Grantni komissiya beradi. Biz profilingizga mos grantlarni tanlaymiz va hujjatlarni aynan shu grant talablariga moslab tayyorlaymiz."],
      ["GPA’im ideal emas — grant olish mumkinmi?", "Ko‘p holatlarda — ha. Ayrim scholarship’larda research, loyihalar, ish tajribasi yoki liderlik GPA’dan ham muhimroq."],
      ["Nechta grantga topshirish kerak?", "Bitta grantga umid bog‘lash xavfli. Odatda hukumat granti va 8–12 ta universitetning o‘z grantlari parallel rejalashtiriladi."],
      ["Qachon boshlash kerak?", "Intake’dan 12–18 oy oldin. Ko‘p grantlar universitet muddatidan oldin yopiladi."],
    ],
  },
  ru: {
    eyebrow: "Гранты и стипендии",
    h1: "Полный грант — результат стратегии.",
    sub: "Первый вопрос — не «на какой грант подать?», а «для какого гранта мой профиль сильный?». С него и начинаем.",
    cta: "Оценить шансы на грант",
    covers: { title: "Что может покрывать full scholarship.", items: ["Оплата обучения", "Ежемесячная стипендия", "Медицинская страховка", "Авиабилеты", "Консульский сбор за визу"], note: "Среди результатов наших клиентов есть гранты, покрывавшие все эти расходы." },
    types: {
      title: "Три вида финансирования.",
      items: [
        ["Scholarship", "За академические результаты, талант, лидерство. Оценка «вы сильный кандидат»."],
        ["Grant", "Даёт программа или организация — с требованиями по области, стране или цели."],
        ["Financial aid", "По финансовому положению семьи — особенно в университетах США."],
      ],
    },
    progTitle: "Государственные и международные программы.",
    progLead: "Подробные гайды по основным программам, на которые можно подать из Узбекистана.",
    moreTitle: "О грантовой стратегии.",
    faq: [
      ["Вы гарантируете грант?", "Нет. Грант даёт комиссия. Мы подбираем гранты под ваш профиль и готовим документы именно под требования этого гранта."],
      ["GPA не идеальный — можно получить грант?", "Во многих случаях да. В некоторых стипендиях research, проекты, опыт работы или лидерство важнее GPA."],
      ["На сколько грантов подавать?", "Ставить на один грант рискованно. Обычно параллельно планируют государственный грант и собственные гранты 8–12 вузов."],
      ["Когда начинать?", "За 12–18 месяцев до intake. Многие гранты закрываются раньше срока поступления."],
    ],
  },
};

export default function Grantlar({ lang }: { lang: Lang }) {
  const c = C[lang];
  const faq = c.faq as [string, string][];
  const progs = PROGRAMS.map((s) => ARTICLES.find((a) => a.slug === s)).filter((a) => !!a);
  const more = ARTICLES.filter((a) => a.cat === "grant" && !PROGRAMS.includes(a.slug));
  return (
    <>
      <FaqLd items={faq} />
      <section className="relative -mt-16 overflow-hidden bg-night text-white">
        <Image src="/img/oxford-ivy.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,31,23,0.96)_0%,rgba(11,31,23,0.8)_50%,rgba(11,31,23,0.35)_100%)]" />
        <div className="wrap relative pb-20 pt-32 md:pb-28 md:pt-40">
          <p className="text-[15px] font-semibold text-emerald">{c.eyebrow}</p>
          <h1 className="mt-5 max-w-3xl text-[42px] font-extrabold leading-[0.97] tracking-[-0.045em] sm:text-[56px] xl:text-[68px]">{c.h1}</h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.6] text-white/75 md:text-[18px]">{c.sub}</p>
          <div className="mt-8">
            <Cta href={href(lang, "/chet-elda-oqish#anketa")} variant="light">
              {c.cta} →
            </Cta>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Head title={c.covers.title} lead={c.covers.note} />
          <ul className="reveal divide-y divide-line border-y border-line">
            {c.covers.items.map((g) => (
              <li key={g} className="flex items-center justify-between py-4 text-[17px] font-medium">
                {g}
                <svg viewBox="0 0 24 24" className="size-5 text-emerald" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="alt">
        <Head title={c.types.title} />
        <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-3">
          {c.types.items.map(([t, d]) => (
            <div key={t} className="reveal bg-paper p-6">
              <p className="text-[19px] font-semibold">{t}</p>
              <p className="mt-2 text-[15px] leading-[1.6] text-ink-2">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Head title={c.progTitle} lead={c.progLead} />
        <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {progs.map((a) => (
            <li key={a.slug} className="border-b border-line">
              <Link href={href(lang, `/maqolalar/${a.slug}`)} className="group block py-4">
                <span className="text-[16px] font-semibold leading-snug group-hover:text-emerald-deep">{a[lang].t}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-[20px] font-bold">{c.moreTitle}</p>
        <ul className="mt-4 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((a) => (
            <li key={a.slug} className="border-b border-line">
              <Link href={href(lang, `/maqolalar/${a.slug}`)} className="block py-4 text-[15px] font-medium text-ink-2 hover:text-emerald-deep">
                {a[lang].t}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="alt">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <Head title={lang === "uz" ? "Savollar." : "Вопросы."} />
            <div className="mt-6">
              <Cta href={href(lang, "/chet-elda-oqish#anketa")}>{c.cta}</Cta>
            </div>
          </div>
          <Faq items={faq} />
        </div>
      </Section>
    </>
  );
}
