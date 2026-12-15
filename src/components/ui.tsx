import type { ReactNode } from "react";

export function Section({
  id,
  tone = "paper",
  className = "",
  children,
}: {
  id?: string;
  tone?: "paper" | "alt" | "night";
  className?: string;
  children: ReactNode;
}) {
  const bg = tone === "alt" ? "bg-cream" : tone === "night" ? "bg-night text-[#f2f5f3]" : "bg-paper";
  return (
    <section id={id} className={`${bg} scroll-mt-16 py-20 md:py-28 ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function Head({
  eyebrow,
  title,
  lead,
  night = false,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  night?: boolean;
  className?: string;
}) {
  return (
    <div className={`reveal max-w-3xl ${className}`}>
      {eyebrow && (
        <p className={`text-[15px] font-semibold ${night ? "text-emerald" : "text-emerald-deep"}`}>{eyebrow}</p>
      )}
      <h2 className="mt-4 text-balance text-[32px] font-extrabold leading-[1.02] tracking-[-0.035em] md:text-[52px]">{title}</h2>
      {lead && (
        <p className={`mt-4 text-[16px] leading-[1.6] md:text-[17px] ${night ? "text-white/70" : "text-ink-2"}`}>{lead}</p>
      )}
    </div>
  );
}

export function Cta({ href, children, variant = "solid" }: { href: string; children: ReactNode; variant?: "solid" | "ghost" | "light" }) {
  const cls =
    variant === "solid"
      ? "bg-emerald-deep text-white hover:bg-ink"
      : variant === "light"
        ? "bg-white text-ink hover:bg-emerald hover:text-white"
        : "border border-current/20 hover:border-current";
  return (
    <a
      href={href}
      className={`inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-semibold transition-colors duration-150 ${cls}`}
    >
      {children}
    </a>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  return (
    <div className="divide-y divide-ink/12 border-y border-ink/12">
      {items.map(([q, a]) => (
        <details key={q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
            {q}
            <span className="mt-1 grid size-5 shrink-0 place-items-center text-ink-3 transition-transform group-open:rotate-45">
              <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10 3v14M3 10h14" />
              </svg>
            </span>
          </summary>
          <p className="mt-3 max-w-3xl text-[16px] leading-[1.65] opacity-75">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqLd({ items }: { items: [string, string][] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
