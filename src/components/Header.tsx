"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { href, type Lang } from "@/lib/i18n";

const NAV = {
  uz: [
    ["/chet-elda-oqish", "Chet elda o‘qish"],
    ["/talaba-vizasi", "Talaba vizasi"],
    ["/turistik-viza", "Turistik viza"],
    ["/rezidentlik", "Rezidentlik"],
    ["/biz-haqimizda", "Biz haqimizda"],
    ["/maqolalar", "Maqolalar"],
  ],
  ru: [
    ["/chet-elda-oqish", "Учёба за рубежом"],
    ["/talaba-vizasi", "Студенческая виза"],
    ["/turistik-viza", "Туристическая виза"],
    ["/rezidentlik", "Резидентство"],
    ["/biz-haqimizda", "О нас"],
    ["/maqolalar", "Статьи"],
  ],
} as const;

export default function Header({ lang }: { lang: Lang }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  const bare = path.replace(/^\/ru(?=\/|$)/, "") || "/";
  const visa = bare.startsWith("/talaba-vizasi") || bare.startsWith("/turistik-viza") || bare === "/rezidentlik";
  const overlay = (["/", "/chet-elda-oqish", "/grantlar", "/biz-haqimizda"].includes(bare) || visa || bare.startsWith("/lp")) && (!scrolled || bare.startsWith("/lp")) && !open;
  const other: Lang = lang === "uz" ? "ru" : "uz";
  const otherHref = bare === "/maxfiylik-siyosati" || bare === "/privacy" ? (other === "uz" ? "/maxfiylik-siyosati" : "/ru/privacy") : href(other, bare);
  const cta = visa ? (lang === "uz" ? "Viza holatini baholash" : "Оценить визовую ситуацию") : lang === "uz" ? "Profilni baholash" : "Оценить профиль";
  const lp = bare === "/lp" || bare.startsWith("/lp/");
  const formHref = lp || visa || ["/", "/chet-elda-oqish"].includes(bare) ? "#anketa" : href(lang, "/#anketa");

  return (
    <header
      className={`${lp ? "relative" : "sticky top-0"} z-40 transition-colors duration-300 ${
        overlay ? "bg-transparent text-white" : "bg-paper/90 text-ink shadow-[0_1px_0_var(--line)] backdrop-blur"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href={href(lang)} className="shrink-0" aria-label="Portfolio Consulting">
          <Logo reversed={overlay} />
        </Link>
        <nav className={`hidden items-center gap-6 text-[14px] font-medium ${lp ? "" : "xl:flex"} ${overlay ? "text-white/80" : "text-ink-2"}`}>
          {NAV[lang].map(([p, label]) => (
            <Link key={p} href={href(lang, p)} className={overlay ? "hover:text-white" : "hover:text-ink"}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href={otherHref}
            hrefLang={other}
            onClick={(e) => {
              if (lp && location.search) {
                e.preventDefault();
                location.href = otherHref + location.search;
              }
            }}
            className={`grid h-9 place-items-center rounded-md px-2.5 font-mono text-[12px] font-semibold uppercase ${overlay ? "text-white/80 hover:bg-white/10" : "text-ink-2 hover:bg-paper-2"}`}
          >
            {other}
          </Link>
          <a
            href={formHref}
            className={`hidden h-10 items-center rounded-full px-5 text-[14px] font-semibold transition-colors sm:flex ${overlay ? "bg-white text-ink hover:bg-emerald hover:text-white" : "bg-ink text-white hover:bg-emerald-deep"}`}
          >
            {cta}
          </a>
          <button
            onClick={() => setOpen(!open)}
            className={`${lp ? "hidden" : "grid"} size-10 place-items-center rounded-md xl:hidden ${overlay ? "hover:bg-white/10" : "hover:bg-paper-2"}`}
            aria-label="Menu"
            aria-expanded={open}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line bg-paper text-ink xl:hidden">
          <div className="wrap grid py-3">
            {NAV[lang].map(([p, label]) => (
              <Link key={p} href={href(lang, p)} className="py-3 text-[17px] font-medium" onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
            <a
              href={formHref}
              onClick={() => setOpen(false)}
              className="mt-2 grid h-12 place-items-center rounded-md bg-emerald-deep font-semibold text-white"
            >
              {cta}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
