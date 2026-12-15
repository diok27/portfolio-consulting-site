import Link from "next/link";
import { Logo } from "./Logo";
import { TgIcon } from "./FloatingContacts";
import { SITE, href, type Lang } from "@/lib/i18n";

const C = {
  uz: {
    about: "2009-yildan beri: xorijda o‘qish va talaba vizasi, turistik vizalar, viza va rezidentlik. 2500+ muvaffaqiyatli mijoz.",
    cols: [
      ["O‘qish", [["/chet-elda-oqish", "Chet elda o‘qish"], ["/grantlar", "Grantlar va scholarship"], ["/talaba-vizasi", "Talaba vizasi"], ["/talaba-vizasi/aqsh", "AQSh (F-1)"], ["/talaba-vizasi/buyuk-britaniya", "Buyuk Britaniya"], ["/talaba-vizasi/germaniya", "Germaniya"]]],
      ["Vizalar", [["/turistik-viza", "Turistik vizalar"], ["/turistik-viza/shengen", "Shengen vizasi"], ["/turistik-viza/aqsh", "AQSh vizasi (B1/B2)"], ["/rezidentlik", "Viza va rezidentlik"], ["/talaba-vizasi#rad", "Rad javobidan keyin"]]],
      ["Kompaniya", [["/biz-haqimizda", "Biz haqimizda"], ["/#savollar", "Ko‘p so‘raladigan savollar"], ["/maqolalar", "Maqolalar"], ["/maqolalar#visa", "Viza qo‘llanmalari"], ["/maxfiylik-siyosati", "Maxfiylik siyosati"]]],
    ],
    contact: "Bog‘lanish",
    rights: "Barcha huquqlar himoyalangan.",
  },
  ru: {
    about: "С 2009 года: учёба за рубежом и студенческая виза, туристические визы, виза и резидентство. 2500+ успешных клиентов.",
    cols: [
      ["Учёба", [["/chet-elda-oqish", "Учёба за рубежом"], ["/grantlar", "Гранты и стипендии"], ["/talaba-vizasi", "Студенческая виза"], ["/talaba-vizasi/aqsh", "США (F-1)"], ["/talaba-vizasi/buyuk-britaniya", "Великобритания"], ["/talaba-vizasi/germaniya", "Германия"]]],
      ["Визы", [["/turistik-viza", "Туристические визы"], ["/turistik-viza/shengen", "Шенгенская виза"], ["/turistik-viza/aqsh", "Виза в США (B1/B2)"], ["/rezidentlik", "Виза и резидентство"], ["/talaba-vizasi#rad", "После отказа"]]],
      ["Компания", [["/biz-haqimizda", "О нас"], ["/#savollar", "Частые вопросы"], ["/maqolalar", "Статьи"], ["/maqolalar#visa", "Гайды по визам"], ["/privacy", "Политика конфиденциальности"]]],
    ],
    contact: "Контакты",
    rights: "Все права защищены.",
  },
} as const;

export default function Footer({ lang }: { lang: Lang }) {
  const c = C[lang];
  return (
    <footer className="bg-night text-white">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr_1.1fr]">
        <div>
          <Logo reversed />
          <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-white/60">{c.about}</p>
        </div>
        {c.cols.map(([title, links]) => (
          <div key={title}>
            <p className="text-[14px] font-semibold text-white">{title}</p>
            <ul className="mt-4 grid gap-2.5 text-[14px] text-white/80">
              {links.map(([p, l]) => (
                <li key={p}>
                  <Link href={href(lang, p)} className="hover:text-emerald">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="text-[14px] font-semibold text-white">{c.contact}</p>
          <ul className="mt-4 grid gap-2.5 text-[14px] text-white/80">
            <li>
              <a href={SITE.phoneHref} className="tnum hover:text-emerald">
                {SITE.phone}
              </a>
            </li>
            <li className="mt-1 flex gap-2">
              <a href={SITE.telegram} target="_blank" rel="noopener" aria-label="Telegram" className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-[#229ED9]">
                <TgIcon className="size-5" />
              </a>
              <a href={SITE.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-[#E1306C]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5" aria-hidden>
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </li>
            <li className="text-white/50">{SITE.address[lang]}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-wrap justify-between gap-2 py-5 pb-24 text-[12px] text-white/40">
          <span>
            © 2026 Portfolio Consulting. {c.rights}
          </span>
          <span>{SITE.domain}</span>
        </div>
      </div>
    </footer>
  );
}
