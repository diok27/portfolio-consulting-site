export function Mark({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="28 6 70 108" className={className} fill="none" stroke={color} strokeLinecap="round" aria-hidden>
      <line x1="37" y1="17" x2="37" y2="105" strokeWidth="7" />
      <circle cx="64" cy="42" r="25" strokeWidth="7" />
      <ellipse cx="64" cy="42" rx="9.5" ry="25" strokeWidth="2.4" />
      <line x1="44" y1="42" x2="84" y2="42" strokeWidth="2.4" />
    </svg>
  );
}

export function Logo({ reversed = false }: { reversed?: boolean }) {
  const main = "var(--emerald)";
  return (
    <span className="inline-flex items-center gap-3" aria-label="Portfolio Consulting">
      <Mark className="h-8 w-auto" color={main} />
      <span className="h-6 w-px" style={{ background: reversed ? "#fff" : main, opacity: 0.25 }} />
      <span className="flex flex-col leading-none">
        <span className={`text-[19px] font-semibold tracking-[-0.01em] ${reversed ? "text-white" : "text-ink"}`}>
          Portfolio
        </span>
        <span
          className={`mt-[3px] text-[8.5px] font-light tracking-[0.42em] ${reversed ? "text-white/70" : "text-ink-3"}`}
        >
          CONSULTING
        </span>
      </span>
    </span>
  );
}
