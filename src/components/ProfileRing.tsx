"use client";

import { useState } from "react";

export default function ProfileRing({ items, center }: { items: [string, string][]; center: [string, string] }) {
  const [a, setA] = useState(0);
  const n = items.length;
  const R = 120;
  const r = 82;
  const gap = 0.035;
  const seg = (k: number) => {
    const s0 = (k / n) * Math.PI * 2 - Math.PI / 2 + gap;
    const s1 = ((k + 1) / n) * Math.PI * 2 - Math.PI / 2 - gap;
    const p = (rad: number, ang: number) => `${(150 + rad * Math.cos(ang)).toFixed(2)} ${(150 + rad * Math.sin(ang)).toFixed(2)}`;
    return `M ${p(R, s0)} A ${R} ${R} 0 0 1 ${p(R, s1)} L ${p(r, s1)} A ${r} ${r} 0 0 0 ${p(r, s0)} Z`;
  };
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-16">
      <div className="relative mx-auto w-full max-w-[380px]">
        <svg viewBox="0 0 300 300" className="w-full">
          {items.map((_, k) => (
            <path
              key={k}
              d={seg(k)}
              onMouseEnter={() => setA(k)}
              onClick={() => setA(k)}
              className="cursor-pointer transition-all duration-300"
              fill={k === a ? "var(--emerald)" : k === 0 ? "var(--ink)" : "color-mix(in oklab, var(--ink) 9%, transparent)"}
              style={{ transformOrigin: "150px 150px", transform: k === a ? "scale(1.04)" : "scale(1)" }}
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          <div className="max-w-[150px]">
            <p className="text-[13px] text-ink-3">{a === 0 ? center[0] : `${a + 1} / ${n}`}</p>
            <p className="mt-1 text-[22px] font-extrabold leading-tight tracking-[-0.02em]">{a === 0 ? center[1] : items[a][0]}</p>
          </div>
        </div>
      </div>
      <ol className="grid gap-1">
        {items.map(([t, d], k) => (
          <li key={t}>
            <button
              type="button"
              onMouseEnter={() => setA(k)}
              onFocus={() => setA(k)}
              onClick={() => setA(k)}
              className={`grid w-full grid-cols-[44px_1fr] gap-3 rounded-xl px-4 py-3.5 text-left transition-colors ${
                k === a ? "bg-white shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)]" : "hover:bg-white/60"
              }`}
            >
              <span className={`font-mono text-[13px] font-semibold tnum ${k === a ? "text-emerald-deep" : "text-ink-3"}`}>
                {String(k + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block text-[17px] font-bold tracking-[-0.01em]">{t}</span>
                <span className={`grid transition-all duration-300 ${k === a ? "mt-1 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <span className="overflow-hidden text-[15px] leading-relaxed text-ink-2">{d}</span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
