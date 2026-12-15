import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { parse } from "@/components/Prose";
import { Cta } from "@/components/ui";
import { ARTICLES, CATS, bySlug, funnelOf, related, type Cat } from "@/lib/articles";
import { AUTHORS, authorLd, authorOf, orgRef } from "@/lib/company";
import { SITE, href, type Lang } from "@/lib/i18n";

const S = {
  uz: {
    title: "Maqolalar",
    lead: "Chet elda o‘qish, grantlar va talaba vizasi bo‘yicha amaliy qo‘llanmalar.",
    home: "Bosh sahifa",
    toc: "Mundarija",
    more: "Shu mavzuda",
    ctaT: "Profilingiz qaysi universitet va grant uchun kuchli?",
    ctaD: "Qisqa anketani to‘ldiring — konsultant real imkoniyatlaringizni baholab beradi.",
    ctaB: "Profilni baholash",
    vT: "Talaba vizasi bo‘yicha holatingiz qanday?",
    vD: "Qisqa anketani to‘ldiring — konsultant xavfli joylarni va keyingi qadamni aytadi.",
    vB: "Viza holatini baholash",
    tT: "Safarga viza kerakmi?",
    tD: "Qisqa anketani to‘ldiring — konsultant xavfli joylarni va keyingi qadamni aytadi.",
    tB: "Viza holatini baholash",
    rT: "Chet elga ko‘chib o‘tishni rejalashtiryapsizmi?",
    rD: "Qisqa anketani to‘ldiring — konsultant maqsadingizga mos viza turini tanlab beradi.",
    rB: "Viza turini tanlash",
    all: "Barcha maqolalar",
    by: "Muallif",
    upd: "Yangilangan",
  },
  ru: {
    title: "Статьи",
    lead: "Практические гайды по учёбе за рубежом, грантам и студенческой визе.",
    home: "Главная",
    toc: "Содержание",
    more: "По теме",
    ctaT: "Для каких вузов и грантов ваш профиль сильный?",
    ctaD: "Заполните короткую анкету — консультант оценит ваши реальные шансы.",
    ctaB: "Оценить профиль",
    vT: "Как обстоят дела с вашей студенческой визой?",
    vD: "Заполните короткую анкету — консультант назовёт риски и следующий шаг.",
    vB: "Оценить визовую ситуацию",
    tT: "Нужна виза для поездки?",
    tD: "Заполните короткую анкету — консультант назовёт риски и следующий шаг.",
    tB: "Оценить визовую ситуацию",
    rT: "Планируете переезд за рубеж?",
    rD: "Заполните короткую анкету — консультант подберёт тип визы под вашу цель.",
    rB: "Подобрать тип визы",
    all: "Все статьи",
    by: "Автор",
    upd: "Обновлено",
  },
};

const fmtDate = (d: string) => d.split("-").reverse().join(".");

const ORDER: Cat[] = ["grant", "visa", "admission", "exam", "docs", "migration"];

const FIRST = 12;

const ruArticles = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? "статья" : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? "статьи" : "статей");

const CAT_CARD: Record<Cat, { img: string; d: Record<Lang, string> }> = {
  grant: { img: "/img/grads-group.jpg", d: { uz: "Türkiye Bursları, DAAD, Chevening, financial aid va universitet grantlari.", ru: "Türkiye Bursları, DAAD, Chevening, financial aid и гранты вузов." } },
  visa: { img: "/img/plane-window.jpg", d: { uz: "F-1, UK Student visa, Sperrkonto, CAS, intervyu va rad javobidan keyin.", ru: "F-1, UK Student visa, Sperrkonto, CAS, интервью и подача после отказа." } },
  admission: { img: "/img/stanford-tower.jpg", d: { uz: "Common App, UCAS, universitet tanlash va davlatlar bo‘yicha yo‘l.", ru: "Common App, UCAS, выбор вуза и путь по странам." } },
  exam: { img: "/img/library-reading.jpg", d: { uz: "IELTS, SAT, TOEFL, TOPIK, Duolingo — ball va tayyorgarlik.", ru: "IELTS, SAT, TOEFL, TOPIK, Duolingo — баллы и подготовка." } },
  docs: { img: "/img/library-ornate.jpg", d: { uz: "Motivatsion xat, SOP, tavsiyanoma, CV va apostil.", ru: "Мотивационное письмо, SOP, рекомендации, CV и апостиль." } },
  migration: { img: "/img/plane-wing.jpg", d: { uz: "Turistik vizalar va rezidentlik.", ru: "Туристические визы, ВНЖ и резидентство." } },
};

export function BlogIndex({ lang }: { lang: Lang }) {
  const s = S[lang];
  const url = SITE.url + href(lang, "/maqolalar");
  const ld = [
    { "@context": "https://schema.org", "@type": "CollectionPage", url, name: s.title, description: s.lead, inLanguage: lang, publisher: orgRef },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: s.home, item: SITE.url + href(lang) },
        { "@type": "ListItem", position: 2, name: s.title, item: url },
      ],
    },
  ];
  return (
    <div className="wrap py-10 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav className="text-[13.5px] text-ink-3">
        <Link href={href(lang)} className="hover:text-ink">
          {s.home}
        </Link>{" "}
        / {s.title}
      </nav>
      <h1 className="mt-4 text-[40px] font-extrabold leading-none tracking-[-0.045em] md:text-[64px]">{s.title}</h1>
      <p className="mt-3 max-w-2xl text-[17px] text-ink-2">{s.lead}</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ORDER.map((c) => {
          const n = ARTICLES.filter((a) => a.cat === c).length;
          return (
            <li key={c}>
              <a href={`#${c}`} className="pc-card group relative block aspect-[4/3.1] overflow-hidden rounded-2xl bg-night text-white">
                <Image src={CAT_CARD[c].img} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_25%,rgba(5,12,9,0.82)_90%)]" />
                <span className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <span className="inline-block rounded bg-white/15 px-2 py-1 text-[12.5px] font-bold backdrop-blur-sm">
                    {n} {lang === "uz" ? "maqola" : ruArticles(n)}
                  </span>
                  <span className="mt-3 block font-serif text-[28px] leading-[1.05] md:text-[32px]">{CATS[c][lang]}</span>
                  <span className="mt-2 block text-[14px] leading-snug text-white/80">{CAT_CARD[c].d[lang]}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      {ORDER.map((c) => {
        const list = ARTICLES.filter((a) => a.cat === c);
        const rest = list.length - FIRST;
        return (
          <section key={c} id={c} className="scroll-mt-20 border-t border-line pt-8 mt-12">
            <h2 className="text-[28px] font-extrabold tracking-[-0.03em] md:text-[36px]">{CATS[c][lang]}</h2>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {list.slice(0, FIRST).map((a) => (
                <li key={a.slug} className="border-b border-line">
                  <Link href={href(lang, `/maqolalar/${a.slug}`)} className="group block py-4">
                    <span className="text-[16px] font-semibold leading-snug group-hover:text-emerald-deep">{a[lang].t}</span>
                    <span className="mt-1 line-clamp-2 block text-[14px] leading-[1.5] text-ink-3">{a[lang].d}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {rest > 0 && (
              <details className="mt-6">
                <summary className="cursor-pointer list-none text-[15px] font-semibold text-emerald-deep hover:underline [&::-webkit-details-marker]:hidden">
                  {lang === "uz" ? `Yana ${rest} ta maqola` : `Ещё ${rest} ${ruArticles(rest)}`} ↓
                </summary>
                <ul className="mt-3 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                  {list.slice(FIRST).map((a) => (
                    <li key={a.slug}>
                      <Link href={href(lang, `/maqolalar/${a.slug}`)} className="block py-2 text-[15px] leading-snug hover:text-emerald-deep">
                        {a[lang].t}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </section>
        );
      })}
    </div>
  );
}

export function ArticleView({ lang, slug }: { lang: Lang; slug: string }) {
  const a = bySlug(slug);
  if (!a) notFound();
  const s = S[lang];
  const { nodes, toc } = parse(a[lang].b);
  const cta = {
    study: { t: s.ctaT, d: s.ctaD, b: s.ctaB, to: "/chet-elda-oqish#anketa" },
    student: { t: s.vT, d: s.vD, b: s.vB, to: "/talaba-vizasi#anketa" },
    tourist: { t: s.tT, d: s.tD, b: s.tB, to: "/turistik-viza#anketa" },
    residency: { t: s.rT, d: s.rD, b: s.rB, to: "/rezidentlik#anketa" },
  }[funnelOf(a)];
  const url = SITE.url + href(lang, `/maqolalar/${a.slug}`);
  const au = authorOf(a.cat);
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a[lang].t,
      description: a[lang].d,
      inLanguage: lang,
      mainEntityOfPage: url,
      author: authorLd(au, lang),
      publisher: { ...orgRef, logo: { "@type": "ImageObject", url: SITE.url + "/icon.svg" } },
      image: SITE.url + "/opengraph-image",
      datePublished: a.pub ?? "2026-10-13",
      dateModified: a.upd ?? "2026-10-13",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: s.home, item: SITE.url + href(lang) },
        { "@type": "ListItem", position: 2, name: s.title, item: SITE.url + href(lang, "/maqolalar") },
        { "@type": "ListItem", position: 3, name: a[lang].t, item: url },
      ],
    },
  ];
  return (
    <article className="wrap py-10 md:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav className="text-[13.5px] text-ink-3">
        <Link href={href(lang)} className="hover:text-ink">
          {s.home}
        </Link>{" "}
        /{" "}
        <Link href={href(lang, "/maqolalar")} className="hover:text-ink">
          {s.title}
        </Link>{" "}
        / <Link href={href(lang, `/maqolalar#${a.cat}`)} className="hover:text-ink">{CATS[a.cat][lang]}</Link>
      </nav>
      <div className="mt-6 grid gap-12 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0 max-w-[720px]">
          <h1 className="text-balance text-[32px] font-extrabold leading-[1.05] tracking-[-0.035em] md:text-[48px]">{a[lang].t}</h1>
          <p className="mt-4 text-[18px] leading-[1.55] text-ink-2">{a[lang].d}</p>
          <p className="mt-4 text-[13.5px] text-ink-3">
            {s.by}:{" "}
            <Link href={href(lang, "/biz-haqimizda#tahririyat")} rel="author" className="font-semibold text-ink-2 hover:text-emerald-deep">
              {AUTHORS[au][lang]}
            </Link>
            {", "}
            {AUTHORS[au].role[lang]}
            {" · "}
            {s.upd}: <time dateTime={a.upd ?? a.pub ?? "2026-10-13"}>{fmtDate(a.upd ?? a.pub ?? "2026-10-13")}</time>
          </p>
          <div className="prose-pc mt-8">{nodes}</div>
          <div className="relative mt-12 overflow-hidden rounded-2xl bg-night p-7 text-white md:p-10">
            <p className="text-[22px] font-bold leading-tight tracking-[-0.01em]">{cta.t}</p>
            <p className="mt-2 text-[15px] text-white/70">{cta.d}</p>
            <div className="mt-5">
              <Cta href={href(lang, cta.to)} variant="light">
                {cta.b} →
              </Cta>
            </div>
          </div>
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            {toc.length > 2 && (
              <>
                <p className="eyebrow">{s.toc}</p>
                <ol className="mt-3 grid gap-2 border-l border-line pl-4 text-[14px] text-ink-2">
                  {toc.map((x) => (
                    <li key={x.id}>
                      <a href={`#${x.id}`} className="hover:text-ink">
                        {x.t}
                      </a>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </div>
        </aside>
      </div>
      <section className="mt-16 border-t border-line pt-8">
        <p className="text-[20px] font-bold">{s.more}</p>
        <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
          {related(a).map((r) => (
            <li key={r.slug} className="border-b border-line">
              <Link href={href(lang, `/maqolalar/${r.slug}`)} className="block py-4 text-[16px] font-semibold hover:text-emerald-deep">
                {r[lang].t}
              </Link>
            </li>
          ))}
        </ul>
        <Link href={href(lang, "/maqolalar")} className="mt-6 inline-block text-[15px] font-semibold text-emerald-deep hover:text-ink">
          {s.all} →
        </Link>
      </section>
    </article>
  );
}
