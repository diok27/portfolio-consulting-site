import Image from "next/image";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import { Faq, FaqLd, Head, Section } from "@/components/ui";
import { bySlug } from "@/lib/articles";
import { href, type Lang } from "@/lib/i18n";

const DIRS: Record<Lang, { t: string; d: string }[]> = {
  uz: [
    { t: "Investitsiya va ko‘chmas mulk orqali", d: "«Oltin viza» va investor dasturlari: mulk, fond yoki davlat obligatsiyalariga sarmoya evaziga yashash ruxsati." },
    { t: "Passiv daromad hisobiga", d: "Ishlamasdan yashash uchun vizalar: daromad ijara, dividend, foiz yoki jamg‘armadan keladi." },
    { t: "Pensionerlar uchun", d: "Pensiya va barqaror daromad bilan uzoq muddat yashash dasturlari." },
    { t: "Oila bilan birlashish", d: "Xorijda qonuniy yashayotgan turmush o‘rtog‘i, ota-ona yoki farzand yoniga ko‘chish." },
  ],
  ru: [
    { t: "Через инвестиции и недвижимость", d: "«Золотые визы» и программы для инвесторов: вид на жительство за вложение в недвижимость, фонды или госбумаги." },
    { t: "На пассивный доход", d: "Визы для жизни без работы в стране: доход приходит из аренды, дивидендов, процентов или сбережений." },
    { t: "Для пенсионеров", d: "Программы долгосрочного проживания при пенсии и стабильном доходе." },
    { t: "Воссоединение с семьёй", d: "Переезд к супругу, родителям или детям, которые законно живут за рубежом." },
  ],
};
const DIR_LINKS: string[][] = [
  ["golden-visa", "investitsiya-orqali-ikamet-eng-arzon", "gretsiya-oltin-viza", "dubay-kochmas-mulk-viza", "turkiya-kochmas-mulk-ikamet", "vengriya-guest-investor-dasturi", "italiya-investor-viza", "koreya-f2-investitsiya-viza"],
  ["ispaniya-nolukrativ-viza", "portugaliya-d7-hujjatlar", "gretsiya-fip-viza", "italiya-elektiv-rezidentlik-viza", "fransiya-visiteur-uzoq-muddatli-viza", "avstriya-privatier-ikamet", "kipr-kategoriya-f-ikamet", "ikamet-uchun-daromad-isboti"],
  ["bae-pensiya-viza", "panama-pensionado-viza", "filippin-srrv-pensiya-viza", "malayziya-mm2h", "tailand-ltr-viza"],
  ["germaniya-oilaviy-qoshilish", "polsha-oilaviy-ikamet", "chexiya-oilaviy-ikamet", "turkiya-oilaviy-ikamet", "bae-oila-homiyligi-ikamet"],
];

const C = {
  uz: {
    eyebrow: "Viza va rezidentlik",
    h1: "Xorijda uzoq muddat yashash: to‘g‘ri viza turidan boshlanadi.",
    sub: "Investitsiya, passiv daromad, pensiya yoki oila asosida yashash ruxsati. Maqsadingizga mos dasturni tanlaymiz va hujjatlarni davlat talablariga moslab tayyorlaymiz.",
    diff: {
      title: "Turistik viza va rezidentlik — farqi nimada.",
      lead: "Bu ikki xil maqom. Noto‘g‘ri viza turini tanlash — vaqt, pul va keyingi arizalardagi muammolar.",
      a: ["Turistik viza", ["Qisqa muddatli safar", "Odatda 90 kungacha", "Safardan keyin vatanga qaytish kutiladi"]],
      b: ["Rezidentlik", ["Mamlakatda qonuniy yashash maqomi", "Asos: investitsiya, daromad, pensiya yoki oila", "Uzaytirish va keyingi bosqichlar rejasi"]],
    },
    dirs: { title: "Qaysi asosda yashash mumkin.", lead: "Rezidentlik yo‘li daromad manbai va oilaviy holatga bog‘liq. Har bir yo‘nalish bo‘yicha batafsil maqolalar:" },
    help: {
      title: "Nima qilamiz.",
      items: [
        ["Maqsad va variantlar tahlili", "Daromad manbai, byudjet va oilaviy holatingizni ko‘rib, sizga mos rezidentlik dasturlarini tanlaymiz."],
        ["Talablar va muddatlar", "Tanlangan dastur bo‘yicha summa, hujjatlar, muddatlar va bosqichlarni rasmiy manbalar asosida tushuntiramiz."],
        ["Shaxsiy keys", "Hujjatlaringiz, daromad isboti va tarjimalarni aynan tanlangan davlat talablariga moslab tayyorlaymiz."],
        ["Oxirigacha nazorat", "Ariza topshirishdan qaror va yashash kartasini olguncha yoningizdamiz."],
      ] as [string, string][],
    },
    faq: [
      ["Qaysi davlatlar bo‘yicha ishlaysiz?", "Davlat maqsadingiz va byudjetingizga qarab tanlanadi: Yevropa, BAA, Turkiya, Osiyo va boshqa yo‘nalishlar. Birinchi konsultatsiyada real variantlarni aytamiz — anketada qiziqtirgan davlatni belgilang."],
      ["Turistik viza bilan borib, keyin qolish mumkinmi?", "Bu xavfli yo‘l: ko‘p davlatlarda turistik vizada maqomni o‘zgartirib bo‘lmaydi, qoidabuzarlik esa keyingi vizalarga ta’sir qiladi. Shuning uchun viza turini boshidan maqsadga qarab tanlaymiz."],
      ["Passiv daromad qanday tasdiqlanadi?", "Odatda bank ko‘chirmalari, ijara shartnomalari, dividend yoki pensiya hujjatlari bilan. Talab qilinadigan summa va hujjatlar davlatga bog‘liq, ularni rasmiy ro‘yxat bo‘yicha tayyorlaymiz."],
      ["Qancha vaqt oladi?", "Davlat va dasturga qarab bir necha oydan bir yilgacha va undan ko‘p. Aniq muddatni holatingizni ko‘rgandan keyin aytamiz."],
    ] as [string, string][],
  },
  ru: {
    eyebrow: "Виза и резидентство",
    h1: "Жить за рубежом долго: всё начинается с правильного типа визы.",
    sub: "Вид на жительство через инвестиции, на пассивный доход, для пенсионеров или по воссоединению семьи. Подбираем программу под вашу цель и готовим документы под требования страны.",
    diff: {
      title: "Туристическая виза и резидентство — в чём разница.",
      lead: "Это два разных статуса. Неверно выбранный тип визы стоит времени, денег и проблем с будущими заявками.",
      a: ["Туристическая виза", ["Короткая поездка", "Обычно до 90 дней", "После поездки ожидается возвращение домой"]],
      b: ["Резидентство", ["Законный статус проживания в стране", "Основание: инвестиции, доход, пенсия или семья", "План продления и следующих шагов"]],
    },
    dirs: { title: "На каком основании можно жить за рубежом.", lead: "Путь к резидентству зависит от источника дохода и семейной ситуации. Подробные статьи по каждому направлению:" },
    help: {
      title: "Что мы делаем.",
      items: [
        ["Разбор цели и вариантов", "Смотрим на источник дохода, бюджет и семейную ситуацию и подбираем подходящие программы резидентства."],
        ["Требования и сроки", "Объясняем суммы, документы, сроки и этапы выбранной программы по официальным источникам."],
        ["Ваш личный кейс", "Готовим документы, подтверждение дохода и переводы именно под требования выбранной страны."],
        ["Контроль до конца", "Рядом от подачи до решения и получения карты резидента."],
      ] as [string, string][],
    },
    faq: [
      ["С какими странами работаете?", "Страну подбираем под цель и бюджет: Европа, ОАЭ, Турция, Азия и другие направления. На первой консультации назовём реальные варианты — отметьте интересующую страну в анкете."],
      ["Можно уехать по туристической визе и остаться?", "Это рискованный путь: во многих странах сменить статус с туристической визы нельзя, а нарушение повлияет на будущие визы. Поэтому тип визы выбираем сразу под цель."],
      ["Как подтвердить пассивный доход?", "Обычно выписками банка, договорами аренды, документами о дивидендах или пенсии. Требуемая сумма и перечень зависят от страны, документы готовим по официальному списку."],
      ["Сколько времени это занимает?", "В зависимости от страны и программы — от нескольких месяцев до года и дольше. Точный срок скажем после разбора ситуации."],
    ] as [string, string][],
  },
};

export const RESIDENCY_META: Record<Lang, { title: string; description: string }> = {
  uz: { title: "Rezidentlik: investitsiya, passiv daromad va oila orqali", description: "Xorijda yashash ruxsati: oltin vizalar, passiv daromad va pensiya vizalari, oila birlashuvi. Dastur tanlash va hujjatlarni tayyorlash." },
  ru: { title: "ВНЖ за рубежом: инвестиции, пассивный доход, семья", description: "Вид на жительство за рубежом: золотые визы, визы на пассивный доход и для пенсионеров, воссоединение семьи. Подбор программы и документы." },
};

export default function Residency({ lang }: { lang: Lang }) {
  const c = C[lang];
  return (
    <>
      <FaqLd items={c.faq} />
      <section className="relative -mt-16 overflow-hidden bg-night text-white">
        <Image src="/img/plane-window.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,31,23,0.97)_0%,rgba(11,31,23,0.85)_45%,rgba(11,31,23,0.4)_100%)]" />
        <div className="wrap relative grid gap-10 pb-16 pt-28 md:pt-32 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:pb-24">
          <div className="flex flex-col justify-center">
            <p className="text-[15px] font-semibold text-emerald">{c.eyebrow}</p>
            <h1 className="mt-5 text-[38px] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[50px] xl:text-[60px]">{c.h1}</h1>
            <p className="mt-6 max-w-[520px] text-[16px] leading-[1.6] text-white/75 md:text-[18px]">{c.sub}</p>
          </div>
          <div id="anketa" className="scroll-mt-20">
            <LeadForm lang={lang} funnel="residency" />
          </div>
        </div>
      </section>

      <Section>
        <Head title={c.diff.title} lead={c.diff.lead} />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[c.diff.a, c.diff.b].map(([t, items], k) => (
            <div key={t as string} className={`rounded-2xl p-7 ${k ? "bg-night text-white" : "border border-ink/10 bg-paper"}`}>
              <p className="text-[24px] font-extrabold tracking-[-0.02em]">{t as string}</p>
              <ul className="mt-5 grid gap-2.5">
                {(items as string[]).map((x) => (
                  <li key={x} className={`flex gap-3 text-[15px] leading-snug ${k ? "text-white/80" : "text-ink-2"}`}>
                    <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-emerald" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="alt">
        <Head title={c.dirs.title} lead={c.dirs.lead} />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {DIRS[lang].map((d, i) => (
            <div key={d.t} className="rounded-2xl border border-ink/10 bg-paper p-7">
              <p className="text-[20px] font-bold tracking-[-0.01em]">{d.t}</p>
              <p className="mt-2 text-[15px] leading-[1.6] text-ink-2">{d.d}</p>
              <ul className="mt-4 grid gap-2">
                {DIR_LINKS[i].map((slug) => {
                  const a = bySlug(slug);
                  return a ? (
                    <li key={slug}>
                      <Link href={href(lang, `/maqolalar/${slug}`)} className="text-[15px] font-medium text-emerald-deep hover:text-ink">
                        {a[lang].t}
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Head title={c.help.title} />
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 md:grid-cols-2">
          {c.help.items.map(([t, d], i) => (
            <div key={t} className="bg-paper p-7">
              <span className="text-[13px] font-semibold text-emerald-deep tnum">0{i + 1}</span>
              <p className="mt-2 text-[20px] font-bold tracking-[-0.01em]">{t}</p>
              <p className="mt-2 text-[15px] leading-[1.6] text-ink-2">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-cream">
        <div className="wrap grid gap-10 py-14 md:py-24 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <Head title={lang === "uz" ? "Savollar." : "Вопросы."} />
            <Link href={href(lang, "/talaba-vizasi")} className="mt-6 inline-block text-[15px] font-semibold text-emerald-deep hover:text-ink">
              {lang === "uz" ? "Talaba vizasi →" : "Студенческая виза →"}
            </Link>
          </div>
          <Faq items={c.faq} />
        </div>
      </section>
    </>
  );
}
