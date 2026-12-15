"use client";

import { useState } from "react";
import { SITE, href, type Lang } from "@/lib/i18n";
import { track } from "@/lib/track";

const OPTS: { slug: string | null; uz: [string, string]; ru: [string, string] }[] = [
  { slug: "oqish-va-grant", uz: ["Chet elda o‘qish yoki grant", "Universitet tanlash, hujjatlar, grant arizasi"], ru: ["Учёба за рубежом или грант", "Выбор вуза, документы, заявка на грант"] },
  { slug: "talaba-vizasi", uz: ["Talaba vizasi", "O‘qishga qabul qilinganlar uchun"], ru: ["Студенческая виза", "Для тех, кто уже поступает или поступил"] },
  { slug: "turistik-viza", uz: ["Turistik viza", "Sayohat, mehmonga borish"], ru: ["Туристическая виза", "Поездка, в гости"] },
  { slug: "ishlash-huquqi-vizasi", uz: ["Ishlash huquqini beruvchi viza", "Viza kerak, ish joyini o‘zim topaman"], ru: ["Виза с правом работы", "Нужна виза, работу нахожу сам(а)"] },
  { slug: null, uz: ["Chet elda ish qidiryapman", "Vakansiya yoki ish joyi kerak"], ru: ["Ищу работу за рубежом", "Нужна вакансия или место работы"] },
];

const T = {
  uz: {
    q: "Sizga nima kerak?",
    exitTitle: "Ochig‘ini aytamiz: bu bilan yordam bera olmaymiz.",
    exitText: "Biz ishga joylashtirmaymiz va vakansiya taklif qilmaymiz. Vaqtingiz va pulingizni tejash uchun buni oldindan aytyapmiz. Viza kerak bo‘lganda qaytib keling: hujjatlar bilan yordam beramiz.",
    tg: "Savolingiz bo‘lsa, Telegramda yozing",
    back: "Boshqa yo‘nalishni tanlash",
  },
  ru: {
    q: "Что вам нужно?",
    exitTitle: "Скажем честно: с этим мы не поможем.",
    exitText: "Мы не трудоустраиваем и не предлагаем вакансии. Говорим это заранее, чтобы вы не тратили время и деньги. Когда понадобится виза, возвращайтесь: поможем с документами.",
    tg: "Если есть вопрос, напишите в Telegram",
    back: "Выбрать другое направление",
  },
};

export default function EntryChooser({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [exit, setExit] = useState(false);

  function choose(slug: string | null) {
    track("lp_entry_choice", { choice: slug ?? "job" });
    track(`lp_choice_${slug ?? "job"}`);
    if (!slug) return setExit(true);
    const to = href(lang, `/lp/${slug}`) + location.search;
    setTimeout(() => (location.href = to), 150);
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-cream text-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
      <div className="px-5 pb-6 pt-5 md:px-6">
        {exit ? (
          <div data-step="exit">
            <h2 className="text-[22px] font-bold leading-snug tracking-[-0.015em]">{t.exitTitle}</h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-ink-2">{t.exitText}</p>
            <a href={SITE.telegram} target="_blank" rel="noopener" className="mt-5 flex min-h-12 w-full items-center justify-center rounded-lg border border-ink/20 bg-white px-4 py-2 text-center text-[15px] font-semibold text-ink hover:border-ink/50">
              {t.tg}
            </a>
            <button type="button" onClick={() => setExit(false)} className="mt-2 h-12 w-full text-[14.5px] font-semibold text-ink-2 hover:text-ink">
              ← {t.back}
            </button>
          </div>
        ) : (
          <fieldset data-step="entry">
            <legend className="text-[20px] font-bold leading-snug tracking-[-0.015em] md:text-[22px]">{t.q}</legend>
            <div className="mt-4 grid gap-2">
              {OPTS.map((op) => (
                <button
                  key={op.slug ?? "job"}
                  type="button"
                  onClick={() => choose(op.slug)}
                  className="flex min-h-14 items-center justify-between gap-3 rounded-lg border border-ink/15 bg-white/70 px-4 py-2.5 text-left transition-colors hover:border-ink/40 hover:bg-white"
                >
                  <span>
                    <span className="block text-[15.5px] font-semibold leading-snug">{op[lang][0]}</span>
                    <span className="mt-0.5 block text-[13px] leading-snug text-ink-2">{op[lang][1]}</span>
                  </span>
                  <span className="shrink-0 text-ink-3" aria-hidden>
                    →
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
        )}
      </div>
    </div>
  );
}
