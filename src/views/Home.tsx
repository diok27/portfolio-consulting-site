import Image from "next/image";
import Link from "next/link";
import CountryShowcase from "@/components/CountryShowcase";
import TgDirect from "@/components/TgDirect";
import HomeForm from "@/components/HomeForm";
import { Mark } from "@/components/Logo";
import Passport from "@/components/Passport";
import ThesisWords from "@/components/ThesisWords";
import { Faq, FaqLd } from "@/components/ui";
import { FACTS, Ld, ORG_ID, WHY, orgLd } from "@/lib/company";
import { SITE, href, type Lang } from "@/lib/i18n";


const ADMITS = ["Stanford", "MIT", "LSE", "Columbia", "UCL", "Yale", "Imperial College"];

const C = {
  uz: {
    kicker: "Portfolio Consulting · Toshkent",
    h1: ["Xorijda o‘qish,", "vizalar va rezidentlik."],
    h1b: "2009-yildan beri · 2500+ mijoz.",
    words: ["O‘qish.", "Grant.", "Viza."] as [string, string, string],
    sub: "Xorijdagi kelajagingiz uchun to‘g‘ri strategiya: universitet va grant, talaba vizasi, Shengen va AQSh turistik vizalari, uzoq muddatli yashash. Shablonsiz, xatosiz va shaffof.",
    tg: "Telegramda yozish",
    trust: "Mijozlarimiz qabul qilingan universitetlardan ayrimlari",
    halves: {
      kicker: "Uch yo‘nalish",
      title: "Qayerdan boshlaysiz?",
      study: {
        tag: "01 · O‘qish",
        title: "Xorijda o‘qish va talaba vizasi",
        items: ["Bakalavriat, magistratura, til kurslari va foundation", "AQSh, Buyuk Britaniya, Yevropa, Koreya, Yaponiya va boshqalar", "Har bir dastur uchun alohida CV va Motivation Letter", "Grant strategiyasi va talaba vizasi oxirigacha"],
        cta: "Xorijda o‘qish",
        sub: "Talaba vizasi",
      },
      visa: {
        tag: "02 · Sayohat",
        title: "Turistik vizalar",
        items: ["Shengen — Yevropaning 29 davlati", "AQSh B1/B2 va boshqa yo‘nalishlar", "DS-160 va konsullik anketalari xatosiz", "Bron, sug‘urta va suhbatga tayyorgarlik"],
        cta: "Turistik vizalar",
        sub: "Shengen vizasi",
      },
      res: {
        tag: "03 · Yashash",
        title: "Viza va rezidentlik",
        items: ["Investitsiya, passiv daromad yoki oila orqali yashash", "Maqsadga mos viza turini tanlash", "Huquqiy va amaliy ko‘mak", "Hujjat va keysni davlat talablariga moslash"],
        cta: "Viza va rezidentlik",
        sub: "Biz haqimizda",
      },
    },
    funding: {
      kicker: "Moliyalashtirish",
      title: "Grant, scholarship, financial aid — uch xil pul.",
      lead: "Ularni chalkashtirish — eng qimmat xatolardan biri. Har biri boshqa nomzodni qidiradi va boshqa hujjat talab qiladi.",
      items: [
        ["Scholarship", "Akademik natija, iste’dod va liderlik uchun. Universitet yoki fond beradi."],
        ["Grant", "Hukumat yoki tashkilot dasturi: Türkiye Bursları, El-yurt umidi, DAAD, GKS, Chevening."],
        ["Financial aid", "Oilaning moliyaviy holatiga qarab — ayniqsa AQSh universitetlarida, CSS Profile orqali."],
      ],
      link: "Grantlar va scholarship",
    },
    passport: {
      kicker: "Ikki shtamp",
      title: "Offer — birinchi shtamp. Viza — ikkinchisi.",
      lead: "Ko‘pchilik ularni ikki xil kompaniyada yig‘adi va ikkinchi bosqichda qoqiladi: konsul universitet tanlovi va moliyani boshqacha o‘qiydi. Biz ikkalasini bitta jamoa bilan, bitta mantiqda yig‘amiz.",
      a: "Offer olish",
      b: "Viza olish",
    },
    ring: {
      kicker: "Holistic review",
      title: "GPA — oltidan biri.",
      lead: "Admission committee butun profilni ko‘radi. Shuning uchun GPA’si pastroq, lekin profili qiziqroq student ko‘pincha yutadi.",
      center: ["GPA", "1 / 6"] as [string, string],
      items: [
        ["Akademik natija", "GPA va tanlangan yo‘nalishga mos fanlardagi natijalar. Muhim — lekin yagona emas."],
        ["Ingliz tili", "IELTS, TOEFL yoki boshqa sertifikat — eshikni ochadi, qarorni hal qilmaydi."],
        ["Yutuqlar", "Olimpiadalar, tanlovlar, sertifikatlar — profilni boshqalardan ajratadi."],
        ["Extracurricular", "Volontyorlik, tashkilotlar, shaxsiy loyihalar. Ko‘p emas — chuqur va uzoq muddatli."],
        ["Tajriba", "Magistratura va PhD uchun ish va research tajribasi ko‘pincha hal qiluvchi."],
        ["Motivatsiya", "Nega shu yo‘nalish va keyin nima — CV va Motivation Letter shu savolga javob beradi."],
      ] as [string, string][],
    },
    route: {
      kicker: "Marshrut",
      title: "Profildan vizagacha — bitta reja.",
      lead: "O‘qish va viza alohida jarayon emas: universitet tanlovi va moliya rejasi keyin konsul oldida ham ishlaydi. Shuning uchun ikkalasini birga rejalashtiramiz.",
      stops: [
        ["TAS", "Profil tahlili", "Birinchi konsultatsiya"],
        ["01", "Universitet", "Reach / target / safe"],
        ["02", "Grant", "Moliyalashtirish rejasi"],
        ["03", "Application", "CV · SOP · esse"],
        ["04", "Offer", "I-20 · CAS · Zulassung"],
        ["05", "Viza", "Moliya · anketa · intervyu"],
        ["GO", "Jo‘nash", "Kampusgacha"],
      ],
    },
    faqTitle: "Ko‘p so‘raladigan savollar",
    faq: [
      ["Faqat viza bo‘yicha murojaat qilsa bo‘ladimi?", "Ha. Talaba vizasi — alohida to‘liq xizmat. Offer, I-20 yoki CAS boshqa joyda olingan bo‘lsa ham, viza bosqichini boshidan oxirigacha olib boramiz."],
      ["Qabul yoki vizani kafolatlaysizmi?", "Qabul haqida universitet, viza haqida konsul qaror qiladi. Lekin Premium paketlarda xavfni o‘zimiz olamiz: viza chiqmasa, xizmat uchun to‘lov 100% qaytariladi (shartlari shartnomada). Mijozlarimiz orasida hozirgacha o‘qishga kira olmay qolgan talabalar bo‘lmagan."],
      ["Turistik viza ham qilasizmi?", "Ha. Shengen (Yevropaning 29 davlati), AQSh B1/B2 va boshqa yo‘nalishlar: anketa, moliya hujjatlari, bron, sug‘urta va konsullik suhbatiga tayyorgarlik."],
      ["Xorijda uzoq muddat yashash uchun yordam berasizmi?", "Ha, «Viza va rezidentlik» yo‘nalishida: investitsiya, passiv daromad yoki oila asosida mos dasturni tanlaymiz va hujjatlarni davlat talablariga moslab tayyorlaymiz."],
      ["Grant, scholarship va financial aid farqi nima?", "Scholarship — natija va iste’dod uchun, grant — hukumat yoki tashkilot dasturi, financial aid — oilaning moliyaviy holatiga qarab beriladi. Har biriga boshqa strategiya kerak."],
      ["Qachon boshlash kerak?", "O‘qish uchun — intake’dan 12–18 oy oldin. Viza uchun — offer kelishi bilan: moliya hujjatlari va elchixona navbati vaqt oladi."],
      ["Qaysi davlatlar bilan ishlaysiz?", "O‘qish uchun — AQSh, Buyuk Britaniya, Yevropa davlatlari, Janubiy Koreya, Yaponiya va boshqalar. Turistik viza — Shengen hududi, AQSh va boshqa mashhur yo‘nalishlar."],
      ["Avval viza rad etilgan bo‘lsa-chi?", "Avval rad sababini tahlil qilamiz, keyin qayta topshirish mantiqli yoki yo‘qligini halol aytamiz va yangi paket tayyorlaymiz."],
      ["Konsultatsiya qanday o‘tadi?", "Anketadan keyin menejer qo‘ng‘iroq qiladi, so‘ng konsultant bilan chuqur konsultatsiya: profil yoki viza holati tahlili, real imkoniyatlar va individual taklif."],
    ] as [string, string][],
    final: ["O‘qish, sayohat yoki ko‘chish — qayerdan boshlaymiz?", "2 daqiqalik anketa — konsultant holatingizni ko‘rib, birinchi qadamni aytadi."],
    finalCta: "Anketani to‘ldirish",
  },
  ru: {
    kicker: "Portfolio Consulting · Ташкент",
    h1: ["Учёба за рубежом,", "визы и резидентство."],
    h1b: "С 2009 года · 2500+ клиентов.",
    words: ["Учёба.", "Грант.", "Виза."] as [string, string, string],
    sub: "Правильная стратегия для будущего за рубежом: вуз и грант, студенческая виза, туристические визы в Шенген и США, долгосрочное проживание. Без шаблонов, без ошибок, прозрачно.",
    tg: "Написать в Telegram",
    trust: "Некоторые университеты, куда поступили наши клиенты",
    halves: {
      kicker: "Три направления",
      title: "С чего начнём?",
      study: {
        tag: "01 · Учёба",
        title: "Учёба за рубежом и студенческая виза",
        items: ["Бакалавриат, магистратура, языковые курсы и foundation", "США, Великобритания, Европа, Корея, Япония и другие", "CV и мотивационное письмо отдельно под каждую программу", "Стратегия по грантам и студенческая виза до конца"],
        cta: "Учёба за рубежом",
        sub: "Студенческая виза",
      },
      visa: {
        tag: "02 · Поездки",
        title: "Туристические визы",
        items: ["Шенген — 29 стран Европы", "США B1/B2 и другие направления", "DS-160 и консульские анкеты без ошибок", "Брони, страховка и подготовка к собеседованию"],
        cta: "Туристические визы",
        sub: "Шенгенская виза",
      },
      res: {
        tag: "03 · Жизнь",
        title: "Виза и резидентство",
        items: ["ВНЖ через инвестиции, пассивный доход или семью", "Тип визы под вашу цель", "Правовая и практическая помощь", "Документы и кейс под требования страны"],
        cta: "Виза и резидентство",
        sub: "О нас",
      },
    },
    funding: {
      kicker: "Финансирование",
      title: "Grant, scholarship, financial aid — это разные деньги.",
      lead: "Путать их — одна из самых дорогих ошибок. Каждый ищет своего кандидата и требует своих документов.",
      items: [
        ["Scholarship", "За академические результаты, талант и лидерство. Даёт университет или фонд."],
        ["Grant", "Программа государства или организации: Türkiye Bursları, El-yurt umidi, DAAD, GKS, Chevening."],
        ["Financial aid", "По финансовому положению семьи — особенно в вузах США, через CSS Profile."],
      ],
      link: "Гранты и стипендии",
    },
    passport: {
      kicker: "Два штампа",
      title: "Оффер — первый штамп. Виза — второй.",
      lead: "Многие собирают их в двух разных компаниях и спотыкаются на втором шаге: консул читает выбор вуза и финансы по-своему. Мы собираем оба одной командой и в одной логике.",
      a: "Получить оффер",
      b: "Получить визу",
    },
    ring: {
      kicker: "Holistic review",
      title: "GPA — один из шести.",
      lead: "Приёмная комиссия оценивает профиль целиком. Поэтому студент с GPA ниже, но с более интересным профилем часто выигрывает.",
      center: ["GPA", "1 / 6"] as [string, string],
      items: [
        ["Академические результаты", "GPA и оценки по профильным предметам. Важно — но не единственное."],
        ["Английский", "IELTS, TOEFL или другой сертификат — открывает дверь, но не решает."],
        ["Достижения", "Олимпиады, конкурсы, сертификаты — выделяют профиль среди других."],
        ["Extracurricular", "Волонтёрство, организации, свои проекты. Не много — а глубоко и долго."],
        ["Опыт", "Для магистратуры и PhD работа и research часто решают исход."],
        ["Мотивация", "Почему это направление и что дальше — на это отвечают CV и мотивационное письмо."],
      ] as [string, string][],
    },
    route: {
      kicker: "Маршрут",
      title: "От профиля до визы — один план.",
      lead: "Учёба и виза — не два отдельных процесса: выбор вуза и финансовый план потом работают и перед консулом. Поэтому планируем их вместе.",
      stops: [
        ["TAS", "Анализ профиля", "Первая консультация"],
        ["01", "Университет", "Reach / target / safe"],
        ["02", "Грант", "План финансирования"],
        ["03", "Подача", "CV · SOP · эссе"],
        ["04", "Оффер", "I-20 · CAS · Zulassung"],
        ["05", "Виза", "Финансы · анкета · интервью"],
        ["GO", "Вылет", "До кампуса"],
      ],
    },
    faqTitle: "Частые вопросы",
    faq: [
      ["Можно обратиться только за визой?", "Да. Студенческая виза — отдельная полная услуга. Даже если оффер, I-20 или CAS получены без нас, ведём визовый этап от начала до конца."],
      ["Вы гарантируете поступление или визу?", "О зачислении решает университет, о визе — консул. Но в Premium-пакетах риск берём на себя: если виза не выдана, оплата за услугу возвращается на 100% (условия — в договоре). Среди наших клиентов пока не было студентов, которые так и не смогли поступить."],
      ["Вы оформляете туристические визы?", "Да. Шенген (29 стран Европы), США B1/B2 и другие направления: анкета, финансовые документы, брони, страховка и подготовка к собеседованию."],
      ["Помогаете с переездом на долгий срок?", "Да, это направление «Виза и резидентство»: по основанию — инвестиции, пассивный доход или семья — подбираем программу и готовим документы под требования страны."],
      ["Чем отличаются grant, scholarship и financial aid?", "Scholarship — за результаты и талант, grant — программа государства или организации, financial aid — по финансовому положению семьи. Под каждый нужна своя стратегия."],
      ["Когда начинать?", "Для учёбы — за 12–18 месяцев до intake. Для визы — как только пришёл оффер: финансовые документы и очередь в посольство требуют времени."],
      ["С какими странами работаете?", "Учёба — США, Великобритания, страны Европы, Южная Корея, Япония и другие. Туристические визы — Шенгенская зона, США и другие популярные направления."],
      ["А если уже был отказ в визе?", "Сначала разбираем причину отказа, затем честно говорим, есть ли смысл подавать снова, и готовим новый пакет."],
      ["Как проходит консультация?", "После анкеты звонит менеджер, затем подробная консультация с консультантом: разбор профиля или визовой ситуации, реальные шансы и индивидуальное предложение."],
    ] as [string, string][],
    final: ["Учёба, поездка или переезд — с чего начнём?", "Анкета на 2 минуты — консультант посмотрит вашу ситуацию и скажет первый шаг."],
    finalCta: "Заполнить анкету",
  },
};

const Kicker = ({ children, light = false }: { children: React.ReactNode; light?: boolean }) => (
  <p className={`text-[15px] font-semibold ${light ? "text-emerald" : "text-emerald-deep"}`}>{children}</p>
);

const H2 = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`text-balance text-[32px] font-extrabold leading-[1.02] tracking-[-0.035em] md:text-[52px] ${className}`}>{children}</h2>
);

const PLANE = "M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z";

export default function Home({ lang }: { lang: Lang }) {
  const c = C[lang];
  const halves = [
    { ...c.halves.study, img: "/img/grads-group.jpg", to: "/chet-elda-oqish", subTo: "/talaba-vizasi" },
    { ...c.halves.visa, img: "/img/plane-wing.jpg", to: "/turistik-viza", subTo: "/turistik-viza/shengen" },
    { ...c.halves.res, img: "/img/plane-window.jpg", to: "/rezidentlik", subTo: "/biz-haqimizda" },
  ];
  const whyTitle = lang === "uz" ? "Nima uchun aynan Portfolio Consulting." : "Почему именно Portfolio Consulting.";
  return (
    <>
      <FaqLd items={c.faq} />
      <Ld
        data={[
          orgLd(lang),
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": SITE.url + "/#website",
            url: SITE.url + (lang === "ru" ? href(lang) : ""),
            name: SITE.name,
            inLanguage: lang,
            publisher: { "@id": ORG_ID },
          },
        ]}
      />

      <section className="relative -mt-16 overflow-hidden bg-night text-white">
        <Image src="/img/hero-stanford-arcade.jpg" alt="" fill priority sizes="100vw" className="hero-kb object-cover object-center opacity-70" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,31,23,0.96)_0%,rgba(11,31,23,0.8)_42%,rgba(11,31,23,0.4)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />

        <div className="wrap relative grid gap-10 pb-12 pt-28 md:pt-32 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:pb-16">
          <div className="flex min-w-0 flex-col justify-center">
            <h1 className="text-[42px] font-extrabold leading-[0.97] tracking-[-0.045em] sm:text-[56px] xl:text-[68px]">
              {c.h1[0]}
              <br />
              {c.h1[1]}
            </h1>
            <p className="mt-4 text-[20px] font-bold tracking-[-0.02em] text-emerald md:text-[26px]">{c.h1b}</p>
            <p className="mt-5 max-w-[520px] text-[16px] leading-[1.6] text-white/75 md:text-[18px]">{c.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <TgDirect
                lang={lang}
                page="home"
                place="home_hero"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-6 text-[15px] font-semibold text-white transition-colors hover:border-white"
              >
                {c.tg} <span aria-hidden>↗</span>
              </TgDirect>
            </div>
          </div>
          <div id="anketa" className="scroll-mt-20 min-w-0">
            <HomeForm lang={lang} />
          </div>
        </div>

        <div className="relative border-t border-white/10 py-6">
          <p className="wrap mb-3 text-[12.5px] text-white/45">{c.trust}</p>
          <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <div className="marquee gap-10 pr-10">
              {[...ADMITS, ...ADMITS].map((u, k) => (
                <span key={k} className="flex shrink-0 items-center gap-10">
                  <span
                    className={`text-[38px] font-extrabold tracking-[-0.03em] md:text-[56px] ${k % 2 ? "text-transparent" : "text-white"}`}
                    style={k % 2 ? { WebkitTextStroke: "1.2px rgba(255,255,255,0.55)" } : undefined}
                  >
                    {u}
                  </span>
                  <Mark className="h-7 w-auto shrink-0 opacity-60" color="var(--emerald)" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-night text-white">
        <div className="wrap grid gap-6 border-t border-white/10 py-10 sm:grid-cols-3">
          {FACTS[lang].map((f) => (
            <div key={f.n}>
              <p className="text-[44px] font-extrabold leading-none tracking-[-0.04em] text-emerald md:text-[56px]">{f.n}</p>
              <p className="mt-2 max-w-[280px] text-[15px] leading-snug text-white/70">{f.t}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="xizmatlar" className="scroll-mt-16 bg-paper py-20 md:py-28">
        <div className="wrap">
          <Kicker>{c.halves.kicker}</Kicker>
          <H2 className="mt-4">{c.halves.title}</H2>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {halves.map((h) => (
              <div key={h.to} className="pc-card group relative flex min-h-[560px] flex-col justify-end overflow-hidden rounded-2xl bg-night p-6 text-white md:p-9">
                <Image src={h.img} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/80 to-night/20" />
                <div className="relative">
                  <span className="inline-block rounded bg-white/15 px-2 py-1 text-[13px] font-bold backdrop-blur-sm">{h.tag}</span>
                  <p className="mt-4 font-serif text-[32px] leading-[1.05] md:text-[40px]">{h.title}</p>
                  <ul className="mt-6 grid gap-2.5">
                    {h.items.map((t) => (
                      <li key={t} className="flex gap-3 text-[15px] leading-snug text-white/80 md:text-[16px]">
                        <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-emerald" />
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link href={href(lang, h.to)} className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-emerald hover:text-white">
                      {h.cta} →
                    </Link>
                    <Link href={href(lang, h.subTo)} className="text-[15px] font-semibold text-white/75 underline-offset-4 hover:text-white hover:underline">
                      {h.sub}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="wrap">
          <H2>{whyTitle}</H2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 md:grid-cols-2 lg:grid-cols-3">
            {WHY[lang].map(([t, d], k) => (
              <div key={t} className={`p-7 ${k === 0 ? "bg-night text-white" : "bg-paper"}`}>
                <span className="text-[13px] font-semibold text-emerald-deep tnum">0{k + 1}</span>
                <p className="mt-3 text-[22px] font-extrabold tracking-[-0.02em]">{t}</p>
                <p className={`mt-2 text-[15px] leading-[1.6] ${k === 0 ? "text-white/75" : "text-ink-2"}`}>{d}</p>
              </div>
            ))}
            <Link href={href(lang, "/biz-haqimizda")} className="flex items-end bg-paper p-7 text-[16px] font-semibold text-emerald-deep hover:text-ink">
              {lang === "uz" ? "Biz haqimizda →" : "О компании →"}
            </Link>
          </div>
        </div>
      </section>

      <section id="davlatlar" className="scroll-mt-16 bg-[#fbfaf7] py-20 md:py-24">
        <div className="wrap">
          <CountryShowcase lang={lang} />
        </div>
      </section>

      <section className="overflow-hidden bg-night py-20 text-white md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="min-w-0">
            <Kicker light>{c.passport.kicker}</Kicker>
            <H2 className="mt-4">{c.passport.title}</H2>
            <p className="mt-5 max-w-xl text-[17px] leading-[1.65] text-white/70">{c.passport.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={href(lang, "/chet-elda-oqish")} className="inline-flex h-12 items-center rounded-full bg-white px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-emerald hover:text-white">
                {c.passport.a} →
              </Link>
              <Link href={href(lang, "/talaba-vizasi")} className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 text-[15px] font-semibold transition-colors hover:border-white">
                {c.passport.b} →
              </Link>
            </div>
          </div>
          <Passport lang={lang} />
        </div>
      </section>

      <section id="jarayon" className="scroll-mt-16 overflow-hidden bg-paper py-20 md:py-28">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <Kicker>{c.route.kicker}</Kicker>
              <H2 className="mt-4">{c.route.title}</H2>
            </div>
            <p className="text-[16px] leading-[1.65] text-ink-2 lg:pb-2">{c.route.lead}</p>
          </div>
          <div className="relative mt-16 hidden lg:block">
            <div className="absolute left-0 right-0 top-[13px] border-t-2 border-dashed border-ink/20" />
            <svg viewBox="0 0 24 24" className="route-plane absolute top-0 size-7 text-emerald-deep" fill="currentColor" aria-hidden>
              <path d={PLANE} transform="rotate(90 12 12)" />
            </svg>
            <ol className="grid grid-cols-7 gap-4 pt-12">
              {c.route.stops.map(([code, t, d], k) => (
                <li key={t} className="relative">
                  <span className={`absolute -top-[42px] left-0 size-3.5 rounded-full border-2 ${k === 0 || k >= 4 ? "border-emerald-deep bg-emerald-deep" : "border-ink/40 bg-paper"}`} />
                  <p className={`text-[13px] ${k === 0 || k >= 4 ? "text-emerald-deep" : "text-ink-3"}`}>{code}</p>
                  <p className="mt-2 text-[17px] font-bold leading-snug">{t}</p>
                  <p className="mt-1.5 text-[14px] leading-snug text-ink-2">{d}</p>
                </li>
              ))}
            </ol>
          </div>
          <ol className="relative mt-12 grid gap-7 border-l-2 border-dashed border-ink/20 pl-7 lg:hidden">
            {c.route.stops.map(([code, t, d], k) => (
              <li key={t} className="relative">
                <span className={`absolute -left-[37px] top-1 size-4 rounded-full border-2 ${k === 0 || k >= 4 ? "border-emerald-deep bg-emerald-deep" : "border-ink/40 bg-paper"}`} />
                <p className={`text-[13px] ${k === 0 || k >= 4 ? "text-emerald-deep" : "text-ink-3"}`}>{code}</p>
                <p className="mt-1 text-[18px] font-bold">{t}</p>
                <p className="mt-0.5 text-[14px] text-ink-2">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="savollar" className="scroll-mt-16 bg-cream py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <H2>{c.faqTitle}</H2>
          <Faq items={c.faq} />
        </div>
      </section>

      <section className="bg-cream">
        <div className="wrap grid items-end gap-10 py-20 md:py-28 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div className="min-w-0 [container-type:inline-size]">
            <ThesisWords as="h2" words={c.words} />
          </div>
          <div className="min-w-0 lg:pb-3">
            <p className="text-balance text-[28px] font-extrabold leading-[1.08] tracking-[-0.03em] md:text-[36px]">{c.final[0]}</p>
            <p className="mt-4 max-w-md text-[17px] leading-[1.6] text-ink-2">{c.final[1]}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#anketa" className="inline-flex h-14 items-center gap-2 rounded-full bg-ink px-8 text-[16px] font-bold text-white transition-colors hover:bg-emerald-deep">
                {c.finalCta} ↑
              </a>
              <TgDirect lang={lang} page="home" place="home_final" className="inline-flex h-14 items-center gap-2 rounded-full border border-ink/20 px-7 text-[16px] font-semibold transition-colors hover:border-ink">
                {c.tg} <span aria-hidden>↗</span>
              </TgDirect>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
