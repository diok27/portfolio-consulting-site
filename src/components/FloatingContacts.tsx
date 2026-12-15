"use client";

import { usePathname } from "next/navigation";
import { SITE, type Lang } from "@/lib/i18n";
import { sourceUrl } from "@/lib/quizMessage";
import { track } from "@/lib/track";

export const TgIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M21.94 4.3 18.7 19.6c-.24 1.08-.88 1.35-1.79.84l-4.94-3.64-2.38 2.3c-.26.26-.49.48-1 .48l.36-5.04 9.17-8.28c.4-.36-.09-.55-.62-.2L6.17 13.2 1.29 11.68c-1.06-.33-1.08-1.06.22-1.57L20.6 2.75c.88-.33 1.65.2 1.34 1.55Z" />
  </svg>
);

export const PhoneIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.58.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.6 21 3 13.4 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.46.57 3.58.11.35.03.74-.25 1.02L6.6 10.8Z" />
  </svg>
);

const pageOf = (path: string): "home" | "study" | null => {
  const p = path.replace(/^\/ru(?=\/|$)/, "") || "/";
  return p === "/" ? "home" : p === "/chet-elda-oqish" ? "study" : null;
};

export default function FloatingContacts({ lang }: { lang: Lang }) {
  const page = pageOf(usePathname() || "/");
  return (
    <div
      className="fixed z-40 flex flex-col items-end gap-3"
      style={{ right: "calc(16px + env(safe-area-inset-right, 0px))", bottom: "calc(16px + env(safe-area-inset-bottom, 0px))" }}
    >
      <a
        href={page ? sourceUrl(lang, page) : SITE.telegram}
        onClick={page ? () => track("lp_tg_direct_click", { place: `fab_${page}`, lang }) : undefined}
        target="_blank"
        rel="noopener"
        aria-label="Telegram"
        className="fab relative grid size-14 place-items-center rounded-full bg-[#229ED9] text-white shadow-[0_10px_30px_-8px_rgba(34,158,217,0.7)] transition-transform hover:scale-105"
      >
        <TgIcon className="size-7 -translate-x-[1px]" />
      </a>
      <a
        href={SITE.phoneHref}
        aria-label={lang === "uz" ? "Qo‘ng‘iroq qilish" : "Позвонить"}
        className="fab fab-2 relative grid size-14 place-items-center rounded-full bg-emerald-deep text-white shadow-[0_10px_30px_-8px_rgba(11,122,74,0.7)] transition-transform hover:scale-105"
      >
        <PhoneIcon className="size-6" />
      </a>
    </div>
  );
}
