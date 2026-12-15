"use client";

import { useState } from "react";
import LeadForm, { type Funnel } from "./LeadForm";
import type { Lang } from "@/lib/i18n";

const T: Record<Lang, Record<Funnel, string>> = {
  uz: { admission: "O‘qish va grant", visa: "Talaba vizasi", tourist: "Turistik viza", residency: "Rezidentlik" },
  ru: { admission: "Учёба и грант", visa: "Студенческая виза", tourist: "Туристическая виза", residency: "Резидентство" },
};
const ORDER: Funnel[] = ["admission", "visa", "tourist", "residency"];

export default function HomeForm({ lang }: { lang: Lang }) {
  const [funnel, setFunnel] = useState<Funnel>("admission");
  return (
    <div>
      <div role="tablist" className="mb-3 grid grid-cols-2 gap-1 rounded-[22px] bg-white/10 p-1 backdrop-blur">
        {ORDER.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={funnel === f}
            onClick={() => setFunnel(f)}
            className={`h-10 rounded-full text-[14px] font-semibold transition-colors ${funnel === f ? "bg-white text-ink" : "text-white/75 hover:text-white"}`}
          >
            {T[lang][f]}
          </button>
        ))}
      </div>
      <LeadForm key={funnel} lang={lang} funnel={funnel} />
    </div>
  );
}
