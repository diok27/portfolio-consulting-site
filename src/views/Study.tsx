import Image from "next/image";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import TgDirect from "@/components/TgDirect";
import { Mark } from "@/components/Logo";
import ProfileRing from "@/components/ProfileRing";
import { Stamp } from "@/components/Stamp";
import { Faq, FaqLd } from "@/components/ui";
import { href, type Lang } from "@/lib/i18n";


const US = ["Stanford", "MIT", "Columbia", "Yale"];
const UK = ["LSE", "UCL", "Imperial"];
const ADMITS = ["Stanford", "MIT", "LSE", "Columbia", "UCL", "Yale", "Imperial College"];

const C = {
  uz: {
    kicker: "TAS → Stanford · MIT · LSE · UCL",
    h1: ["Chet elda o‘qish.", "To‘liq grant.", "To‘g‘ri strategiya bilan."],
    sub: "Bakalavriat, magistratura, til kurslari va foundation — AQSh, Buyuk Britaniya, Yevropa, Janubiy Koreya, Yaponiya va boshqa davlatlarda. Har bir universitet va dastur uchun CV va Motivation Letter alohida tayyorlanadi: bitta shablon hamma joyga ketmaydi.",
    start: "Anketani boshlash",
    tg: "Telegramda yozish",
    trust: "Mijozlarimiz qabul qilingan universitetlardan ayrimlari",
    ring: {
      kicker: "Holistic review",
      title: "GPA — oltidan biri.",
      lead: "Admission committee butun profilni ko‘radi va bitta savolga javob izlaydi: «Nega aynan shu studentni olishimiz kerak?» Shuning uchun GPA’si pastroq, lekin profili qiziqroq student ko‘pincha yutadi.",
      center: ["GPA", "1 / 6"] as [string, string],
      items: [
        ["Akademik natija", "GPA va tanlangan yo‘nalishga mos fanlardagi natijalar. Muhim — lekin yagona emas."],
        ["Ingliz tili", "IELTS, TOEFL yoki dastur talab qiladigan boshqa sertifikat — eshikni ochadi, qarorni hal qilmaydi."],
        ["Yutuqlar", "Olimpiadalar, tanlovlar, sertifikatlar — profilni boshqalardan ajratadi."],
        ["Extracurricular", "Volontyorlik, tashkilotlar, shaxsiy loyihalar. Ko‘p emas — chuqur va uzoq muddatli."],
        ["Tajriba", "Magistratura va PhD uchun ish va research tajribasi ko‘pincha hal qiluvchi."],
        ["Motivatsiya", "Nega shu yo‘nalish, shu dastur va keyin nima — CV va Motivation Letter shu savolga javob beradi."],
      ] as [string, string][],
    },
    admits: {
      kicker: "Natijalar",
      title: "Mijozlarimiz qabul qilingan universitetlar.",
      lead: "Biz uchun maqsad — mashhur nomni tavsiya qilish emas. Avval profilingizni ko‘ramiz, real imkoniyatlarni baholaymiz va shundan keyin individual strategiya tuzamiz.",
      us: "AQSh",
      uk: "Buyuk Britaniya",
    },
    scen: {
      kicker: "Qaysi holat sizniki?",
      title: "Har bir studentning yo‘li har xil.",
      items: [
        ["11-sinf yoki bitiruvchi", "Universitetlar ro‘yxati, SAT/IELTS rejasi, essay va extracurricular strategiya.", "Profilimga mos universitetlar", "/img/cap-toss.jpg"],
        ["Magistratura", "Programma tanlash, SOP, tavsiyanomalar va research tajribani to‘g‘ri ko‘rsatish.", "Magistraturaga reja", "/img/library-reading.jpg"],
        ["To‘liq grant kerak", "Profilingiz qaysi scholarship uchun kuchli ekanini aniqlab, hujjatlarni shu grantga moslaymiz.", "Grant imkoniyatimni baholash", "/img/grads-group.jpg"],
      ],
    },
    serv: {
      kicker: "Xizmatlar",
      title: "Profil tahlilidan offergacha.",
      lead: "Bitta mas’ul konsultant student va oila bilan birinchi uchrashuvdan kampusgacha ishlaydi.",
      items: [
        ["Profil tahlili", "GPA, til, tajriba, yutuqlar va moliyaviy imkoniyat — real imkoniyatlarni baholaymiz."],
        ["Davlat va universitetlar ro‘yxati", "Reach / target / safe — reyting emas, profilingizga mos variantlar."],
        ["Profilni kuchaytirish rejasi", "Qaysi loyiha, faoliyat yoki sertifikat aynan sizning ro‘yxatingiz uchun ishlaydi."],
        ["CV, Motivation Letter, SOP", "Har bir dastur uchun alohida — bitta hujjatni hamma joyga yubormaymiz."],
        ["Scholarship strategiyasi", "To‘liq va qisman grantlar, deadline’lar va talablar alohida rejalashtiriladi."],
        ["Application va intervyu", "Har bir formadagi ma’lumot tekshiriladi, intervyuga tayyorlaymiz."],
        ["Offerdan keyin", "Talaba vizasi, hujjatlar va jo‘nab ketishgacha hamrohlik."],
      ],
    },
    route: {
      kicker: "Marshrut",
      title: "Deadline’ni oxirgi oyga qoldirmaymiz.",
      lead: "Bitta xato — butun bir yil. Universitet tanlash, IELTS, CV, Motivation Letter, tavsiyanomalar va grant hujjatlari application’dan ancha oldin boshlanadi.",
      stops: [
        ["TAS", "Profil analizi", "Birinchi konsultatsiya"],
        ["01", "Davlat va dastur", "Maqsad va imkoniyatga qarab"],
        ["02", "Deadline xaritasi", "Universitet va grant alohida"],
        ["03", "Hujjatlar", "CV · SOP · Recommendation"],
        ["04", "Grant strategiyasi", "Moliyalashtirish kerak bo‘lsa"],
        ["05", "Application", "Har bir forma tekshiriladi"],
        ["OFFER", "Natija", "Viza va jo‘nab ketish"],
      ],
    },
    grant: {
      kicker: "Full scholarship",
      title: "To‘liq grant — bu faqat bepul o‘qish emas.",
      lead: "Mijozlarimiz natijalarida quyidagilarning barchasi qoplangan grantlar bor. Lekin raqobat juda katta — «GPA’im yaxshi» degan fikr yetarli emas.",
      link: "Grant, scholarship va financial aid farqi",
      receipt: "Full scholarship · chek",
      items: ["O‘qish to‘lovi", "Oylik stipendiya", "Tibbiy sug‘urta", "Aviachipta", "Viza konsullik to‘lovi"],
      covered: "Qoplanadi",
      total: "Jami",
      totalV: "Grant hisobidan",
      note: "* Shartlar har bir grantda boshqacha",
    },
    parents: {
      kicker: "Ota-onalar uchun",
      title: "Biz kafolat sotmaymiz. Strategiya beramiz.",
      facts: [
        ["Bitta mas’ul konsultant", "Kim nima qilayotganini doim bilasiz — savollarga bitta odam javob beradi."],
        ["Har bosqich shaffof", "Ro‘yxat, deadline’lar va hujjatlar holati oldindan kelishiladi."],
        ["Real baholash", "Imkoniyat kam bo‘lsa, buni birinchi konsultatsiyada ochiq aytamiz."],
        ["Yo‘lni tanlaymiz, brendni emas", "Mashhur nom emas — profilingizga mos dastur."],
      ],
      notTitle: "Biz sizga mos emasmiz, agar:",
      not: ["eng arzon variantni qidirayotgan bo‘lsangiz", "100% qabul kafolatini kutsangiz — buni hech kim halol bera olmaydi", "deadline’gacha bir necha hafta qolgan va hujjatlar boshlanmagan bo‘lsa"],
    },
    visa: {
      kicker: "Talaba vizasi",
      title: "Offer bor. Endi — viza.",
      lead: "Offer olish yarim yo‘l. Konsul boshqa savollarni beradi: kim to‘laydi, nega shu universitet, o‘qishdan keyin nima. Hujjatlar va intervyuni o‘sha jamoa tayyorlaydi — profilingizni birinchi kundan biladigan konsultant.",
      items: ["F-1, UK Student visa, Germaniya D, Kanada study permit", "Moliya va homiylik hujjatlari", "Intervyuga tayyorgarlik va rad javobidan keyin"],
      stat: "10",
      statText: "davlat bo‘yicha talaba vizasi qo‘llanmalari: AQSh, Buyuk Britaniya, Germaniya, Kanada, Koreya, Yaponiya va boshqalar.",
      statSrc: "Talaba vizasi bo‘limi",
      cta: "Talaba vizasi",
    },
    faqTitle: "Ko‘p so‘raladigan savollar",
    faq: [
      ["Qabul qilinishga kafolat berasizmi?", "Yo‘q. Qaror universitet tomonidan qabul qilinadi va buni halol kafolatlay oladigan konsalting yo‘q. Biz imkoniyatni maksimal oshiradigan strategiya va hujjatlar beramiz."],
      ["Qachon tayyorgarlikni boshlash kerak?", "Ideal holatda — intake’dan 12–18 oy oldin. Shunda universitet tanlash, IELTS/SAT, profilni kuchaytirish va hujjatlar uchun vaqt yetadi. Kechroq bo‘lsa ham, birinchi konsultatsiyada real reja tuzamiz."],
      ["GPA’im past bo‘lsa, kuchli universitetga kirish mumkinmi?", "Ko‘p holatlarda — ha. Universitetlar holistic review qiladi: tajriba, loyihalar, yutuqlar va motivatsiya ham muhim. Avval profilingizdagi eng kuchli tomonni aniqlaymiz."],
      ["Qaysi davlatlar bilan ishlaysiz?", "AQSh, Buyuk Britaniya, Germaniya, Kanada, Yevropa va Osiyo davlatlari. Davlatni maqsad, byudjet va profilingizga qarab birga tanlaymiz."],
      ["To‘liq grant olish real mi?", "Real, lekin raqobat juda katta. Har bir grant boshqa nomzodni qidiradi — profilingizga mos grantni tanlash va hujjatlarni shu grantga moslash kerak."],
      ["Hujjatlarni o‘zim tayyorlasam bo‘lmaydimi?", "Bo‘ladi. Lekin bitta CV va bitta Motivation Letter’ni hamma joyga yuborish — eng ko‘p uchraydigan xato. Biz har bir dastur uchun hujjatni alohida quramiz."],
      ["Konsultatsiya qanday o‘tadi?", "Anketadan keyin menejer qo‘ng‘iroq qiladi, so‘ng konsultant bilan chuqur konsultatsiya: profil tahlili, real imkoniyatlar va individual taklif."],
      ["Viza bo‘yicha ham yordam berasizmi?", "Ha, bu bizning ikkinchi asosiy yo‘nalishimiz. Offerdan keyin talaba vizasini to‘liq olib boramiz: moliyaviy hujjatlar, anketa, intervyuga tayyorgarlik. Offer boshqa joyda olingan bo‘lsa ham yordam beramiz."],
    ] as [string, string][],
    final: ["Profilingiz universitet uchun qanchalik kuchli?", "2 daqiqalik anketa — va konsultant kuchli hamda rivojlantirish kerak bo‘lgan jihatlaringizni aytadi."],
    finalCta: "Anketani to‘ldirish",
  },
  ru: {
    kicker: "TAS → Stanford · MIT · LSE · UCL",
    h1: ["Учёба за рубежом.", "Полный грант.", "С правильной стратегией."],
    sub: "Бакалавриат, магистратура, языковые курсы и foundation — в США, Великобритании, Европе, Южной Корее, Японии и других странах. CV и мотивационное письмо готовим отдельно под каждый вуз и программу: один шаблон не уходит во все места.",
    start: "Начать анкету",
    tg: "Написать в Telegram",
    trust: "Некоторые университеты, куда поступили наши клиенты",
    ring: {
      kicker: "Holistic review",
      title: "GPA — один из шести.",
      lead: "Приёмная комиссия оценивает профиль целиком и ищет ответ на один вопрос: «Почему мы должны взять именно этого студента?» Поэтому студент с GPA ниже, но с более интересным профилем часто выигрывает.",
      center: ["GPA", "1 / 6"] as [string, string],
      items: [
        ["Академические результаты", "GPA и оценки по профильным предметам. Важно — но не единственное."],
        ["Английский", "IELTS, TOEFL или другой сертификат, который требует программа, — открывает дверь, но не решает."],
        ["Достижения", "Олимпиады, конкурсы, сертификаты — выделяют профиль среди других."],
        ["Extracurricular", "Волонтёрство, организации, свои проекты. Не много — а глубоко и долго."],
        ["Опыт", "Для магистратуры и PhD работа и research часто решают исход."],
        ["Мотивация", "Почему это направление, эта программа и что дальше — на это отвечают CV и мотивационное письмо."],
      ] as [string, string][],
    },
    admits: {
      kicker: "Результаты",
      title: "Университеты, куда поступили наши клиенты.",
      lead: "Наша цель — не порекомендовать громкое название. Сначала смотрим профиль, оцениваем реальные шансы и только потом строим индивидуальную стратегию.",
      us: "США",
      uk: "Великобритания",
    },
    scen: {
      kicker: "Какая у вас ситуация?",
      title: "У каждого студента свой путь.",
      items: [
        ["11 класс или выпускник", "Список вузов, план SAT/IELTS, эссе и стратегия extracurricular.", "Подобрать вузы под профиль", "/img/cap-toss.jpg"],
        ["Магистратура", "Выбор программы, SOP, рекомендации и правильная подача research-опыта.", "План на магистратуру", "/img/library-reading.jpg"],
        ["Нужен полный грант", "Определим, на какой scholarship ваш профиль сильнее, и подготовим документы под него.", "Оценить шансы на грант", "/img/grads-group.jpg"],
      ],
    },
    serv: {
      kicker: "Услуги",
      title: "От анализа профиля до оффера.",
      lead: "Один ответственный консультант ведёт студента и семью от первой встречи до кампуса.",
      items: [
        ["Анализ профиля", "GPA, язык, опыт, достижения и финансы — оцениваем реальные шансы."],
        ["Страны и список вузов", "Reach / target / safe — не рейтинг, а варианты под ваш профиль."],
        ["План усиления профиля", "Какие проекты, активности и сертификаты сработают именно для вашего списка."],
        ["CV, мотивационное письмо, SOP", "Под каждую программу отдельно — не отправляем один документ везде."],
        ["Стратегия по грантам", "Полные и частичные гранты, дедлайны и требования планируем отдельно."],
        ["Подача и интервью", "Проверяем каждую форму, готовим к интервью."],
        ["После оффера", "Студенческая виза, документы и сопровождение до отъезда."],
      ],
    },
    route: {
      kicker: "Маршрут",
      title: "Не откладываем дедлайн на последний месяц.",
      lead: "Одна ошибка — целый год. Выбор вузов, IELTS, CV, мотивационное письмо, рекомендации и документы на грант начинаются задолго до подачи.",
      stops: [
        ["TAS", "Анализ профиля", "Первая консультация"],
        ["01", "Страна и программа", "По целям и возможностям"],
        ["02", "Карта дедлайнов", "Вузы и гранты — отдельно"],
        ["03", "Документы", "CV · SOP · рекомендации"],
        ["04", "Стратегия по грантам", "Если нужно финансирование"],
        ["05", "Подача", "Проверяем каждую форму"],
        ["OFFER", "Результат", "Виза и отъезд"],
      ],
    },
    grant: {
      kicker: "Full scholarship",
      title: "Полный грант — это не только бесплатная учёба.",
      lead: "Среди результатов наших клиентов есть гранты, которые покрывали всё ниже. Но конкуренция огромная — «у меня хороший GPA» недостаточно.",
      link: "Чем отличаются grant, scholarship и financial aid",
      receipt: "Full scholarship · чек",
      items: ["Оплата обучения", "Ежемесячная стипендия", "Медицинская страховка", "Авиабилеты", "Консульский сбор за визу"],
      covered: "Покрыто",
      total: "Итого",
      totalV: "За счёт гранта",
      note: "* Условия в каждом гранте свои",
    },
    parents: {
      kicker: "Родителям",
      title: "Мы не продаём гарантии. Мы даём стратегию.",
      facts: [
        ["Один ответственный консультант", "Вы всегда знаете, кто и что делает, — на вопросы отвечает один человек."],
        ["Прозрачность на каждом этапе", "Список вузов, дедлайны и статус документов согласуются заранее."],
        ["Честная оценка", "Если шансы низкие, скажем об этом на первой консультации."],
        ["Выбираем путь, а не бренд", "Не громкое название, а программу под ваш профиль."],
      ],
      notTitle: "Мы вам не подойдём, если:",
      not: ["вы ищете самый дешёвый вариант", "вы ждёте 100% гарантии поступления — честно её не даст никто", "до дедлайна несколько недель, а документы не начаты"],
    },
    visa: {
      kicker: "Студенческая виза",
      title: "Оффер есть. Теперь — виза.",
      lead: "Оффер — половина пути. У консула свои вопросы: кто платит, почему этот вуз, что после учёбы. Документы и интервью готовит та же команда — консультант, который знает ваш профиль с первого дня.",
      items: ["F-1, UK Student visa, Германия D, Канада study permit", "Финансовые и спонсорские документы", "Подготовка к интервью и подача после отказа"],
      stat: "10",
      statText: "стран в гайдах по студенческой визе: США, Великобритания, Германия, Канада, Корея, Япония и другие.",
      statSrc: "Раздел «Студенческая виза»",
      cta: "Студенческая виза",
    },
    faqTitle: "Частые вопросы",
    faq: [
      ["Вы гарантируете поступление?", "Нет. Решение принимает университет, и честно гарантировать его не может ни один консалтинг. Мы даём стратегию и документы, которые максимально повышают шансы."],
      ["Когда начинать подготовку?", "В идеале — за 12–18 месяцев до intake. Тогда хватает времени на выбор вузов, IELTS/SAT, усиление профиля и документы. Если позже — составим реальный план на первой консультации."],
      ["Можно ли поступить в сильный вуз с невысоким GPA?", "Во многих случаях — да. Университеты проводят holistic review: важны опыт, проекты, достижения и мотивация. Сначала находим самую сильную сторону профиля."],
      ["С какими странами вы работаете?", "США, Великобритания, Германия, Канада, страны Европы и Азии. Страну выбираем вместе — по целям, бюджету и профилю."],
      ["Полный грант — это реально?", "Реально, но конкуренция огромная. Каждый грант ищет своего кандидата — нужно выбрать подходящий вашему профилю и подготовить документы именно под него."],
      ["Можно подготовить документы самому?", "Можно. Но один CV и одно мотивационное письмо во все вузы — самая частая ошибка. Мы собираем документы под каждую программу отдельно."],
      ["Как проходит консультация?", "После анкеты звонит менеджер, затем — подробная консультация с консультантом: анализ профиля, реальные шансы и индивидуальное предложение."],
      ["Помогаете с визой?", "Да, это наше второе основное направление. После оффера полностью ведём студенческую визу: финансовые документы, анкета, подготовка к интервью. Поможем, даже если оффер получен без нас."],
    ] as [string, string][],
    final: ["Насколько ваш профиль силён для университета?", "Анкета на 2 минуты — и консультант скажет, что у вас сильное, а что нужно усилить."],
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

export default function Study({ lang }: { lang: Lang }) {
  const c = C[lang];
  return (
    <>
      <FaqLd items={c.faq} />

      <section className="relative -mt-16 overflow-hidden bg-night text-white">
        <Image src="/img/hero-stanford-arcade.jpg" alt="" fill priority sizes="100vw" className="object-cover object-center opacity-70" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,31,23,0.96)_0%,rgba(11,31,23,0.82)_42%,rgba(11,31,23,0.45)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />

        <div className="wrap relative grid gap-10 pb-12 pt-28 md:pt-32 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:pb-16">
          <div className="flex flex-col justify-center">
            <h1 className="text-[44px] font-extrabold leading-[0.95] tracking-[-0.045em] sm:text-[58px] xl:text-[72px]">
              {c.h1[0]}
              <br />
              {c.h1[1]}
              <br />
              <span className="text-emerald">{c.h1[2]}</span>
            </h1>
            <p className="mt-6 max-w-[520px] text-[16px] leading-[1.6] text-white/75 md:text-[18px]">{c.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#anketa" className="inline-flex h-12 items-center rounded-full bg-emerald px-6 text-[15px] font-semibold text-night transition-colors hover:bg-white lg:hidden">
                {c.start} ↓
              </a>
              <TgDirect
                lang={lang}
                page="study"
                place="study_hero"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-6 text-[15px] font-semibold text-white transition-colors hover:border-white"
              >
                {c.tg} <span aria-hidden>↗</span>
              </TgDirect>
            </div>
          </div>
          <div id="anketa" className="scroll-mt-20">
            <LeadForm lang={lang} />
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

      <section className="bg-cream py-20 md:py-28">
        <div className="wrap">
          <div className="max-w-3xl">
            <Kicker>{c.ring.kicker}</Kicker>
            <H2 className="mt-4">{c.ring.title}</H2>
            <p className="mt-5 max-w-2xl text-[17px] leading-[1.65] text-ink-2">{c.ring.lead}</p>
          </div>
          <div className="mt-12">
            <ProfileRing items={c.ring.items} center={c.ring.center} />
          </div>
        </div>
      </section>

      <section id="natijalar" className="scroll-mt-16 bg-night py-20 text-white md:py-28">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <Kicker light>{c.admits.kicker}</Kicker>
              <H2 className="mt-4">{c.admits.title}</H2>
            </div>
            <p className="text-[16px] leading-[1.65] text-white/65 lg:pb-2">{c.admits.lead}</p>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
            {[
              { img: "/img/stanford-tower.jpg", label: c.admits.us, list: US },
              { img: "/img/oxford-aerial.jpg", label: c.admits.uk, list: UK },
            ].map((p) => (
              <div key={p.label} className="group relative min-h-[460px] overflow-hidden rounded-2xl md:min-h-[540px]">
                <Image src={p.img} alt="" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/10" />
                <div className="absolute inset-x-0 top-0 flex flex-wrap gap-1 p-4 sm:gap-2 md:p-7">
                  {p.list.map((u, k) => (
                    <Stamp
                      key={u}
                      name={u}
                      rotate={[-10, 7, -4, 12][k % 4]}
                      color="rgba(255,255,255,0.92)"
                      className="size-[80px] drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:size-[104px] md:size-[124px]"
                    />
                  ))}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="text-[13px] text-emerald">{p.label}</p>
                  <p className="mt-2 text-[28px] font-extrabold leading-tight tracking-[-0.03em] md:text-[36px]">{p.list.join(" · ")}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="wrap">
          <Kicker>{c.scen.kicker}</Kicker>
          <H2 className="mt-4 max-w-3xl">{c.scen.title}</H2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {c.scen.items.map(([t, d, cta, img]) => (
              <a key={t} href="#anketa" className="group relative flex min-h-[440px] flex-col justify-end overflow-hidden rounded-2xl bg-night p-6 text-white">
                <Image src={img} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-transparent" />
                <div className="relative">
                  <p className="text-[26px] font-extrabold leading-tight tracking-[-0.025em]">{t}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/75">{d}</p>
                  <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[14px] font-semibold text-ink transition-colors group-hover:bg-emerald group-hover:text-white">
                    {cta} <span aria-hidden>→</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="xizmatlar" className="scroll-mt-16 bg-cream py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Kicker>{c.serv.kicker}</Kicker>
            <H2 className="mt-4">{c.serv.title}</H2>
            <p className="mt-5 max-w-md text-[17px] leading-[1.65] text-ink-2">{c.serv.lead}</p>
            <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-2xl lg:block">
              <Image src="/img/library-ornate.jpg" alt="" fill sizes="40vw" className="object-cover" />
            </div>
          </div>
          <ol>
            {c.serv.items.map(([t, d], k) => (
              <li key={t} className="group grid grid-cols-[64px_1fr] gap-4 border-t border-ink/12 py-7 last:border-b md:grid-cols-[96px_1fr]">
                <span className="text-[34px] font-extrabold leading-none tracking-[-0.04em] text-ink/15 transition-colors group-hover:text-emerald md:text-[44px]">
                  {String(k + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-[21px] font-bold tracking-[-0.02em] md:text-[24px]">{t}</p>
                  <p className="mt-2 text-[16px] leading-[1.6] text-ink-2">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="jarayon" className="scroll-mt-16 overflow-hidden bg-night py-20 text-white md:py-28">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <Kicker light>{c.route.kicker}</Kicker>
              <H2 className="mt-4">{c.route.title}</H2>
            </div>
            <p className="text-[16px] leading-[1.65] text-white/65 lg:pb-2">{c.route.lead}</p>
          </div>
          <div className="relative mt-16 hidden lg:block">
            <div className="absolute left-0 right-0 top-[13px] border-t-2 border-dashed border-white/20" />
            <svg viewBox="0 0 24 24" className="route-plane absolute top-0 size-7 text-emerald" fill="currentColor" aria-hidden>
              <path d={PLANE} transform="rotate(90 12 12)" />
            </svg>
            <ol className="grid grid-cols-7 gap-4 pt-12">
              {c.route.stops.map(([code, t, d], k) => (
                <li key={t} className="relative">
                  <span className={`absolute -top-[42px] left-0 size-3.5 rounded-full border-2 ${k === 0 || k === 6 ? "border-emerald bg-emerald" : "border-white/50 bg-night"}`} />
                  <p className={`text-[13px] ${k === 0 || k === 6 ? "text-emerald" : "text-white/45"}`}>{code}</p>
                  <p className="mt-2 text-[17px] font-bold leading-snug">{t}</p>
                  <p className="mt-1.5 text-[14px] leading-snug text-white/55">{d}</p>
                </li>
              ))}
            </ol>
          </div>
          <ol className="relative mt-12 grid gap-7 border-l-2 border-dashed border-white/20 pl-7 lg:hidden">
            {c.route.stops.map(([code, t, d], k) => (
              <li key={t} className="relative">
                <span className={`absolute -left-[37px] top-1 size-4 rounded-full border-2 ${k === 0 || k === 6 ? "border-emerald bg-emerald" : "border-white/50 bg-night"}`} />
                <p className={`text-[13px] ${k === 0 || k === 6 ? "text-emerald" : "text-white/45"}`}>{code}</p>
                <p className="mt-1 text-[18px] font-bold">{t}</p>
                <p className="mt-0.5 text-[14px] text-white/55">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,460px)] lg:gap-20">
          <div>
            <Kicker>{c.grant.kicker}</Kicker>
            <H2 className="mt-4">{c.grant.title}</H2>
            <p className="mt-5 max-w-xl text-[17px] leading-[1.65] text-ink-2">{c.grant.lead}</p>
            <Link href={href(lang, "/grantlar")} className="mt-8 inline-flex items-center gap-2 border-b-2 border-emerald pb-1 text-[16px] font-semibold hover:text-emerald-deep">
              {c.grant.link} →
            </Link>
          </div>
          <div className="relative mx-auto w-full max-w-[460px] rotate-[1.5deg]">
            <div
              className="bg-cream px-7 pb-10 pt-7 font-mono shadow-[0_30px_60px_-25px_rgba(0,0,0,0.35)]"
              style={{
                WebkitMask: "radial-gradient(circle 9px at 50% 100%, transparent 98%, #000) 0 0 / 22px 100% repeat-x",
                mask: "radial-gradient(circle 9px at 50% 100%, transparent 98%, #000) 0 0 / 22px 100% repeat-x",
              }}
            >
              <div className="flex items-center justify-between border-b-2 border-dashed border-ink/20 pb-4">
                <Mark className="h-8 w-auto" color="var(--emerald-deep)" />
                <span className="text-[13px] text-ink-3">{c.grant.receipt}</span>
              </div>
              <ul className="py-3">
                {c.grant.items.map((g) => (
                  <li key={g} className="flex items-baseline gap-2 py-2.5 text-[14px]">
                    <span className="text-ink">{g}</span>
                    <span className="flex-1 translate-y-[-3px] border-b border-dotted border-ink/30" />
                    <span className="text-[13px] font-bold text-emerald-deep">{c.grant.covered}</span>
                  </li>
                ))}
              </ul>
              <div className="flex items-baseline justify-between border-t-2 border-dashed border-ink/20 pt-4 text-[15px] font-bold uppercase tracking-[0.08em]">
                <span>{c.grant.total}</span>
                <span className="text-emerald-deep">{c.grant.totalV}</span>
              </div>
              <p className="mt-3 text-[11px] text-ink-3">{c.grant.note}</p>
            </div>
            <div className="absolute -top-5 right-2 rotate-[14deg] sm:-right-3 rounded-md border-[3px] border-emerald-deep px-3 py-1 text-[16px] font-bold uppercase tracking-[0.08em] text-emerald-deep opacity-85">
              Full
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-night py-20 text-white md:py-28">
        <Image src="/img/library-ornate.jpg" alt="" fill sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-night via-night/85 to-night/50" />
        <div className="wrap relative">
          <Kicker light>{c.parents.kicker}</Kicker>
          <H2 className="mt-4 max-w-3xl">{c.parents.title}</H2>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div className="grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2">
              {c.parents.facts.map(([t, d]) => (
                <div key={t} className="bg-night/70 p-6 backdrop-blur-sm md:p-7">
                  <p className="text-[19px] font-bold tracking-[-0.015em]">{t}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/65">{d}</p>
                </div>
              ))}
            </div>
            <div>
              <p className="text-[19px] font-bold">{c.parents.notTitle}</p>
              <ul className="mt-5 grid gap-4">
                {c.parents.not.map((n) => (
                  <li key={n} className="flex gap-3 text-[15px] leading-relaxed text-white/75">
                    <span className="mt-[3px] grid size-5 shrink-0 place-items-center rounded-full border border-white/30 text-[11px]">✕</span>
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image src="/img/plane-window.jpg" alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-night/80 p-5 text-white backdrop-blur md:inset-x-6 md:bottom-6 md:p-6">
              <p className="text-[52px] font-extrabold leading-none tracking-[-0.04em] text-emerald md:text-[64px]">{c.visa.stat}</p>
              <p className="mt-2 text-[14px] leading-snug text-white/85">{c.visa.statText}</p>
              <p className="mt-2 text-[12.5px] text-white/40">{c.visa.statSrc}</p>
            </div>
          </div>
          <div>
            <Kicker>{c.visa.kicker}</Kicker>
            <H2 className="mt-4">{c.visa.title}</H2>
            <p className="mt-5 max-w-xl text-[17px] leading-[1.65] text-ink-2">{c.visa.lead}</p>
            <ul className="mt-8 grid">
              {c.visa.items.map((t, k) => (
                <li key={t} className="flex items-center gap-4 border-t border-ink/12 py-4 text-[19px] font-bold tracking-[-0.015em]">
                  <span className="font-mono text-[12px] font-semibold text-emerald-deep">0{k + 1}</span>
                  {t}
                </li>
              ))}
            </ul>
            <Link href={href(lang, "/talaba-vizasi")} className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-white transition-colors hover:bg-emerald-deep">
              {c.visa.cta} →
            </Link>
          </div>
        </div>
      </section>

      <section id="savollar" className="scroll-mt-16 bg-paper py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <H2>{c.faqTitle}</H2>
          <Faq items={c.faq} />
        </div>
      </section>

      <section className="relative overflow-hidden bg-emerald-deep text-white">
        <Mark className="pointer-events-none absolute -top-16 right-10 hidden h-[520px] w-auto opacity-[0.12] md:block" color="#fff" />
        <div className="wrap relative flex flex-col gap-8 py-20 md:py-24 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2 className="text-balance text-[34px] font-extrabold leading-[1.02] tracking-[-0.035em] md:text-[56px]">{c.final[0]}</h2>
            <p className="mt-4 max-w-xl text-[17px] text-white/80">{c.final[1]}</p>
          </div>
          <a href="#anketa" className="inline-flex h-14 shrink-0 items-center gap-2 self-start rounded-full bg-white px-8 text-[16px] font-bold text-ink transition-colors hover:bg-night hover:text-white lg:self-auto">
            {c.finalCta} ↑
          </a>
        </div>
      </section>
    </>
  );
}
