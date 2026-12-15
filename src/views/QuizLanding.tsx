import Link from "next/link";
import QuizForm from "@/components/QuizForm";
import { Faq } from "@/components/ui";
import { DATA_NOTE, type Landing } from "@/content/landings";
import { SITE, type Lang } from "@/lib/i18n";
import { PRIVACY_PATH } from "@/views/Privacy";

const T = {
  uz: { faq: "Ko‘p beriladigan savollar", read: "O‘qish vaqti: 1 daqiqa", policy: "Maxfiylik siyosatining to‘liq matni", operator: "Shaxsiy ma’lumotlar operatori", up: "Anketaga qaytish" },
  ru: { faq: "Частые вопросы", read: "Время чтения: 1 минута", policy: "Полный текст политики конфиденциальности", operator: "Оператор персональных данных", up: "Вернуться к анкете" },
};

export function DataSection({ lang }: { lang: Lang }) {
  const note = DATA_NOTE[lang];
  const t = T[lang];
  return (
      <section id="malumotlar" className="scroll-mt-16 bg-cream py-12 md:py-20">
        <div className="wrap">
          <div className="max-w-[720px]">
            <p className="text-[14px] font-semibold text-emerald-deep">{t.read}</p>
            <h2 className="mt-2 text-[28px] font-extrabold leading-[1.05] tracking-[-0.03em] md:text-[40px]">{note.title}</h2>
            <dl className="mt-6 grid gap-4">
              {note.items.map(([k, v]) => (
                <div key={k} className="border-t border-ink/12 pt-4">
                  <dt className="text-[15px] font-bold">{k}</dt>
                  <dd className="mt-1 text-[15.5px] leading-[1.55] text-ink-2">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[14px] leading-relaxed text-ink-2">
              {t.operator}: {lang === "uz" ? "«PORTFOLIO CONSULTING» MChJ, STIR 313124921" : "ООО «PORTFOLIO CONSULTING», СТИР 313124921"}. {SITE.address[lang]}.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold text-emerald-deep">
              <Link href={PRIVACY_PATH[lang]} className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-ink">
                {t.policy}
              </Link>
              <a href="#anketa" className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-ink">
                ↑ {t.up}
              </a>
            </div>
          </div>
        </div>
      </section>
  );
}

export default function QuizLanding({ lang, landing }: { lang: Lang; landing: Landing }) {
  const t = T[lang];
  return (
    <>
      <style>{`a.fab{display:none}`}</style>
      <section className="relative -mt-16 bg-night pt-16 text-white">
        <div className="wrap grid gap-5 pb-10 pt-6 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-20">
          <div className="flex flex-col justify-center">
            <p className="text-[14px] font-semibold text-emerald">{landing.eyebrow[lang]}</p>
            <h1 className="mt-2 text-balance text-[28px] font-extrabold leading-[1.04] tracking-[-0.035em] sm:text-[44px] xl:text-[54px]">{landing.h1[lang]}</h1>
            <p className="mt-3 max-w-[520px] text-[15px] leading-[1.5] text-white/75 max-[359px]:hidden md:mt-4 md:text-[18px]">{landing.sub[lang]}</p>
          </div>
          <div id="anketa" className="scroll-mt-20">
            <QuizForm lang={lang} landing={landing} />
          </div>
        </div>
      </section>

      <section className="bg-paper py-12 md:py-20">
        <div className="wrap grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-ink/10 bg-paper p-6 md:p-7">
            <h2 className="text-[24px] font-extrabold tracking-[-0.02em]">{landing.doTitle[lang]}</h2>
            <ul className="mt-4 grid gap-3">
              {landing.dos[lang].map((x) => (
                <li key={x} className="flex gap-3 text-[15.5px] leading-snug text-ink">
                  <span className="mt-[8px] size-1.5 shrink-0 rounded-full bg-emerald" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-night p-6 text-white md:p-7">
            <h2 className="text-[24px] font-extrabold tracking-[-0.02em]">{landing.dontTitle[lang]}</h2>
            <ul className="mt-4 grid gap-3">
              {landing.donts[lang].map((x) => (
                <li key={x} className="flex gap-3 text-[15.5px] leading-snug text-white/85">
                  <span className="mt-[1px] shrink-0 font-bold text-white" aria-hidden>
                    ×
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <DataSection lang={lang} />

      <section className="bg-paper py-12 md:py-20">
        <div className="wrap max-w-[860px]">
          <h2 className="text-[28px] font-extrabold leading-[1.05] tracking-[-0.03em] md:text-[40px]">{t.faq}</h2>
          <div className="mt-6">
            <Faq items={landing.faq[lang]} />
          </div>
        </div>
      </section>
    </>
  );
}
