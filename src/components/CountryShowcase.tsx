"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { COUNTRY_CARDS } from "@/content/countryCards";
import { VISA_COUNTRIES } from "@/content/visas";
import { href, type Lang } from "@/lib/i18n";

type Mode = "visa" | "study";

const T = {
  uz: {
    visa: "Talaba vizasi",
    study: "O‘qish va grantlar",
    h: { visa: "Qayerga o‘qishga ketyapsiz?", study: "Qayerda grant bilan o‘qish mumkin?" },
    lead: {
      visa: "Asosiy hujjat, pul talabi va sentabrgacha ulgurish uchun vizani qaysi kundan boshlash kerakligi (mo‘ljal).",
      study: "Davlat universitetlariga qanday topshiriladi, qaysi imtihon kerak va qaysi grantga qarash kerak.",
    },
    meta: { visa: ["Viza", "Hujjat", "Pul"], study: ["Ariza", "Imtihon", "Grant"] },
    by: { visa: "Vizani boshlash", study: "Tayyorgarlikni boshlash" },
  },
  ru: {
    visa: "Студенческая виза",
    study: "Учёба и гранты",
    h: { visa: "Куда едете учиться?", study: "Где учиться с грантом?" },
    lead: {
      visa: "Главный документ, требование по деньгам и день, с которого начинать визу, чтобы успеть к сентябрю (ориентир).",
      study: "Как подаются в вузы страны, какой нужен экзамен и на какой грант смотреть.",
    },
    meta: { visa: ["Виза", "Документ", "Деньги"], study: ["Подача", "Экзамен", "Грант"] },
    by: { visa: "Начать визу до", study: "Начать подготовку до" },
  },
};

function nextIntake(now: Date) {
  const y = now.getMonth() >= 6 ? now.getFullYear() + 1 : now.getFullYear();
  return new Date(y, 8, 1);
}

function Card({ c, lang, mode, date, i }: { c: (typeof COUNTRY_CARDS)[number]; lang: Lang; mode: Mode; date: string | null; i: number }) {
  const v = VISA_COUNTRIES.find((x) => x.slug === c.slug)!;
  const t = T[lang];
  const ref = useRef<HTMLAnchorElement>(null);
  const meta = mode === "visa" ? [c.visa, c.doc, c.money[lang]] : [c.apply[lang], c.exam, c.grant];
  const to = mode === "visa" ? `/talaba-vizasi/${c.slug}` : `/maqolalar/${c.article}`;
  const name = v[lang].name;
  return (
    <li className="cc-wrap min-w-0" style={{ ["--i" as string]: i }}>
      <Link
        ref={ref}
        href={href(lang, to)}
        className="cc group relative block aspect-[3/4.3] overflow-hidden rounded-[22px] bg-night text-white"
        onPointerMove={(e) => {
          const el = ref.current;
          if (!el || e.pointerType !== "mouse") return;
          const r = el.getBoundingClientRect();
          el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
          el.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 9}deg`);
        }}
        onPointerLeave={() => {
          ref.current?.style.setProperty("--rx", "0deg");
          ref.current?.style.setProperty("--ry", "0deg");
        }}
      >
        <Image
          src={`/img/countries/${c.slug}.jpg`}
          alt={name}
          fill
          sizes="(min-width:1024px) 20vw, (min-width:640px) 33vw, 50vw"
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.08]"
        />
        <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(5,12,9,0.86)_86%)]" />
        <span className="absolute inset-x-0 bottom-0 z-[1] px-3 pb-3.5 text-center md:px-4">
          <span className="block text-[13px] font-bold text-white/80">{v.code}</span>
          <span className={`cc-name mt-1 block font-cap uppercase leading-none tracking-[0.06em] ${name.length > 10 ? "cc-long" : ""}`}>{name}</span>
          <span className="mt-3 flex justify-between gap-2 border-t border-white/25 pt-2 text-left">
            {meta.map((m, k) => (
              <span key={k} className={`min-w-0 text-[10px] leading-tight md:text-[11px] ${k === 2 ? "text-right" : ""}`}>
                <span className="block text-[10.5px] font-bold text-white/55">{t.meta[mode][k]}</span>
                <span className="block">{m}</span>
              </span>
            ))}
          </span>
        </span>
      </Link>
      <p className="mt-2.5 text-[12.5px] text-ink-3">
        {t.by[mode]}
        <b className="block min-h-[1.4em] text-[15px] font-bold text-ink">{date ?? ""}</b>
      </p>
    </li>
  );
}

export default function CountryShowcase({ lang, modes = ["visa", "study"] }: { lang: Lang; modes?: Mode[] }) {
  const [mode, setMode] = useState<Mode>(modes[0]);
  const [dates, setDates] = useState<Record<string, string> | null>(null);
  const t = T[lang];

  useEffect(() => {
    const now = new Date();
    const intake = nextIntake(now);
    const UZ = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
    const fmt = (d: Date) =>
      lang === "ru" ? d.toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" }) : `${d.getDate()}-${UZ[d.getMonth()]}, ${d.getFullYear()}`;
    const out: Record<string, string> = {};
    for (const c of COUNTRY_CARDS) {
      const visa = new Date(intake.getTime() - c.weeks * 7 * 864e5);
      const study = new Date(intake.getFullYear() - 1, 8, 1);
      out[`visa-${c.slug}`] = fmt(visa < now ? now : visa);
      out[`study-${c.slug}`] = fmt(study < now ? now : study);
    }
    setDates(out);
  }, [lang]);

  return (
    <div>
      {modes.length > 1 && (
        <div className="flex justify-center">
          <div role="tablist" className="inline-flex gap-1 rounded-full border border-line bg-white p-1.5 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.3)]">
            {modes.map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => setMode(m)}
                className={`h-11 rounded-full px-5 text-[14.5px] font-bold transition-colors ${mode === m ? "bg-ink text-white" : "text-ink-2 hover:text-ink"}`}
              >
                {t[m]}
              </button>
            ))}
          </div>
        </div>
      )}
      <h2 className="mt-7 text-balance text-center font-cap text-[36px] leading-[1.05] md:text-[56px]">{t.h[mode]}</h2>
      <p className="mx-auto mt-3 max-w-[58ch] text-center text-[16px] leading-relaxed text-ink-2">{t.lead[mode]}</p>
      <ul key={mode} className="cc-grid mt-10 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 md:gap-x-4 lg:grid-cols-5">
        {COUNTRY_CARDS.map((c, i) => (
          <Card key={c.slug} c={c} lang={lang} mode={mode} i={i} date={dates?.[`${mode}-${c.slug}`] ?? null} />
        ))}
      </ul>
    </div>
  );
}
