"use client";

import { type Lang } from "@/lib/i18n";
import { sourceUrl } from "@/lib/quizMessage";
import { track } from "@/lib/track";

export default function TgDirect({ lang, page, place, className, children }: { lang: Lang; page: "home" | "study"; place: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={sourceUrl(lang, page)} target="_blank" rel="noopener" className={className} onClick={() => track("lp_tg_direct_click", { place, lang })}>
      {children}
    </a>
  );
}
