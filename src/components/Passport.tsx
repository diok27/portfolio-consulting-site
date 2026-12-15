"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";

const OFFERS = [
  { t: "Stanford", s: "admitted", c: "#7a1f2b", r: -12, round: true, x: "10%", y: "16%" },
  { t: "LSE", s: "offer · 2027", c: "#1f3f7a", r: 8, round: false, x: "40%", y: "44%" },
  { t: "UCL", s: "unconditional", c: "#0c6b44", r: 14, round: true, x: "12%", y: "64%" },
];
const VISAS = [
  { t: "F-1", s: "USA · student", c: "#1f3f7a", r: -6, round: false, x: "10%", y: "14%" },
  { t: "Student visa", s: "UK · CAS", c: "#7a1f2b", r: 10, round: false, x: "28%", y: "44%" },
  { t: "D", s: "Deutschland", c: "#0c6b44", r: -16, round: true, x: "12%", y: "66%" },
];

const L = {
  uz: { offers: "OFFERLAR", visas: "VIZALAR" },
  ru: { offers: "ОФФЕРЫ", visas: "ВИЗЫ" },
};

function Stamp({ s, i }: { s: (typeof OFFERS)[number]; i: number }) {
  return (
    <span
      className={`pp-stamp absolute grid place-items-center border-[3px] text-center font-mono font-bold uppercase leading-tight tracking-[0.1em] ${
        s.round ? "size-[84px] rounded-full text-[12px] md:size-[100px] md:text-[14px]" : "rounded-[10px] px-2.5 py-1.5 text-[12px] md:text-[14px]"
      }`}
      style={{ color: s.c, borderColor: s.c, left: s.x, top: s.y, ["--r" as string]: `${s.r}deg`, ["--i" as string]: i }}
    >
      <span>
        {s.t}
        <small className="block text-[9px] tracking-[0.08em] md:text-[10px]">{s.s}</small>
      </span>
    </span>
  );
}

export default function Passport({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOpen(false);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOpen(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const l = L[lang];
  return (
    <div ref={ref} className={`pp relative mx-auto aspect-[1.55] w-full max-w-[640px] [perspective:1800px] ${open ? "pp-open" : ""}`} aria-hidden>
      <div className="pp-page absolute inset-y-0 right-0 w-1/2 rounded-r-md">
        <p className="m-0 text-[12.5px] font-bold text-ink/45">{l.visas}</p>
        {VISAS.map((s, k) => (
          <Stamp key={s.t} s={s} i={k + 3} />
        ))}
      </div>
      <div className="pp-cover absolute inset-y-0 right-0 w-1/2 [transform-style:preserve-3d]">
        <div className="pp-face absolute inset-0 grid place-items-center rounded-r-md border border-[#1d5a40] bg-[#123b2a] text-center font-mono text-[12px] font-semibold tracking-[0.22em] text-[#d9c79a] [backface-visibility:hidden]">
          <span>
            <svg viewBox="0 0 64 64" fill="none" stroke="#d9c79a" strokeWidth="2.4" className="mx-auto mb-3 size-16">
              <line x1="14" y1="8" x2="14" y2="58" />
              <circle cx="34" cy="24" r="14" />
              <ellipse cx="34" cy="24" rx="5" ry="14" strokeWidth="1.4" />
              <line x1="20" y1="24" x2="48" y2="24" strokeWidth="1.4" />
            </svg>
            PORTFOLIO
            <br />
            PASSPORT
          </span>
        </div>
        <div className="pp-page pp-back absolute inset-0 rounded-l-md [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <p className="m-0 text-[12.5px] font-bold text-ink/45">{l.offers}</p>
          {OFFERS.map((s, k) => (
            <Stamp key={s.t} s={s} i={k} />
          ))}
        </div>
      </div>
    </div>
  );
}
