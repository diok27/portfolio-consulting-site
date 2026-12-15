import Image from "next/image";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import { Faq, FaqLd, Head, Section } from "@/components/ui";
import { VISA_GUARANTEE } from "@/lib/company";
import { href, type Lang } from "@/lib/i18n";

export type TouristPage = "hub" | "shengen" | "aqsh";

type Block = { t: string; d: string };
type Page = {
  eyebrow: string;
  h1: string;
  sub: string;
  img: string;
  facts?: [string, string][];
  help: { title: string; lead?: string; items: Block[] };
  steps: { title: string; items: Block[] };
  faq: [string, string][];
};

const COMMON = {
  uz: {
    help: [
      { t: "Xatosiz anketa", d: "DS-160 va boshqa konsullik anketalarini ingliz tilida, hujjatlaringizga mos holda to‘ldiramiz." },
      { t: "Moliya va qaytish dalillari", d: "Bank spravkasi, daromad va vataningizga qaytishingizni tasdiqlovchi hujjatlarni to‘g‘ri shakllantirish bo‘yicha maslahat beramiz." },
      { t: "Bron va sug‘urta", d: "Aviachipta va mehmonxona bronlari, sug‘urta kabi qo‘shimcha talablarni to‘liq tayyorlaymiz." },
      { t: "Suhbatga tayyorgarlik", d: "Konsullik suhbatiga tayyorlaymiz va rad javobi xavfini minimal darajaga tushiramiz." },
    ],
    steps: [
      { t: "Holat tahlili", d: "Safar maqsadi, ish, oila, avvalgi safarlar va rad javoblari — xavfli joylarni oldindan topamiz." },
      { t: "Hujjatlar ro‘yxati", d: "Aynan sizning holatingiz va tanlangan konsullik uchun aniq ro‘yxat." },
      { t: "Anketa va navbat", d: "Anketani to‘ldiramiz, topshirish sanasini rejalashtiramiz." },
      { t: "Paketni tekshirish", d: "Har bir sana, ism va summa anketaga mos kelishini tekshiramiz." },
      { t: "Suhbat mashqi", d: "Real savollar bilan: qisqa, aniq va o‘z so‘zlaringiz bilan." },
      { t: "Viza", d: "Natijagacha yoningizdamiz; rad bo‘lsa — sababini tahlil qilamiz." },
    ],
  },
  ru: {
    help: [
      { t: "Анкета без ошибок", d: "Заполняем DS-160 и другие консульские анкеты на английском, строго в соответствии с вашими документами." },
      { t: "Финансы и доказательства возвращения", d: "Подсказываем, как правильно оформить банковские справки, доходы и документы, подтверждающие, что вы вернётесь домой." },
      { t: "Брони и страховка", d: "Готовим бронь авиабилетов и отеля, страховку и другие дополнительные требования." },
      { t: "Подготовка к собеседованию", d: "Готовим к консульскому интервью и сводим риск отказа к минимуму." },
    ],
    steps: [
      { t: "Разбор ситуации", d: "Цель поездки, работа, семья, прошлые поездки и отказы — заранее находим слабые места." },
      { t: "Список документов", d: "Точный список под вашу ситуацию и выбранное консульство." },
      { t: "Анкета и запись", d: "Заполняем анкету и планируем дату подачи." },
      { t: "Проверка пакета", d: "Каждая дата, имя и сумма должны совпадать с анкетой — проверяем всё." },
      { t: "Тренировка интервью", d: "На реальных вопросах: коротко, конкретно и своими словами." },
      { t: "Виза", d: "Рядом до результата; при отказе — разбираем причину." },
    ],
  },
};

const PAGES: Record<Lang, Record<TouristPage, Page>> = {
  uz: {
    hub: {
      eyebrow: "Turistik vizalar",
      h1: "Turistik viza: xatosiz anketa, tayyor hujjatlar, ishonchli suhbat.",
      sub: "Dunyo bo‘ylab erkin sayohat qilmoqchi bo‘lganlar uchun: Yevropaning 29 davlatiga Shengen vizasi, AQSh (B1/B2) va boshqa mashhur yo‘nalishlar.",
      img: "/img/plane-wing.jpg",
      help: { title: "Nima qilamiz.", lead: "Turistik vizada rad javobi ko‘pincha hujjatlardagi kichik nomuvofiqlikdan kelib chiqadi. Shuning uchun paketni boshidan oxirigacha o‘zimiz yig‘amiz.", items: COMMON.uz.help },
      steps: { title: "Qanday ishlaymiz.", items: COMMON.uz.steps },
      faq: [
        ["Qaysi davlatlarga turistik viza qilasiz?", "Asosiy yo‘nalishlar — Shengen hududi (Yevropaning 29 davlati) va AQSh. Boshqa mashhur turistik yo‘nalishlar bo‘yicha ham yordam beramiz — anketada belgilang."],
        ["Vizani kafolatlaysizmi?", VISA_GUARANTEE.uz],
        ["Avval rad javobi olgan bo‘lsam-chi?", "Avval rad sababini tahlil qilamiz, keyin nima o‘zgarganini va qayta topshirish qachon mantiqli ekanini aytamiz."],
        ["Konsullik yig‘imi xizmat narxiga kiradimi?", "Yo‘q, konsullik va viza markazi yig‘imlari alohida to‘lanadi. Ularni ish boshlashdan oldin aytamiz."],
      ],
    },
    shengen: {
      eyebrow: "Shengen vizasi",
      h1: "Shengen vizasi: bitta viza — Yevropaning 29 davlati.",
      sub: "Fransiya, Germaniya, Italiya, Ispaniya va boshqa Shengen davlatlariga sayohat uchun. Konsullikni to‘g‘ri tanlashdan suhbatgacha — hammasini biz bilan.",
      img: "/img/countries/italiya.jpg",
      facts: [
        ["29", "davlat — bitta Shengen vizasi bilan"],
        ["90 / 180", "har qanday 180 kun ichida 90 kungacha qolish mumkin"],
        ["€90", "kattalar uchun standart konsullik yig‘imi (viza markazi xizmati alohida)"],
      ],
      help: {
        title: "Shengen bo‘yicha yordamimiz.",
        items: [
          { t: "To‘g‘ri konsullikni tanlash", d: "Qaysi davlatda ko‘proq vaqt o‘tkazishingizga qarab, hujjatlarni aynan o‘sha davlat konsulligiga topshirish strategiyasini belgilaymiz." },
          { t: "Hujjatlarni xatosiz tayyorlash", d: "Anketa, aviachipta va mehmonxona bronlarini talabga mos ravishda shakllantiramiz." },
          { t: "Moliyaviy ko‘rsatkichlar", d: "Bank hisobidagi mablag‘ni elchixona talabiga muvofiq qanday ko‘rsatish bo‘yicha maslahat beramiz — birdaniga katta pul tushirish kabi shubhali holatlarning oldini olamiz." },
          { t: "Suhbatga tayyorgarlik", d: "Konsullikdagi suhbatga psixologik va amaliy jihatdan tayyorlaymiz." },
        ],
      },
      steps: { title: "Qanday ishlaymiz.", items: COMMON.uz.steps },
      faq: [
        ["Qaysi davlat konsulligiga topshirish kerak?", "Asosiy qoida: eng ko‘p vaqt o‘tkazadigan davlatga. Agar bir nechta davlatda teng vaqt o‘tkazsangiz — birinchi kiradigan davlatga. Marshrutingizga qarab aniq aytamiz."],
        ["Qancha oldin topshirish kerak?", "Arizani safardan eng ko‘pi bilan 6 oy oldin va eng kechi 15 kun oldin topshirish mumkin. Navbat va hujjatlar vaqt olgani uchun 1–2 oy oldin boshlashni tavsiya qilamiz."],
        ["Shengen vizasi bilan qancha qolish mumkin?", "Qisqa muddatli viza har qanday 180 kun ichida jami 90 kungacha qolishga ruxsat beradi. Vizadagi kunlar soni va muddat konsul qaroriga bog‘liq."],
        ["Vizani kafolatlaysizmi?", VISA_GUARANTEE.uz],
      ],
    },
    aqsh: {
      eyebrow: "AQSh vizasi (B1/B2)",
      h1: "AQSh vizasi B1/B2: DS-160 dan elchixonadagi suhbatgacha.",
      sub: "Turizm va ishbilarmonlik safarlari uchun AQSh vizasi — eng mas’uliyatli vizalardan biri: qarorni elchixonadagi suhbat hal qiladi. Anketani xatosiz to‘ldiramiz va suhbatga tayyorlaymiz.",
      img: "/img/countries/aqsh.jpg",
      facts: [
        ["DS-160", "ingliz tilidagi onlayn anketa — vizaning asosi"],
        ["Suhbat", "AQSh elchixonasida — hal qiluvchi bosqich"],
        ["214(b)", "eng ko‘p uchraydigan rad sababi: vatan bilan bog‘liqlik isbotlanmagan"],
      ],
      help: {
        title: "AQSh vizasi bo‘yicha yordamimiz.",
        items: [
          { t: "DS-160 anketasi", d: "AQSh vizasining eng asosiy va murakkab qismi bo‘lgan DS-160 anketasini ingliz tilida xatosiz, konsullik talablariga to‘liq mos holda to‘ldiramiz." },
          { t: "Suhbatga tayyorgarlik", d: "Mutaxassislarimiz qanday javob berish kerakligini va vataningiz bilan bog‘liqligingizni (ish, oila, mulk) qanday isbotlashni o‘rgatadi." },
          { t: "Rad javobi xavfini kamaytirish", d: "Oldingi xatolarni tahlil qilib, kuchli keys tayyorlaymiz." },
          { t: "Hujjatlar va moliya", d: "Ish joyidan ma’lumotnoma, daromad va bank hujjatlarini anketaga mos holda tayyorlashga yordam beramiz." },
        ],
      },
      steps: { title: "Qanday ishlaymiz.", items: COMMON.uz.steps },
      faq: [
        ["214(b) rad javobi nima?", "Bu konsul arizachi vataniga qaytishiga ishonch hosil qilmaganini bildiradi. Bunday holatda o‘sha hujjatlar bilan qayta topshirish odatda o‘sha natijani beradi — avval nima o‘zgarganini aniqlash kerak."],
        ["Suhbat qaysi tilda bo‘ladi?", "Odatda ingliz tilida, kerak bo‘lsa tarjimon xizmati so‘raladi. Mashqni ham shu formatda o‘tkazamiz."],
        ["Konsullik yig‘imi xizmat narxiga kiradimi?", "Yo‘q, konsullik yig‘imi alohida to‘lanadi. Joriy summani ish boshlashdan oldin rasmiy manbadan tekshirib aytamiz."],
        ["Vizani kafolatlaysizmi?", VISA_GUARANTEE.uz],
      ],
    },
  },
  ru: {
    hub: {
      eyebrow: "Туристические визы",
      h1: "Туристическая виза: анкета без ошибок, готовые документы, уверенное интервью.",
      sub: "Для тех, кто хочет свободно путешествовать: шенгенская виза в 29 стран Европы, виза в США (B1/B2) и другие популярные направления.",
      img: "/img/plane-wing.jpg",
      help: { title: "Что мы делаем.", lead: "Отказ в туристической визе часто вызван мелким несоответствием в документах. Поэтому пакет от начала до конца собираем сами.", items: COMMON.ru.help },
      steps: { title: "Как мы работаем.", items: COMMON.ru.steps },
      faq: [
        ["В какие страны оформляете туристические визы?", "Основные направления — Шенгенская зона (29 стран Европы) и США. Помогаем и с другими популярными направлениями — отметьте страну в анкете."],
        ["Вы гарантируете визу?", VISA_GUARANTEE.ru],
        ["А если уже был отказ?", "Сначала разбираем причину отказа, затем говорим, что изменилось и когда подавать снова имеет смысл."],
        ["Консульский сбор входит в стоимость?", "Нет, консульский сбор и сбор визового центра оплачиваются отдельно. Называем их до начала работы."],
      ],
    },
    shengen: {
      eyebrow: "Шенгенская виза",
      h1: "Шенгенская виза: одна виза — 29 стран Европы.",
      sub: "Для поездок во Францию, Германию, Италию, Испанию и другие страны Шенгена. От выбора консульства до собеседования — вместе с нами.",
      img: "/img/countries/italiya.jpg",
      facts: [
        ["29", "стран — по одной шенгенской визе"],
        ["90 / 180", "до 90 дней в любом периоде 180 дней"],
        ["€90", "стандартный консульский сбор для взрослых (сервис визового центра — отдельно)"],
      ],
      help: {
        title: "Как помогаем с Шенгеном.",
        items: [
          { t: "Правильное консульство", d: "Определяем, в консульство какой страны подавать, — по тому, где вы проведёте больше времени." },
          { t: "Документы без ошибок", d: "Анкета, авиабилеты и бронь отеля — строго по требованиям." },
          { t: "Финансовые показатели", d: "Подсказываем, как показать средства на счёте по требованиям посольства, и предупреждаем подозрительные ситуации — например, резкое зачисление крупной суммы." },
          { t: "Подготовка к собеседованию", d: "Психологически и практически готовим к собеседованию в консульстве." },
        ],
      },
      steps: { title: "Как мы работаем.", items: COMMON.ru.steps },
      faq: [
        ["В консульство какой страны подавать?", "Главное правило: той страны, где проведёте больше всего времени. Если в нескольких странах поровну — той, куда въезжаете первой. Скажем точно по вашему маршруту."],
        ["За сколько подавать документы?", "Подать можно не раньше чем за 6 месяцев до поездки и не позже чем за 15 дней. Из-за очередей и сбора документов советуем начинать за 1–2 месяца."],
        ["Сколько можно находиться по шенгенской визе?", "Краткосрочная виза позволяет находиться до 90 дней в любом периоде 180 дней. Число дней и срок визы определяет консул."],
        ["Вы гарантируете визу?", VISA_GUARANTEE.ru],
      ],
    },
    aqsh: {
      eyebrow: "Виза в США (B1/B2)",
      h1: "Виза в США B1/B2: от DS-160 до собеседования в посольстве.",
      sub: "Виза для туризма и деловых поездок в США — одна из самых ответственных: решение принимается на собеседовании в посольстве. Заполняем анкету без ошибок и готовим к нему.",
      img: "/img/countries/aqsh.jpg",
      facts: [
        ["DS-160", "онлайн-анкета на английском — основа визы"],
        ["Интервью", "в посольстве США — решающий этап"],
        ["214(b)", "самая частая причина отказа: не доказана связь с родиной"],
      ],
      help: {
        title: "Как помогаем с визой в США.",
        items: [
          { t: "Анкета DS-160", d: "Самую важную и сложную часть визы — анкету DS-160 — заполняем на английском без ошибок и строго по требованиям консульства." },
          { t: "Подготовка к собеседованию", d: "Наши специалисты учат, как отвечать и как доказать связь с родиной: работа, семья, имущество." },
          { t: "Снижение риска отказа", d: "Разбираем прошлые ошибки и готовим сильный кейс." },
          { t: "Документы и финансы", d: "Помогаем подготовить справку с работы, доходы и банковские документы в соответствии с анкетой." },
        ],
      },
      steps: { title: "Как мы работаем.", items: COMMON.ru.steps },
      faq: [
        ["Что такое отказ по 214(b)?", "Это значит, что консул не убедился, что заявитель вернётся домой. Подавать снова с теми же документами обычно бесполезно — сначала нужно понять, что изменилось."],
        ["На каком языке собеседование?", "Обычно на английском, при необходимости можно попросить переводчика. Тренируемся в том же формате."],
        ["Консульский сбор входит в стоимость?", "Нет, консульский сбор оплачивается отдельно. Актуальную сумму проверяем по официальному источнику и называем до начала работы."],
        ["Вы гарантируете визу?", VISA_GUARANTEE.ru],
      ],
    },
  },
};

const LINKS: Record<Lang, { to: string; t: string; d: string; img: string }[]> = {
  uz: [
    { to: "/turistik-viza/shengen", t: "Shengen vizasi", d: "Yevropaning 29 davlati: Fransiya, Germaniya, Italiya, Ispaniya va boshqalar.", img: "/img/countries/italiya.jpg" },
    { to: "/turistik-viza/aqsh", t: "AQSh vizasi (B1/B2)", d: "Sayohat va ishbilarmonlik safarlari: DS-160, suhbat, 214(b) dan keyin.", img: "/img/countries/aqsh.jpg" },
  ],
  ru: [
    { to: "/turistik-viza/shengen", t: "Шенгенская виза", d: "29 стран Европы: Франция, Германия, Италия, Испания и другие.", img: "/img/countries/italiya.jpg" },
    { to: "/turistik-viza/aqsh", t: "Виза в США (B1/B2)", d: "Туризм и деловые поездки: DS-160, интервью, после 214(b).", img: "/img/countries/aqsh.jpg" },
  ],
};

export const TOURIST_META: Record<Lang, Record<TouristPage, { title: string; description: string }>> = {
  uz: {
    hub: { title: "Turistik viza: Shengen, AQSh B1/B2 va boshqa davlatlar", description: "Turistik viza xatosiz: DS-160 anketasi, bank va qaytish dalillari, bron va sug‘urta, suhbatga tayyorgarlik. Premium paketda rad bo‘lsa — 100% qaytarish." },
    shengen: { title: "Shengen vizasi O‘zbekistondan: konsullik, hujjatlar, suhbat", description: "Shengen vizasi — Yevropaning 29 davlati. Konsullikni tanlaymiz, anketa va bronlarni tayyorlaymiz, bank hisobi va suhbat bo‘yicha yordam beramiz." },
    aqsh: { title: "AQSh vizasi B1/B2: DS-160 va elchixonadagi suhbat", description: "AQSh turistik vizasi B1/B2: DS-160 anketasini xatosiz to‘ldiramiz, suhbatga tayyorlaymiz, 214(b) rad javobidan keyin kuchli keys tayyorlaymiz." },
  },
  ru: {
    hub: { title: "Туристическая виза: Шенген, США B1/B2 и другие страны", description: "Туристическая виза без ошибок: анкета DS-160, банк и доказательства возвращения, брони, страховка, собеседование. В Premium — 100% возврат при отказе." },
    shengen: { title: "Шенгенская виза из Узбекистана: консульство, документы, собеседование", description: "Шенгенская виза — 29 стран Европы. Выбираем консульство, готовим анкету и брони, помогаем показать средства на счёте и пройти собеседование." },
    aqsh: { title: "Виза в США B1/B2: DS-160 и собеседование в посольстве", description: "Туристическая виза в США B1/B2: заполняем DS-160 без ошибок, готовим к собеседованию, после отказа 214(b) собираем сильный кейс." },
  },
};

export default function TouristVisa({ lang, page }: { lang: Lang; page: TouristPage }) {
  const p = PAGES[lang][page];
  const links = LINKS[lang].filter((l) => !l.to.endsWith(`/${page}`));
  const back = lang === "uz" ? "Barcha turistik vizalar" : "Все туристические визы";
  return (
    <>
      <FaqLd items={p.faq} />
      <section className="relative -mt-16 overflow-hidden bg-night text-white">
        <Image src={p.img} alt="" fill priority sizes="100vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,31,23,0.97)_0%,rgba(11,31,23,0.85)_45%,rgba(11,31,23,0.4)_100%)]" />
        <div className="wrap relative grid gap-10 pb-16 pt-28 md:pt-32 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:pb-24">
          <div className="flex flex-col justify-center">
            {page !== "hub" && (
              <Link href={href(lang, "/turistik-viza")} className="mb-4 text-[14px] font-semibold text-white/60 hover:text-white">
                ← {back}
              </Link>
            )}
            <p className="text-[15px] font-semibold text-emerald">{p.eyebrow}</p>
            <h1 className="mt-5 text-[38px] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[50px] xl:text-[60px]">{p.h1}</h1>
            <p className="mt-6 max-w-[520px] text-[16px] leading-[1.6] text-white/75 md:text-[18px]">{p.sub}</p>
          </div>
          <div id="anketa" className="scroll-mt-20">
            <LeadForm lang={lang} funnel="tourist" />
          </div>
        </div>
      </section>

      {p.facts && (
        <section className="bg-paper">
          <div className="wrap grid gap-px overflow-hidden py-12 md:grid-cols-3">
            {p.facts.map(([n, t]) => (
              <div key={n} className="py-4 md:px-6 md:first:pl-0">
                <p className="text-[44px] font-extrabold leading-none tracking-[-0.04em] text-emerald-deep">{n}</p>
                <p className="mt-2 max-w-xs text-[15px] leading-snug text-ink-2">{t}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {page === "hub" && (
        <Section>
          <Head title={lang === "uz" ? "Yo‘nalishlar." : "Направления."} />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {links.map((l) => (
              <Link key={l.to} href={href(lang, l.to)} className="pc-card group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-2xl bg-night p-7 text-white">
                <Image src={l.img} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover opacity-60 transition-transform duration-500 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/70 to-transparent" />
                <div className="relative">
                  <p className="font-serif text-[34px] leading-[1.05] md:text-[42px]">{l.t}</p>
                  <p className="mt-3 max-w-md text-[15px] leading-snug text-white/80">{l.d}</p>
                  <span className="mt-5 inline-flex h-11 items-center rounded-full bg-white px-5 text-[14px] font-semibold text-ink">{lang === "uz" ? "Batafsil →" : "Подробнее →"}</span>
                </div>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <Section tone={page === "hub" ? "alt" : "paper"}>
        <Head title={p.help.title} lead={p.help.lead} />
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 md:grid-cols-2">
          {p.help.items.map((b, i) => (
            <div key={b.t} className="bg-paper p-7">
              <span className="text-[13px] font-semibold text-emerald-deep tnum">0{i + 1}</span>
              <p className="mt-2 text-[20px] font-bold tracking-[-0.01em]">{b.t}</p>
              <p className="mt-2 text-[15px] leading-[1.6] text-ink-2">{b.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="night">
        <Head night title={p.steps.title} />
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {p.steps.items.map((s, i) => (
            <li key={s.t} className="rounded-md border border-white/10 p-6">
              <span className="block h-1 w-8 bg-emerald" />
              <p className="mt-4 text-[13px] font-semibold text-white/50 tnum">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 text-[18px] font-semibold text-white">{s.t}</p>
              <p className="mt-2 text-[15px] leading-[1.55] text-white/65">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 max-w-3xl rounded-2xl border border-emerald/40 bg-emerald/10 p-6">
          <p className="text-[15px] font-bold text-emerald">{lang === "uz" ? "Premium paket kafolati" : "Гарантия Premium-пакета"}</p>
          <p className="mt-2 text-[15px] leading-[1.6] text-white/80">{VISA_GUARANTEE[lang]}</p>
        </div>
      </Section>

      {page !== "hub" && links.length > 0 && (
        <Section>
          <Head title={lang === "uz" ? "Boshqa yo‘nalishlar." : "Другие направления."} />
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
            {links.map((l) => (
              <li key={l.to} className="border-b border-line">
                <Link href={href(lang, l.to)} className="block py-4 text-[16px] font-semibold hover:text-emerald-deep">
                  {l.t} →
                </Link>
              </li>
            ))}
            <li className="border-b border-line">
              <Link href={href(lang, "/talaba-vizasi")} className="block py-4 text-[16px] font-semibold hover:text-emerald-deep">
                {lang === "uz" ? "Talaba vizasi →" : "Студенческая виза →"}
              </Link>
            </li>
          </ul>
        </Section>
      )}

      <section className="bg-cream">
        <div className="wrap grid gap-10 py-14 md:py-24 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <Head title={lang === "uz" ? "Savollar." : "Вопросы."} />
          <Faq items={p.faq} />
        </div>
      </section>
    </>
  );
}
