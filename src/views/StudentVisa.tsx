import Image from "next/image";
import Link from "next/link";
import CountryShowcase from "@/components/CountryShowcase";
import LeadForm from "@/components/LeadForm";
import Passport from "@/components/Passport";
import { Faq, FaqLd, Head, Section } from "@/components/ui";
import { ARTICLES } from "@/lib/articles";
import { VISA_GUARANTEE } from "@/lib/company";
import { href, type Lang } from "@/lib/i18n";

const C = {
  uz: {
    eyebrow: "Talaba vizasi",
    h1: "Talaba vizasi: offerdan pasportdagi vizagacha.",
    sub: "Offer olindi — endi konsulni ishontirish kerak. Moliya, anketa va intervyuni bitta mantiqqa keltiramiz: AQSh F-1, Buyuk Britaniya, Germaniya, Kanada, Koreya, Yaponiya va boshqa davlatlar.",
    proof: ["3 savol", "Konsul har bir talabadan bir xil narsani bilmoqchi: rostdan o‘qishga borasizmi, to‘lay olasizmi va keyin nima qilasiz."],
    checks: {
      title: "Konsul nimani tekshiradi.",
      lead: "Hujjatlar ro‘yxati davlatga qarab farq qiladi, lekin savollar hamma joyda bir xil.",
      items: [
        ["O‘qish niyati", "Nega shu dastur va universitet, oldingi ta’lim bilan qanday bog‘liq, til darajasi yetarlimi."],
        ["Moliya", "Kim to‘laydi, pul qayerdan, hisobda qancha vaqt turibdi — summa emas, manba muhim."],
        ["Kelajak reja", "O‘qishdan keyin nima: kasb, vatan bilan aloqa, aniq maqsad."],
      ],
    },
    steps: {
      title: "Qanday ishlaymiz.",
      items: [
        ["Holat tahlili", "Offer, moliya, oila, safar tarixi va avvalgi rad javoblari — xavfli joylarni oldindan topamiz."],
        ["Moliya rejasi", "Qancha, kimning hisobida, qachondan — davlat talabiga qarab: 28 kunlik qoida, Sperrkonto, I-20 summasi."],
        ["Hujjatlar paketi", "Homiylik xati, bank, daromad, ta’lim hujjatlari, tarjima va apostil — bir-biriga zid joy qolmaydi."],
        ["Anketa va navbat", "DS-160, gov.uk, IRCC yoki elchixona anketasi — har bir javob hujjatlarga mos."],
        ["Intervyu mashqi", "Real savollar bilan mashq: qisqa, aniq va o‘z so‘zlaringiz bilan."],
        ["Viza va jo‘nash", "Kirish qoidalari, yashash ruxsati va kelgandan keyingi birinchi qadamlar."],
      ],
    },
    refusal: {
      title: "Avval rad javobi olganmisiz?",
      lead: "Rad sababini tahlil qilmasdan qayta topshirish xavfli: o‘sha hujjatlar o‘sha natijani beradi, har bir yangi rad esa keyingi arizalarga ta’sir qiladi.",
      steps: [
        ["Rad xatini tahlil", "214(b), UK rad xati, Shengen standart formasi — aniq sabab topiladi."],
        ["Nima o‘zgardi", "Offer, moliya, til, reja — yangi arizaning asosi."],
        ["Qaror", "Hozir topshirish, keyingi intake’ni kutish yoki davlatni o‘zgartirish."],
        ["Yangi paket", "Yangi dalillar va intervyuga qayta tayyorgarlik."],
      ],
      honest: VISA_GUARANTEE.uz,
    },
    family: {
      title: "Oila bilan borasizmi?",
      lead: "Talaba vizasi oila a’zolariga qanday huquq berishi davlat va dastur darajasiga bog‘liq. Masalan, Buyuk Britaniyada 2024 yildan bakalavriat va oddiy magistratura talabalari oilani olib bora olmaydi, Kanadada esa magistratura va PhD talabalarining turmush o‘rtog‘i ishlash ruxsatini olishi mumkin. Buni dastur tanlashdan oldin tekshiramiz.",
    },
    compare: {
      title: "Biz bilan yoki mustaqil.",
      lead: "Siz «hujjat topshirish» uchun emas, xavfni oldindan ko‘rish uchun to‘laysiz.",
      head: ["", "Mustaqil", "Biz bilan"],
      rows: [
        ["Holat tahlili", "—", "Offer, moliya, oila, tarix — birinchi uchrashuvda"],
        ["Moliya rejasi", "Taxminan", "Davlat talabiga aniq: summa, muddat, kimning hisobi"],
        ["Hujjatlar mosligi", "O‘zingiz", "Anketa, bank, homiy, ta’lim — bitta mantiq"],
        ["Intervyuga tayyorgarlik", "Internetdagi savollar", "Holatingizga mos savollar bilan mashq"],
        ["Rad javobidan keyin", "Qayta urinish", "Sabab tahlili va yangi strategiya"],
      ],
    },
    articlesTitle: "Talaba vizasi bo‘yicha qo‘llanmalar.",
    faq: [
      ["Vizani kafolatlaysizmi?", VISA_GUARANTEE.uz],
      ["Offer boshqa joyda olingan bo‘lsa ham yordam berasizmi?", "Ha. Talaba vizasi — alohida xizmat: offer, I-20 yoki CAS qayerdan olinganidan qat’i nazar, viza bosqichini to‘liq olib boramiz."],
      ["Qachon boshlash kerak?", "Offer kelishi bilan, ideal holatda — undan oldin. Moliya hujjatlari (masalan, UK’dagi 28 kunlik qoida yoki Germaniyadagi Sperrkonto) va elchixona navbati vaqt talab qiladi."],
      ["Avval rad javobi olgan bo‘lsam ham yordam berasizmi?", "Ha. Avval rad sababini tahlil qilamiz, keyin qayta topshirish mantiqli yoki yo‘qligini halol aytamiz."],
      ["Konsullik to‘lovlari xizmat narxiga kiradimi?", "Yo‘q, konsullik, SEVIS, IHS va viza markazi to‘lovlari alohida to‘lanadi. Ularni ish boshlashdan oldin aniq aytamiz."],
      ["Intervyu qaysi tilda bo‘ladi?", "AQSh va Buyuk Britaniyada odatda ingliz tilida. Mashqni ham shu tilda o‘tkazamiz, kerak bo‘lsa avval o‘zbek yoki rus tilida tushuntiramiz."],
    ],
    faqTitle: "Savollar.",
    toEdu: "Chet elda o‘qish va grantlar →",
  },
  ru: {
    eyebrow: "Студенческая виза",
    h1: "Студенческая виза: от оффера до визы в паспорте.",
    sub: "Оффер получен — теперь нужно убедить консула. Сводим финансы, анкету и интервью в одну логику: F-1 в США, Великобритания, Германия, Канада, Корея, Япония и другие страны.",
    proof: ["3 вопроса", "Консул хочет узнать у каждого студента одно и то же: правда ли вы едете учиться, сможете ли платить и что будет потом."],
    checks: {
      title: "Что проверяет консул.",
      lead: "Список документов зависит от страны, но вопросы везде одни и те же.",
      items: [
        ["Намерение учиться", "Почему эта программа и вуз, как они связаны с прошлым образованием, хватает ли языка."],
        ["Финансы", "Кто платит, откуда деньги, сколько они лежат на счёте — важна не сумма, а источник."],
        ["Планы после учёбы", "Что дальше: профессия, связь с домом, понятная цель."],
      ],
    },
    steps: {
      title: "Как мы работаем.",
      items: [
        ["Разбор ситуации", "Оффер, финансы, семья, история поездок и прошлые отказы — заранее находим слабые места."],
        ["Финансовый план", "Сколько, на чьём счёте, с какой даты — под требование страны: правило 28 дней, Sperrkonto, сумма из I-20."],
        ["Пакет документов", "Спонсорское письмо, банк, доходы, документы об образовании, переводы и апостиль — без противоречий."],
        ["Анкета и запись", "DS-160, gov.uk, IRCC или анкета посольства — каждый ответ совпадает с документами."],
        ["Тренировка интервью", "Реальные вопросы: коротко, конкретно и своими словами."],
        ["Виза и вылет", "Правила въезда, ВНЖ и первые шаги после приезда."],
      ],
    },
    refusal: {
      title: "Уже был отказ?",
      lead: "Подавать снова, не разобрав причину, рискованно: те же документы дают тот же результат, а каждый новый отказ влияет на следующие заявки.",
      steps: [
        ["Разбор отказа", "214(b), письмо UK, стандартная форма Шенгена — находим точную причину."],
        ["Что изменилось", "Оффер, финансы, язык, планы — основа новой заявки."],
        ["Решение", "Подавать сейчас, ждать следующего intake или сменить страну."],
        ["Новый пакет", "Новые доказательства и повторная подготовка к интервью."],
      ],
      honest: VISA_GUARANTEE.ru,
    },
    family: {
      title: "Едете с семьёй?",
      lead: "Какие права студенческая виза даёт членам семьи, зависит от страны и уровня программы. Например, в Великобритании с 2024 года студенты бакалавриата и обычной магистратуры не могут брать семью, а в Канаде супруг магистранта или PhD может получить разрешение на работу. Проверяем это до выбора программы.",
    },
    compare: {
      title: "С нами или самостоятельно.",
      lead: "Вы платите не за «подачу документов», а за то, чтобы риски увидели заранее.",
      head: ["", "Самостоятельно", "С нами"],
      rows: [
        ["Разбор ситуации", "—", "Оффер, финансы, семья, история — на первой встрече"],
        ["Финансовый план", "Примерно", "Точно под требование страны: сумма, срок, чей счёт"],
        ["Согласованность документов", "Сами", "Анкета, банк, спонсор, образование — одна логика"],
        ["Подготовка к интервью", "Вопросы из интернета", "Тренировка на вопросах под вашу ситуацию"],
        ["После отказа", "Ещё попытка", "Разбор причины и новая стратегия"],
      ],
    },
    articlesTitle: "Гайды по студенческой визе.",
    faq: [
      ["Вы гарантируете визу?", VISA_GUARANTEE.ru],
      ["Поможете, если оффер получен без вас?", "Да. Студенческая виза — отдельная услуга: ведём визовый этап полностью, где бы ни были получены оффер, I-20 или CAS."],
      ["Когда начинать?", "Как только пришёл оффер, а лучше раньше. Финансовые документы (например, правило 28 дней в UK или Sperrkonto в Германии) и очередь в посольство требуют времени."],
      ["Поможете, если уже был отказ?", "Да. Сначала разбираем причину отказа, потом честно говорим, есть ли смысл подавать снова."],
      ["Консульские сборы входят в стоимость?", "Нет, консульский сбор, SEVIS, IHS и сборы визового центра оплачиваются отдельно. Называем их до начала работы."],
      ["На каком языке интервью?", "В США и Великобритании обычно на английском. Тренируемся тоже на нём, а при необходимости сначала объясняем всё на русском или узбекском."],
    ],
    faqTitle: "Вопросы.",
    toEdu: "Учёба за рубежом и гранты →",
  },
};

export default function StudentVisa({ lang }: { lang: Lang }) {
  const c = C[lang];
  const faq = c.faq as [string, string][];
  const guides = ARTICLES.filter((a) => a.cat === "visa");
  return (
    <div className="bg-night text-[#f2f5f3]">
      <FaqLd items={faq} />
      <section className="relative -mt-16 overflow-hidden">
        <Image src="/img/plane-wing.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,31,23,0.97)_0%,rgba(11,31,23,0.85)_45%,rgba(11,31,23,0.4)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-night to-transparent" />
        <div className="wrap relative grid gap-10 pb-16 pt-28 md:pt-32 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:pb-24">
          <div className="flex flex-col justify-center">
            <p className="text-[15px] font-semibold text-emerald">{c.eyebrow}</p>
            <h1 className="mt-5 text-[40px] font-extrabold leading-[0.97] tracking-[-0.045em] text-white sm:text-[54px] xl:text-[64px]">{c.h1}</h1>
            <p className="mt-6 max-w-[520px] text-[16px] leading-[1.6] text-white/75 md:text-[18px]">{c.sub}</p>
            <div className="mt-8 flex max-w-[520px] items-start gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
              <span className="shrink-0 text-[34px] font-extrabold leading-none tracking-[-0.04em] text-emerald">{c.proof[0]}</span>
              <p className="text-[14px] leading-[1.55] text-white/75">{c.proof[1]}</p>
            </div>
          </div>
          <div id="anketa" className="scroll-mt-20">
            <LeadForm lang={lang} funnel="visa" />
          </div>
        </div>
      </section>

      <section id="davlatlar" className="scroll-mt-16 bg-[#fbfaf7] py-20 text-ink md:py-24">
        <div className="wrap">
          <CountryShowcase lang={lang} modes={["visa"]} />
        </div>
      </section>

      <Section tone="night" className="border-t border-white/10">
        <Head night title={c.checks.title} lead={c.checks.lead} />
        <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 md:grid-cols-3">
          {c.checks.items.map(([t, d], i) => (
            <div key={t} className="reveal bg-night p-6">
              <span className="text-[13px] font-semibold text-emerald tnum">0{i + 1}</span>
              <p className="mt-3 text-[19px] font-semibold text-white">{t}</p>
              <p className="mt-2 text-[15px] leading-[1.6] text-white/65">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="night" id="jarayon" className="border-t border-white/10">
        <Head night title={c.steps.title} />
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {c.steps.items.map(([t, d], i) => (
            <li key={t} className="reveal rounded-md border border-white/10 p-6">
              <span className="block h-1 w-8 bg-emerald" />
              <p className="mt-4 text-[13px] font-semibold text-white/50 tnum">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 text-[18px] font-semibold text-white">{t}</p>
              <p className="mt-2 text-[15px] leading-[1.55] text-white/65">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="night" id="rad" className="border-t border-white/10">
        <Head night title={c.refusal.title} lead={c.refusal.lead} />
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {c.refusal.steps.map(([t, d], i) => (
            <li key={t} className="reveal rounded-md border border-white/10 p-6">
              <p className="text-[13px] font-semibold text-white/50 tnum">{i + 1}</p>
              <p className="mt-1 text-[17px] font-semibold text-white">{t}</p>
              <p className="mt-2 text-[15px] leading-[1.55] text-white/65">{d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-[15px] leading-[1.6] text-white/60">{c.refusal.honest}</p>
      </Section>

      <Section tone="night" id="oila" className="border-t border-white/10">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16">
          <Passport lang={lang} />
          <Head night title={c.family.title} lead={c.family.lead} />
        </div>
      </Section>

      <Section tone="night" className="border-t border-white/10">
        <Head night title={c.compare.title} lead={c.compare.lead} />
        <div className="mt-10 overflow-hidden rounded-md border border-white/10">
          <div className="hidden grid-cols-[1.2fr_1fr_1.4fr] bg-white/5 text-[14px] text-white/50 md:grid">
            {c.compare.head.map((h, i) => (
              <div key={i} className={`px-5 py-3 ${i === 2 ? "text-emerald" : ""}`}>
                {h}
              </div>
            ))}
          </div>
          {c.compare.rows.map(([a, b, p]) => (
            <div key={a} className="grid gap-1 border-t border-white/10 px-5 py-4 first:border-t-0 md:grid-cols-[1.2fr_1fr_1.4fr] md:gap-0 md:px-0 md:py-0 md:first:border-t">
              <div className="text-[15px] font-semibold text-white md:px-5 md:py-4">{a}</div>
              <div className="text-[14px] text-white/50 md:px-5 md:py-4">
                <span className="md:hidden">{c.compare.head[1]}: </span>
                {b}
              </div>
              <div className="text-[14px] text-white/85 md:px-5 md:py-4">
                <span className="text-emerald md:hidden">{c.compare.head[2]}: </span>
                {p}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-paper text-ink">
        <div className="wrap py-14 md:py-24">
          <Head title={c.articlesTitle} />
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((a) => (
              <li key={a.slug} className="border-b border-line">
                <Link href={href(lang, `/maqolalar/${a.slug}`)} className="block py-4 text-[15px] font-semibold leading-snug hover:text-emerald-deep">
                  {a[lang].t}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream text-ink">
        <div className="wrap grid gap-10 py-14 md:py-24 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <Head title={c.faqTitle} />
            <Link href={href(lang, "/chet-elda-oqish")} className="mt-6 inline-block text-[15px] font-semibold text-emerald-deep hover:text-ink">
              {c.toEdu}
            </Link>
          </div>
          <Faq items={faq} />
        </div>
      </section>
    </div>
  );
}
