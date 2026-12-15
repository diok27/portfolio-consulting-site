import QuizForm from "@/components/QuizForm";
import { type Lang } from "@/lib/i18n";
import { DataSection } from "./QuizLanding";

const C = {
  uz: {
    h1: "Viza yoki chet elda o‘qish: qaysi biri sizniki?",
    sub: "3 ta qisqa savolga javob bering: xizmatimiz sizga mos keladimi, bilib olasiz.",
  },
  ru: {
    h1: "Виза или учёба за рубежом: что нужно вам?",
    sub: "Ответьте на 3 коротких вопроса: станет ясно, подходит ли вам наша услуга.",
  },
};

export default function QuizEntry({ lang }: { lang: Lang }) {
  const c = C[lang];
  return (
    <>
      <style>{`a.fab{display:none}`}</style>
      <section className="relative -mt-16 bg-night pt-16 text-white">
        <div className="wrap grid gap-5 pb-12 pt-6 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div className="flex flex-col justify-center">
            <p className="text-[14px] font-semibold text-emerald">Portfolio Consulting</p>
            <h1 className="mt-2 text-balance text-[28px] font-extrabold leading-[1.04] tracking-[-0.035em] sm:text-[44px] xl:text-[54px]">{c.h1}</h1>
            <p className="mt-3 max-w-[520px] text-[15px] leading-[1.5] text-white/75 max-[359px]:hidden md:text-[18px]">{c.sub}</p>
          </div>
          <div id="anketa" className="scroll-mt-20">
            <QuizForm lang={lang} />
          </div>
        </div>
      </section>
      <DataSection lang={lang} />
    </>
  );
}
