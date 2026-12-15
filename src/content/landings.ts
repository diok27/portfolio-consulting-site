import type { Lang } from "@/lib/i18n";

export type LFunnel = "admission" | "visa" | "tourist" | "residency";
type T = Record<Lang, string>;
export type LOption = { v: string; t: T; exit?: boolean };
export type LQuestion = { id: string; label: T; hint?: T; multi?: boolean; options: LOption[] };

export type Landing = {
  slug: string;
  funnel: LFunnel;
  campaign: string;
  hold?: T;
  preset?: { id: string; label: string; value: string }[];
  meta: Record<Lang, { title: string; description: string }>;
  eyebrow: T;
  h1: T;
  sub: T;
  questions: LQuestion[];
  exit?: { title: T; text: T };
  doTitle: T;
  dos: Record<Lang, string[]>;
  dontTitle: T;
  donts: Record<Lang, string[]>;
  promise: T;
  faq: Record<Lang, [string, string][]>;
};

const o = (v: string, uz: string, ru: string, exit = false): LOption => ({ v, t: { uz, ru }, ...(exit && { exit }) });

const TIMING_Q = (uz: string, ru: string): LQuestion => ({
  id: "timing",
  label: { uz, ru },
  options: [o("3m", "3 oy ichida", "В течение 3 месяцев"), o("6m", "6 oy ichida", "В течение 6 месяцев"), o("year", "Bir yil ichida", "В течение года"), o("info", "Hozircha o‘rganyapman", "Пока изучаю")],
});

const REFUSAL_Q: LQuestion = {
  id: "refusal",
  label: { uz: "Avval vizaga rad javobi olganmisiz?", ru: "Были отказы в визе?" },
  options: [o("no", "Yo‘q", "Нет"), o("one", "Ha, bir marta", "Да, один раз"), o("many", "Ha, bir necha marta", "Да, несколько раз")],
};

export const LANDINGS: Landing[] = [
  {
    slug: "ishlash-huquqi-vizasi",
    funnel: "residency",
    campaign: "ishlash-huquqi-vizasi",
    hold: {
      uz: "Trafik faqat mijoz javoblaridan keyin: viza turi, ish beruvchi sharti, litsenziya.",
      ru: "Трафик только после ответов клиента: тип визы по странам, обязателен ли работодатель, лицензия.",
    },
    preset: [{ id: "goal", label: "С какой целью планируете жить за рубежом?", value: "Работа (виза с правом работы)" }],
    meta: {
      uz: { title: "Ishlash huquqini beruvchi viza: hujjatlar va anketa", description: "Chet elda ishlash huquqini beruvchi vizani rasmiylashtirishda yordam beramiz. Ish topib bermaymiz: 3 ta savolga javob bering, menejer holatingizni ko‘rib chiqadi." },
      ru: { title: "Виза с правом работы: документы и анкета", description: "Помогаем оформить визу, которая даёт право работать за рубежом. Работу не подбираем: ответьте на 3 вопроса, менеджер разберёт вашу ситуацию." },
    },
    eyebrow: { uz: "Ishlash huquqini beruvchi viza", ru: "Виза с правом работы" },
    h1: { uz: "Vizani rasmiylashtiramiz. Ish topib bermaymiz.", ru: "Оформляем визу. Работу не подбираем." },
    sub: {
      uz: "Chet elda ishlash huquqini beruvchi vizaga hujjat tayyorlashda yordam beramiz. 3 ta savolga javob bering: xizmatimiz sizga mos keladimi, 1 daqiqada bilib olasiz.",
      ru: "Помогаем подготовить документы на визу, которая даёт право работать за рубежом. Ответьте на 3 вопроса: за минуту станет ясно, подходит ли вам наша услуга.",
    },
    questions: [
      {
        id: "fit",
        label: { uz: "Biz ish topib bermaymiz, faqat vizani rasmiylashtiramiz. Bu sizga mos keladimi?", ru: "Мы не подбираем работу, только оформляем визу. Вам это подходит?" },
        options: [o("visa", "Ha, menga viza kerak", "Да, мне нужна виза"), o("job", "Yo‘q, men ish qidiryapman", "Нет, я ищу работу", true)],
      },
      {
        id: "country",
        label: { uz: "Qaysi davlatga?", ru: "Какая страна?" },
        options: [
          o("usa", "AQSh", "США"),
          o("canada", "Kanada", "Канада"),
          o("uk", "Buyuk Britaniya", "Великобритания"),
          o("australia", "Avstraliya", "Австралия"),
          o("europe", "Yevropa", "Европа"),
          o("korea", "Janubiy Koreya", "Южная Корея"),
          o("japan", "Yaponiya", "Япония"),
          o("other", "Boshqa (aniqlashtiramiz)", "Другая (уточним)"),
        ],
      },
      {
        id: "employer",
        label: { uz: "Chet eldagi ish beruvchingiz yoki taklifnomangiz bormi?", ru: "У вас есть работодатель или приглашение за рубежом?" },
        options: [o("yes", "Ha, bor", "Да, есть"), o("talks", "Ish beruvchi bilan gaplashyapman", "Веду переговоры"), o("no", "Hali yo‘q", "Пока нет")],
      },
      TIMING_Q("Qachon ketmoqchisiz?", "Когда планируете?"),
    ],
    exit: {
      title: { uz: "Ochig‘ini aytamiz: bu xizmat sizga mos emas.", ru: "Скажем честно: эта услуга вам не подойдёт." },
      text: {
        uz: "Biz ishga joylashtirmaymiz va vakansiya taklif qilmaymiz. Vaqtingiz va pulingizni tejash uchun buni oldindan aytyapmiz. Viza kerak bo‘lganda qaytib keling: hujjatlar bilan yordam beramiz.",
        ru: "Мы не трудоустраиваем и не предлагаем вакансии. Говорим это заранее, чтобы вы не тратили время и деньги. Когда понадобится виза, возвращайтесь: поможем с документами.",
      },
    },
    doTitle: { uz: "Nima qilamiz", ru: "Что мы делаем" },
    dos: {
      uz: [
        "Holatingizni ko‘rib chiqamiz va qaysi viza turi mos kelishini tushuntiramiz.",
        "Hujjatlar ro‘yxatini beramiz va ularni davlat talablariga moslab tayyorlashda yordam beramiz.",
        "Viza anketasini to‘ldiramiz, intervyu bo‘lsa, unga tayyorlaymiz.",
        "Ariza topshirishdan qaror chiqqunga qadar jarayonni kuzatib boramiz.",
      ],
      ru: [
        "Разбираем вашу ситуацию и объясняем, какой тип визы вам подходит.",
        "Даём перечень документов и помогаем подготовить их под требования страны.",
        "Заполняем визовую анкету, а если есть собеседование, готовим к нему.",
        "Ведём процесс от подачи до решения.",
      ],
    },
    dontTitle: { uz: "Nima qilmaymiz", ru: "Чего мы не делаем" },
    donts: {
      uz: [
        "Ish topib bermaymiz va ishga joylashtirmaymiz. Vakansiya taklif qilmaymiz.",
        "Ish ham, maosh ham va’da qilmaymiz.",
        "Viza berilishini kafolatlamaymiz: qarorni konsullik qabul qiladi.",
        "Xizmat pullik. Konsullik yig‘imlari va boshqa davlat bojlari alohida to‘lanadi.",
      ],
      ru: [
        "Не ищем работу и не трудоустраиваем. Вакансий у нас нет.",
        "Не обещаем работу или зарплату.",
        "Не гарантируем выдачу визы: решение принимает консульство.",
        "Услуга платная. Консульские сборы и другие государственные платежи оплачиваются отдельно.",
      ],
    },
    promise: {
      uz: "Menejer qo‘ng‘iroq qiladi yoki Telegramda yozadi: sizning holatingizga qaysi viza turi mos kelishini va qanday hujjatlar kerakligini aytadi. Birinchi konsultatsiya bepul.",
      ru: "Менеджер позвонит или напишет в Telegram: скажет, какой тип визы подходит в вашей ситуации и какие нужны документы. Первая консультация бесплатная.",
    },
    faq: {
      uz: [
        ["Ish topib berasizmi?", "Yo‘q. Biz faqat vizani rasmiylashtirishda yordam beramiz. Ish beruvchini o‘zingiz topasiz."],
        ["Viza chiqishiga kafolat berasizmi?", "Yo‘q. Viza berish yoki bermaslikni konsullik hal qiladi. Biz hujjatlarni talablarga mosligini sinchiklab tekshiramiz."],
        ["Narxi qancha?", "Narx davlat va viza turiga bog‘liq. Menejer holatingizni ko‘rgach, aniq aytadi. Shartlar shartnomada yoziladi."],
      ],
      ru: [
        ["Вы находите работу?", "Нет. Мы помогаем только с оформлением визы. Работодателя вы находите сами."],
        ["Гарантируете, что визу дадут?", "Нет. Выдать визу или отказать решает консульство. Мы тщательно проверяем документы на соответствие требованиям."],
        ["Сколько стоит?", "Цена зависит от страны и типа визы. Менеджер назовёт её после разбора вашей ситуации. Условия прописываются в договоре."],
      ],
    },
  },

  {
    slug: "oqish-va-grant",
    funnel: "admission",
    campaign: "oqish-va-grant",
    meta: {
      uz: { title: "Chet elda o‘qish va grant: profilingizni baholang", description: "Universitet tanlash, hujjatlar va grant arizalari bo‘yicha yordam. 3 ta savolga javob bering, menejer profilingiz bo‘yicha birinchi xulosani aytadi." },
      ru: { title: "Учёба за рубежом и грант: оцените свой профиль", description: "Помощь с выбором вуза, документами и заявками на грант. Ответьте на 3 вопроса, менеджер даст первый вывод по вашему профилю." },
    },
    eyebrow: { uz: "Chet elda o‘qish va grantlar", ru: "Учёба за рубежом и гранты" },
    h1: { uz: "Chet elda o‘qish: profilingizga qaysi yo‘l mos?", ru: "Учёба за рубежом: какой путь подходит вашему профилю?" },
    sub: {
      uz: "Universitet tanlashdan hujjat va grant arizalarigacha yordam beramiz. 3 ta savolga javob bering: menejer sizning holatingizda nimadan boshlash kerakligini aytadi.",
      ru: "Помогаем от выбора вуза до документов и заявок на грант. Ответьте на 3 вопроса: менеджер скажет, с чего начать в вашей ситуации.",
    },
    questions: [
      {
        id: "country",
        multi: true,
        label: { uz: "Qaysi davlatlar qiziqtiradi?", ru: "Какие страны рассматриваете?" },
        options: [
          o("usa", "AQSh", "США"),
          o("uk", "Buyuk Britaniya", "Великобритания"),
          o("canada", "Kanada", "Канада"),
          o("europe", "Yevropa", "Европа"),
          o("asia", "Janubiy Koreya / Yaponiya", "Южная Корея / Япония"),
          o("australia", "Avstraliya", "Австралия"),
          o("unsure", "Hali bilmayman", "Пока не знаю"),
        ],
      },
      {
        id: "level",
        label: { uz: "Qaysi bosqichda o‘qimoqchisiz?", ru: "На какую ступень хотите поступать?" },
        options: [o("bachelor", "Bakalavriat", "Бакалавриат"), o("master", "Magistratura", "Магистратура"), o("phd", "PhD / doktorantura", "PhD / докторантура")],
      },
      {
        id: "intake",
        label: { uz: "Qachon o‘qishni boshlamoqchisiz?", ru: "Когда планируете начать учёбу?" },
        options: [o("2027", "2027-yilda", "В 2027 году"), o("2028+", "2028-yilda yoki keyinroq", "В 2028 году или позже"), o("info", "Hozircha ma’lumot olmoqchiman", "Пока собираю информацию")],
      },
      {
        id: "funding",
        label: { uz: "O‘qish xarajatini qanday qoplamoqchisiz?", ru: "Как планируете финансировать учёбу?" },
        options: [
          o("full", "Faqat to‘liq grant", "Только полный грант"),
          o("partial", "Qisman grant + o‘z mablag‘im", "Частичный грант + свои средства"),
          o("self", "O‘z hisobimdan / oila hisobidan", "За свой счёт / семья"),
          o("unsure", "Maslahat kerak", "Нужна консультация"),
        ],
      },
    ],
    doTitle: { uz: "Nima qilamiz", ru: "Что мы делаем" },
    dos: {
      uz: [
        "Profilingizni ko‘rib chiqamiz: baholar, til, maqsad va byudjet.",
        "Profilingizga mos davlat, universitet va dasturlarni tanlashda yordam beramiz.",
        "Hujjatlar va arizalarni universitet talablariga moslab tayyorlaymiz.",
        "Grant va stipendiyaga ariza topshirishda, keyin talaba vizasini olishda hamrohlik qilamiz.",
      ],
      ru: [
        "Разбираем ваш профиль: оценки, язык, цель и бюджет.",
        "Помогаем выбрать страну, вуз и программы под ваш профиль.",
        "Готовим документы и заявки под требования вуза.",
        "Сопровождаем в заявках на грант и стипендию, затем со студенческой визой.",
      ],
    },
    dontTitle: { uz: "Nima qilmaymiz", ru: "Чего мы не делаем" },
    donts: {
      uz: [
        "O‘qishga qabul qilinishingizni yoki grant olishingizni kafolatlamaymiz: buni universitet va grant dasturi hal qiladi.",
        "Imtihonlarni (IELTS, SAT va boshqalar) siz o‘zingiz topshirasiz.",
        "Xizmat pullik. Universitet va konsullik yig‘imlari alohida to‘lanadi.",
      ],
      ru: [
        "Не гарантируем зачисление или грант: решение принимают вуз и грантовая программа.",
        "Экзамены (IELTS, SAT и другие) вы сдаёте сами.",
        "Услуга платная. Сборы вуза и консульства оплачиваются отдельно.",
      ],
    },
    promise: {
      uz: "Menejer qo‘ng‘iroq qiladi yoki Telegramda yozadi: profilingiz bo‘yicha birinchi xulosani va nimadan boshlash kerakligini aytadi. Birinchi konsultatsiya bepul.",
      ru: "Менеджер позвонит или напишет в Telegram: даст первый вывод по вашему профилю и скажет, с чего начать. Первая консультация бесплатная.",
    },
    faq: {
      uz: [
        ["Grant yutishimga kafolat bormi?", "Yo‘q. Grantni universitet yoki grant dasturi beradi. Biz profilingizga mos dasturlarni tanlaymiz va kuchli ariza tayyorlashga yordam beramiz."],
        ["Qaysi davlatlar bilan ishlaysiz?", "Ko‘p so‘raladigan yo‘nalishlar: AQSh, Kanada, Buyuk Britaniya, Yevropa, Avstraliya, Janubiy Koreya va Yaponiya. Boshqa davlat bo‘lsa, konsultatsiyada aytamiz."],
        ["Ota-ona to‘ldirsa bo‘ladimi?", "Ha. Anketani ota-ona ham to‘ldirishi mumkin, menejer siz bilan bog‘lanadi."],
      ],
      ru: [
        ["Есть гарантия, что я получу грант?", "Нет. Грант даёт вуз или грантовая программа. Мы подбираем программы под ваш профиль и помогаем подготовить сильную заявку."],
        ["С какими странами работаете?", "Частые направления: США, Канада, Великобритания, Европа, Австралия, Южная Корея и Япония. Если страна другая, скажем на консультации."],
        ["Может заполнить родитель?", "Да. Анкету может заполнить и родитель, менеджер свяжется с вами."],
      ],
    },
  },

  {
    slug: "talaba-vizasi",
    funnel: "visa",
    campaign: "talaba-vizasi",
    meta: {
      uz: { title: "Talaba vizasi: hujjatlar va intervyuga tayyorgarlik", description: "Talaba vizasi uchun hujjatlar, anketa va intervyuga tayyorgarlik. 3 ta savolga javob bering, menejer holatingizni ko‘rib chiqadi." },
      ru: { title: "Студенческая виза: документы и подготовка к собеседованию", description: "Документы, анкета и подготовка к собеседованию для студенческой визы. Ответьте на 3 вопроса, менеджер разберёт вашу ситуацию." },
    },
    eyebrow: { uz: "Talaba vizasi", ru: "Студенческая виза" },
    h1: { uz: "Talaba vizasi: hujjatlaringiz tayyormi?", ru: "Студенческая виза: готовы ли ваши документы?" },
    sub: {
      uz: "Hujjatlar, viza anketasi va intervyuga tayyorgarlik bo‘yicha yordam beramiz. 3 ta savolga javob bering: menejer sizning holatingizda nimaga e’tibor berish kerakligini aytadi.",
      ru: "Помогаем с документами, визовой анкетой и подготовкой к собеседованию. Ответьте на 3 вопроса: менеджер скажет, на что обратить внимание в вашей ситуации.",
    },
    questions: [
      {
        id: "country",
        label: { uz: "Qaysi davlatda o‘qiysiz?", ru: "В какой стране будете учиться?" },
        options: [
          o("usa", "AQSh", "США"),
          o("uk", "Buyuk Britaniya", "Великобритания"),
          o("canada", "Kanada", "Канада"),
          o("europe", "Yevropa", "Европа"),
          o("korea", "Janubiy Koreya", "Южная Корея"),
          o("japan", "Yaponiya", "Япония"),
          o("australia", "Avstraliya", "Австралия"),
          o("other", "Boshqa davlat", "Другая страна"),
        ],
      },
      {
        id: "offer",
        label: { uz: "Universitetdan qabul xati bormi?", ru: "Есть письмо о зачислении от вуза?" },
        options: [
          o("yes", "Ha, bor", "Да, есть"),
          o("conditional", "Shartli qabul (conditional)", "Условное зачисление (conditional)"),
          o("waiting", "Topshirganman, javob kutyapman", "Подал(а), жду ответа"),
          o("no", "Hali topshirmaganman", "Ещё не подавал(а)"),
        ],
      },
      REFUSAL_Q,
      {
        id: "timing",
        label: { uz: "O‘qish qachon boshlanadi?", ru: "Когда начинается учёба?" },
        options: [o("3m", "3 oy ichida", "В течение 3 месяцев"), o("6m", "3–6 oydan keyin", "Через 3–6 месяцев"), o("later", "6 oydan keyin", "Больше чем через 6 месяцев")],
      },
    ],
    doTitle: { uz: "Nima qilamiz", ru: "Что мы делаем" },
    dos: {
      uz: [
        "Hujjatlaringizni tekshiramiz va konsullik talablariga moslab tayyorlashda yordam beramiz.",
        "Viza anketasini to‘ldiramiz.",
        "Intervyu bo‘lsa, unga tayyorlaymiz.",
        "Avval rad javobi olgan bo‘lsangiz, sababini tahlil qilamiz.",
      ],
      ru: [
        "Проверяем ваши документы и помогаем подготовить их под требования консульства.",
        "Заполняем визовую анкету.",
        "Если есть собеседование, готовим к нему.",
        "Если раньше был отказ, разбираем его причину.",
      ],
    },
    dontTitle: { uz: "Nima qilmaymiz", ru: "Чего мы не делаем" },
    donts: {
      uz: [
        "Viza berilishini kafolatlamaymiz: qarorni konsullik qabul qiladi.",
        "Qabul xatini biz bermaymiz: uni universitet beradi. Hali topshirmagan bo‘lsangiz, o‘qishga kirish bo‘yicha alohida yordam beramiz.",
        "Talaba vizasi orqali ish topib bermaymiz.",
        "Xizmat pullik. Konsullik yig‘imlari alohida to‘lanadi.",
      ],
      ru: [
        "Не гарантируем выдачу визы: решение принимает консульство.",
        "Письмо о зачислении выдаём не мы, а вуз. Если ещё не подавали, отдельно поможем с поступлением.",
        "Не подбираем работу через студенческую визу.",
        "Услуга платная. Консульские сборы оплачиваются отдельно.",
      ],
    },
    promise: {
      uz: "Menejer qo‘ng‘iroq qiladi yoki Telegramda yozadi: sizning holatingizda qaysi hujjatlar kerakligini va nimaga e’tibor berish kerakligini aytadi. Birinchi konsultatsiya bepul.",
      ru: "Менеджер позвонит или напишет в Telegram: скажет, какие документы нужны в вашей ситуации и на что обратить внимание. Первая консультация бесплатная.",
    },
    faq: {
      uz: [
        ["Vizani o‘zim olsam bo‘lmaydimi?", "Bo‘ladi. Hujjatlarni o‘zingiz ham topshirishingiz mumkin. Biz xatolarni oldindan topish va intervyuga tayyorlanishda yordam beramiz."],
        ["Avval rad javobi olganman. Yana topshirsam bo‘ladimi?", "Bo‘ladi. Avvalo rad sababini aniqlash kerak. Konsultatsiyada holatingizni ko‘rib chiqamiz."],
        ["Viza chiqishiga kafolat berasizmi?", "Yo‘q. Qarorni konsullik qabul qiladi."],
      ],
      ru: [
        ["Можно получить визу самому?", "Можно. Документы вы можете подать и сами. Мы помогаем заранее найти ошибки и подготовиться к собеседованию."],
        ["У меня уже был отказ. Можно подаваться снова?", "Можно. Сначала нужно разобрать причину отказа. На консультации посмотрим вашу ситуацию."],
        ["Гарантируете, что визу дадут?", "Нет. Решение принимает консульство."],
      ],
    },
  },

  {
    slug: "turistik-viza",
    funnel: "tourist",
    campaign: "turistik-viza",
    meta: {
      uz: { title: "Turistik viza: anketa va hujjatlar", description: "AQSh, Shengen, Buyuk Britaniya va boshqa davlatlarga turistik viza uchun anketa va hujjatlar. 3 ta savolga javob bering." },
      ru: { title: "Туристическая виза: анкета и документы", description: "Анкета и документы на туристическую визу в США, Шенген, Великобританию и другие страны. Ответьте на 3 вопроса." },
    },
    eyebrow: { uz: "Turistik viza", ru: "Туристическая виза" },
    h1: { uz: "Turistik viza: anketa va hujjatlarni birga tayyorlaymiz.", ru: "Туристическая виза: готовим анкету и документы вместе." },
    sub: {
      uz: "Anketa, hujjatlar va intervyuga tayyorgarlik bo‘yicha yordam beramiz. 3 ta savolga javob bering: menejer sizning safaringiz uchun nima kerakligini aytadi.",
      ru: "Помогаем с анкетой, документами и подготовкой к собеседованию. Ответьте на 3 вопроса: менеджер скажет, что нужно для вашей поездки.",
    },
    questions: [
      {
        id: "country",
        label: { uz: "Qayerga bormoqchisiz?", ru: "Куда планируете поездку?" },
        options: [
          o("usa", "AQSh", "США"),
          o("schengen", "Shengen (Yevropa)", "Шенген (Европа)"),
          o("uk", "Buyuk Britaniya", "Великобритания"),
          o("canada", "Kanada", "Канада"),
          o("australia", "Avstraliya", "Австралия"),
          o("other", "Boshqa davlat", "Другая страна"),
        ],
      },
      REFUSAL_Q,
      {
        id: "timing",
        label: { uz: "Qachon jo‘namoqchisiz?", ru: "Когда планируете ехать?" },
        options: [o("1m", "1 oy ichida", "В течение месяца"), o("3m", "1–3 oydan keyin", "Через 1–3 месяца"), o("later", "3 oydan keyin", "Больше чем через 3 месяца")],
      },
      {
        id: "applicants",
        label: { uz: "Kim bilan borasiz?", ru: "Кто едет?" },
        options: [o("solo", "Yolg‘iz o‘zim", "Только я"), o("family", "Oilam bilan", "С семьёй"), o("group", "Do‘stlar yoki hamkasblar bilan", "С друзьями / коллегами")],
      },
    ],
    doTitle: { uz: "Nima qilamiz", ru: "Что мы делаем" },
    dos: {
      uz: [
        "Viza anketasini to‘ldiramiz.",
        "Hujjatlar ro‘yxatini beramiz va ularni tayyorlashda yordam beramiz.",
        "Intervyu bo‘lsa, unga tayyorlaymiz.",
        "Avval rad javobi olgan bo‘lsangiz, sababini tahlil qilamiz.",
      ],
      ru: [
        "Заполняем визовую анкету.",
        "Даём перечень документов и помогаем их подготовить.",
        "Если есть собеседование, готовим к нему.",
        "Если раньше был отказ, разбираем его причину.",
      ],
    },
    dontTitle: { uz: "Nima qilmaymiz", ru: "Чего мы не делаем" },
    donts: {
      uz: [
        "Viza berilishini kafolatlamaymiz: qarorni konsullik qabul qiladi.",
        "Turistik viza ishlash huquqini bermaydi. Ish uchun bu yo‘lni taklif qilmaymiz.",
        "Ish topib bermaymiz.",
        "Xizmat pullik. Konsullik yig‘imlari alohida to‘lanadi.",
      ],
      ru: [
        "Не гарантируем выдачу визы: решение принимает консульство.",
        "Туристическая виза не даёт права работать. Для работы этот путь не предлагаем.",
        "Не подбираем работу.",
        "Услуга платная. Консульские сборы оплачиваются отдельно.",
      ],
    },
    promise: {
      uz: "Menejer qo‘ng‘iroq qiladi yoki Telegramda yozadi: sizning safaringiz uchun qanday hujjatlar kerakligini aytadi. Birinchi konsultatsiya bepul.",
      ru: "Менеджер позвонит или напишет в Telegram: скажет, какие документы нужны для вашей поездки. Первая консультация бесплатная.",
    },
    faq: {
      uz: [
        ["Turistik viza bilan ishlash mumkinmi?", "Yo‘q. Turistik viza ishlash huquqini bermaydi, qoidabuzarlik esa keyingi vizalarga salbiy ta’sir qiladi."],
        ["Avval rad javobi olganman. Nima qilish kerak?", "Avvalo rad sababini aniqlash kerak. Konsultatsiyada holatingizni ko‘rib chiqamiz."],
        ["Ofisga kelish shartmi?", "Konsultatsiya va anketani to‘ldirish onlayn ham bo‘ladi. Tafsilotlarini menejer aytadi."],
      ],
      ru: [
        ["Можно работать по туристической визе?", "Нет. Туристическая виза не даёт права работать, а нарушение повлияет на будущие визы."],
        ["У меня уже был отказ. Что делать?", "Сначала нужно разобрать причину отказа. На консультации посмотрим вашу ситуацию."],
        ["Обязательно приходить в офис?", "Консультация и заполнение анкеты возможны и онлайн. Подробности расскажет менеджер."],
      ],
    },
  },
];

export const landingBySlug = (slug: string) => LANDINGS.find((l) => l.slug === slug);

export const POLICY_REV = "30.10.2026";

export const DATA_NOTE: Record<Lang, { title: string; items: [string, string][]; consent: [string, string, string]; consentErr: string }> = {
  uz: {
    title: "Ma’lumotlaringiz bizga nima uchun kerak",
    items: [
      ["Qanday ma’lumotlarni so‘raymiz", "Ismingiz, telefon raqamingiz va shu anketadagi javoblaringiz. Pasport va hujjat nusxalarini sayt orqali so‘ramaymiz."],
      ["Nima uchun", "Siz bilan bog‘lanish, so‘rovingiz bo‘yicha maslahat berish va taklif tayyorlash uchun. Boshqa maqsadda ishlatmaymiz va sotmaymiz."],
      ["Kim ko‘radi", "«PORTFOLIO CONSULTING» MChJ menejerlari va uning topshirig‘i bo‘yicha CRM pudratchisi (Jar Agency). So‘rov haqidagi xabarnoma Telegram orqali keladi."],
      ["Qayerda va qancha muddat saqlanadi", "CRM tizimida, O‘zbekistondan tashqaridagi serverda. Maqsadga erishilgunga qadar yoki roziligingizni qaytarib olguningizcha, lekin 3 yildan ko‘p emas."],
      ["Qanday o‘chirtirish mumkin", "+998 97 085 33 30 raqamiga qo‘ng‘iroq qiling yoki Telegramda @portfolio_consulting ga yozing: ma’lumotlaringizni ko‘rsatamiz, tuzatamiz yoki o‘chiramiz. Roziligingizni ham shu yerda istalgan vaqtda qaytarib olasiz."],
    ],
    consent: [
      "Ismim, telefonim va javoblarimni «PORTFOLIO CONSULTING» MChJ va uning topshirig‘i bo‘yicha Jar Agency men bilan bog‘lanish va maslahat berish uchun qayta ishlashiga, shu jumladan O‘zbekistondan tashqaridagi serverda saqlashiga roziman. 18 yoshdan oshganman yoki voyaga yetmaganning qonuniy vakiliman. ",
      "Maxfiylik siyosati",
      " bilan tanishdim.",
    ],
    consentErr: "Davom etish uchun rozilik belgisini qo‘ying",
  },
  ru: {
    title: "Зачем нам ваши данные",
    items: [
      ["Что берём", "Имя, номер телефона и ваши ответы в этой анкете. Паспорт и копии документов через сайт не запрашиваем."],
      ["Зачем", "Чтобы связаться с вами, проконсультировать по вашему запросу и подготовить предложение. Для других целей не используем и не продаём."],
      ["Кто видит", "Менеджеры ООО «PORTFOLIO CONSULTING» и подрядчик по CRM, который работает по его поручению (Jar Agency). Уведомление о заявке приходит через Telegram."],
      ["Где и сколько хранится", "В CRM, на сервере за пределами Узбекистана. До достижения цели или до отзыва согласия, но не дольше 3 лет."],
      ["Как удалить", "Позвоните по номеру +998 97 085 33 30 или напишите в Telegram @portfolio_consulting: покажем, исправим или удалим ваши данные. Там же в любой момент можно отозвать согласие."],
    ],
    consent: [
      "Я согласен(на), чтобы ООО «PORTFOLIO CONSULTING» и по его поручению Jar Agency обрабатывали моё имя, телефон и ответы, чтобы связаться со мной и проконсультировать, в том числе хранили их на сервере за пределами Узбекистана. Мне есть 18 лет, или я законный представитель несовершеннолетнего. С ",
      "Политикой конфиденциальности",
      " ознакомлен(а).",
    ],
    consentErr: "Чтобы продолжить, поставьте отметку согласия",
  },
};
