import type { Lang } from "./i18n";

export type Question = {
  id: string;
  label: Record<Lang, string>;
  multi?: boolean;
  options: { v: string; t: Record<Lang, string> }[];
};

const o = (v: string, uz: string, ru: string) => ({ v, t: { uz, ru } });

export const ADMISSION: Question[] = [
  {
    id: "who",
    label: { uz: "Anketani kim to‘ldiryapti?", ru: "Кто заполняет анкету?" },
    options: [o("student", "Talabaning o‘zi", "Сам студент"), o("parent", "Ota-ona", "Родитель")],
  },
  {
    id: "level",
    label: { uz: "Qaysi bosqichda o‘qimoqchisiz?", ru: "На какую ступень хотите поступать?" },
    options: [
      o("bachelor", "Bakalavriat", "Бакалавриат"),
      o("master", "Magistratura", "Магистратура"),
      o("phd", "PhD / doktorantura", "PhD / докторантура"),
      o("language", "Til kursi / foundation", "Языковой курс / foundation"),
    ],
  },
  {
    id: "country",
    multi: true,
    label: { uz: "Qaysi davlatlar qiziqtiradi?", ru: "Какие страны рассматриваете?" },
    options: [
      o("usa", "AQSh", "США"),
      o("uk", "Buyuk Britaniya", "Великобритания"),
      o("germany", "Germaniya", "Германия"),
      o("canada", "Kanada", "Канада"),
      o("europe", "Yevropa (boshqa)", "Европа (другие)"),
      o("asia", "Osiyo (Koreya, Yaponiya…)", "Азия (Корея, Япония…)"),
      o("unsure", "Hali bilmayman", "Пока не знаю"),
    ],
  },
  {
    id: "gpa",
    label: { uz: "O‘rtacha bahoingiz (GPA)?", ru: "Ваш средний балл (GPA)?" },
    options: [
      o("4.6+", "4.6 – 5.0 (yoki 3.7+ / 4.0)", "4.6 – 5.0 (или 3.7+ из 4.0)"),
      o("4.0-4.5", "4.0 – 4.5", "4.0 – 4.5"),
      o("<4.0", "4.0 dan past", "Ниже 4.0"),
      o("unknown", "Bilmayman / hali yo‘q", "Не знаю / пока нет"),
    ],
  },
  {
    id: "english",
    label: { uz: "Ingliz tili sertifikatingiz bormi?", ru: "Есть сертификат по английскому?" },
    options: [
      o("7+", "IELTS 7.0+ / TOEFL 100+", "IELTS 7.0+ / TOEFL 100+"),
      o("6-6.5", "IELTS 6.0 – 6.5", "IELTS 6.0 – 6.5"),
      o("preparing", "Tayyorlanyapman", "Готовлюсь"),
      o("none", "Hali yo‘q", "Пока нет"),
    ],
  },
  {
    id: "intake",
    label: { uz: "Qachon o‘qishni boshlamoqchisiz?", ru: "Когда планируете начать учёбу?" },
    options: [
      o("2026", "2026-yil kuzida", "Осенью 2026"),
      o("2027", "2027-yilda", "В 2027 году"),
      o("2028+", "2028 yoki keyinroq", "В 2028 или позже"),
      o("info", "Hozircha ma’lumot olmoqchiman", "Пока собираю информацию"),
    ],
  },
  {
    id: "funding",
    label: { uz: "Moliyalashtirish bo‘yicha rejangiz?", ru: "Как планируете финансировать учёбу?" },
    options: [
      o("full", "Faqat to‘liq grant (full scholarship)", "Только полный грант"),
      o("partial", "Qisman grant + o‘z mablag‘im", "Частичный грант + свои средства"),
      o("self", "O‘z hisobimdan", "За свой счёт"),
      o("unsure", "Maslahat kerak", "Нужна консультация"),
    ],
  },
  {
    id: "budget",
    label: {
      uz: "Tayyorgarlik va hamrohlik xizmati uchun byudjet?",
      ru: "Бюджет на подготовку и сопровождение?",
    },
    options: [
      o("premium", "To‘liq hamrohlik — natija muhim", "Полное сопровождение — важен результат"),
      o("partial", "Faqat ayrim bosqichlar (hujjatlar, tanlov)", "Только отдельные этапы (документы, выбор)"),
      o("consult", "Avval konsultatsiya, keyin qaror", "Сначала консультация, потом решу"),
    ],
  },
  {
    id: "ready",
    label: { uz: "Qachon boshlashga tayyorsiz?", ru: "Когда готовы начать?" },
    options: [
      o("now", "Hoziroq", "Прямо сейчас"),
      o("month", "1 oy ichida", "В течение месяца"),
      o("later", "Keyinroq", "Позже"),
    ],
  },
];

export const VISA: Question[] = [
  {
    id: "country",
    label: { uz: "Qaysi davlatda o‘qiysiz?", ru: "В какой стране будете учиться?" },
    options: [
      o("usa", "AQSh (F-1)", "США (F-1)"),
      o("uk", "Buyuk Britaniya (Student visa)", "Великобритания (Student visa)"),
      o("germany", "Germaniya", "Германия"),
      o("canada", "Kanada (study permit)", "Канада (study permit)"),
      o("korea", "Koreya (D-2 / D-4)", "Корея (D-2 / D-4)"),
      o("japan", "Yaponiya", "Япония"),
      o("europe", "Yevropa: Italiya, Polsha va boshqa", "Европа: Италия, Польша и др."),
      o("other", "Boshqa: Turkiya, Xitoy, Avstraliya…", "Другая: Турция, Китай, Австралия…"),
    ],
  },
  {
    id: "offer",
    label: { uz: "Universitetdan qabul xati bormi?", ru: "Есть письмо о зачислении от вуза?" },
    options: [
      o("yes", "Ha — I-20 / CAS / offer bor", "Да — есть I-20 / CAS / offer"),
      o("conditional", "Shartli offer (conditional)", "Условный offer (conditional)"),
      o("waiting", "Topshirganman, javob kutyapman", "Подал(а), жду ответа"),
      o("no", "Hali topshirmaganman", "Ещё не подавал(а)"),
    ],
  },
  {
    id: "funds",
    label: { uz: "O‘qish va yashash xarajatlarini kim qoplaydi?", ru: "Кто оплачивает учёбу и проживание?" },
    options: [
      o("parents", "Ota-onam (homiy)", "Родители (спонсор)"),
      o("self", "O‘zim", "Сам(а)"),
      o("grant", "Grant / scholarship", "Грант / стипендия"),
      o("unsure", "Hali aniq emas", "Пока не ясно"),
    ],
  },
  {
    id: "refusal",
    label: { uz: "Avval viza rad etilganmi?", ru: "Были отказы в визе?" },
    options: [
      o("no", "Yo‘q", "Нет"),
      o("one", "Ha, bir marta", "Да, один раз"),
      o("many", "Ha, bir necha marta", "Да, несколько раз"),
    ],
  },
  {
    id: "applicants",
    label: { uz: "Kim boradi?", ru: "Кто едет?" },
    options: [
      o("solo", "Faqat men", "Только я"),
      o("family", "Turmush o‘rtog‘im / farzandlarim bilan", "С супругом(ой) / детьми"),
    ],
  },
  {
    id: "timing",
    label: { uz: "O‘qish qachon boshlanadi?", ru: "Когда начинается учёба?" },
    options: [
      o("3m", "3 oy ichida", "В течение 3 месяцев"),
      o("6m", "3–6 oydan keyin", "Через 3–6 месяцев"),
      o("later", "6 oydan keyin", "Больше чем через 6 месяцев"),
    ],
  },
  {
    id: "budget",
    label: { uz: "Qanday yordam kerak?", ru: "Какая помощь нужна?" },
    options: [
      o("premium", "To‘liq hamrohlik — hujjatlardan intervyugacha", "Полное сопровождение — от документов до интервью"),
      o("check", "Hujjatlarni tekshirish va intervyuga tayyorgarlik", "Проверка документов и подготовка к интервью"),
      o("consult", "Avval konsultatsiya", "Сначала консультация"),
    ],
  },
];

export const TOURIST: Question[] = [
  {
    id: "country",
    label: { uz: "Qayerga bormoqchisiz?", ru: "Куда планируете поездку?" },
    options: [
      o("schengen", "Shengen (Yevropa)", "Шенген (Европа)"),
      o("usa", "AQSh (B1/B2)", "США (B1/B2)"),
      o("uk", "Buyuk Britaniya", "Великобритания"),
      o("other", "Boshqa davlat", "Другая страна"),
    ],
  },
  {
    id: "refusal",
    label: { uz: "Avval viza rad etilganmi?", ru: "Были отказы в визе?" },
    options: [
      o("no", "Yo‘q", "Нет"),
      o("one", "Ha, bir marta", "Да, один раз"),
      o("many", "Ha, bir necha marta", "Да, несколько раз"),
    ],
  },
  {
    id: "timing",
    label: { uz: "Qachon jo‘namoqchisiz?", ru: "Когда планируете ехать?" },
    options: [
      o("1m", "1 oy ichida", "В течение месяца"),
      o("3m", "1–3 oydan keyin", "Через 1–3 месяца"),
      o("later", "3 oydan keyin", "Больше чем через 3 месяца"),
    ],
  },
  {
    id: "applicants",
    label: { uz: "Kim boradi?", ru: "Кто едет?" },
    options: [
      o("solo", "Faqat men", "Только я"),
      o("family", "Oila bilan", "С семьёй"),
      o("group", "Do‘stlar / hamkasblar bilan", "С друзьями / коллегами"),
    ],
  },
];

export const RESIDENCY: Question[] = [
  {
    id: "goal",
    label: { uz: "Xorijda nima maqsadda yashamoqchisiz?", ru: "С какой целью планируете жить за рубежом?" },
    options: [
      o("invest", "Investitsiya yoki ko‘chmas mulk orqali", "Через инвестиции или недвижимость"),
      o("passive", "Passiv daromad yoki pensiya hisobiga", "На пассивный доход или пенсию"),
      o("family", "Oila bilan birlashish", "Воссоединение с семьёй"),
      o("other", "Boshqa / hali aniq emas", "Другое / пока не ясно"),
    ],
  },
  {
    id: "country",
    label: { uz: "Qaysi davlat qiziqtiradi?", ru: "Какая страна интересует?" },
    options: [
      o("europe", "Yevropa", "Европа"),
      o("usa", "AQSh", "США"),
      o("uk", "Buyuk Britaniya", "Великобритания"),
      o("other", "Boshqa davlat", "Другая страна"),
    ],
  },
  {
    id: "timing",
    label: { uz: "Qachon ko‘chmoqchisiz?", ru: "Когда планируете переезд?" },
    options: [
      o("6m", "6 oy ichida", "В течение 6 месяцев"),
      o("year", "Bir yil ichida", "В течение года"),
      o("info", "Hozircha ma’lumot yig‘yapman", "Пока собираю информацию"),
    ],
  },
];

const pick = (qs: Question[], ids: string[]) => ids.map((id) => qs.find((q) => q.id === id)!);
export const ADMISSION_SHORT = pick(ADMISSION, ["country", "level", "intake", "funding"]);
export const VISA_SHORT = pick(VISA, ["country", "offer", "refusal", "timing"]);
export const TOURIST_SHORT = TOURIST;
export const RESIDENCY_SHORT = RESIDENCY;
