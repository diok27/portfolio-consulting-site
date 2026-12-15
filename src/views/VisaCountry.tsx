import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
import { Faq, FaqLd } from "@/components/ui";
import { VISA_COUNTRIES, visaBySlug } from "@/content/visas";
import { bySlug } from "@/lib/articles";
import { SITE, href, type Lang } from "@/lib/i18n";

const S = {
  uz: {
    home: "Bosh sahifa",
    hub: "Talaba vizasi",
    steps: "Bosqichma-bosqich",
    docs: "Hujjatlar ro‘yxati",
    money: "Moliya",
    risks: "Ko‘p uchraydigan rad sabablari",
    faq: "Savollar",
    guides: "Batafsil qo‘llanmalar",
    others: "Boshqa davlatlar",
    formTitle: "Viza holatingizni baholaymiz",
    note: "Talablar o‘zgarib turadi: ariza topshirishdan oldin har bir summa va qoidani elchixona va rasmiy saytlarda qayta tekshiramiz.",
  },
  ru: {
    home: "Главная",
    hub: "Студенческая виза",
    steps: "По шагам",
    docs: "Список документов",
    money: "Финансы",
    risks: "Частые причины отказа",
    faq: "Вопросы",
    guides: "Подробные гайды",
    others: "Другие страны",
    formTitle: "Оценим вашу визовую ситуацию",
    note: "Требования меняются: перед подачей каждую сумму и правило ещё раз сверяем на сайте посольства и официальных ресурсах.",
  },
};

export default function VisaCountry({ lang, slug }: { lang: Lang; slug: string }) {
  const v = visaBySlug(slug);
  if (!v) notFound();
  const c = v[lang];
  const s = S[lang];
  const guides = v.articles.map(bySlug).filter((a) => !!a);
  const url = SITE.url + href(lang, `/talaba-vizasi/${v.slug}`);
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: s.home, item: SITE.url + href(lang) },
      { "@type": "ListItem", position: 2, name: s.hub, item: SITE.url + href(lang, "/talaba-vizasi") },
      { "@type": "ListItem", position: 3, name: c.h1, item: url },
    ],
  };
  return (
    <>
      <FaqLd items={c.faq} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />

      <section className="relative -mt-16 overflow-hidden bg-night text-white">
        <Image src={`/img/countries/${v.slug}.jpg`} alt="" fill priority sizes="100vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,31,23,0.97)_0%,rgba(11,31,23,0.86)_48%,rgba(11,31,23,0.45)_100%)]" />
        <div className="wrap relative grid gap-10 pb-14 pt-28 md:pt-32 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pb-20">
          <div>
            <nav className="text-[13.5px] text-white/45">
              <Link href={href(lang)} className="hover:text-white">
                {s.home}
              </Link>{" "}
              /{" "}
              <Link href={href(lang, "/talaba-vizasi")} className="hover:text-white">
                {s.hub}
              </Link>{" "}
              / {c.name}
            </nav>
            <p className="mt-8 text-[14px] text-emerald">TAS → {v.code}</p>
            <h1 className="mt-3 text-balance text-[38px] font-extrabold leading-[1] tracking-[-0.04em] sm:text-[50px] xl:text-[58px]">{c.h1}</h1>
            <p className="mt-6 max-w-[560px] text-[16px] leading-[1.65] text-white/75 md:text-[18px]">{c.lead}</p>
            <dl className="mt-8 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {c.facts.map(([k, val]) => (
                <div key={k} className="bg-night/85 p-4 backdrop-blur-sm">
                  <dt className="text-[12.5px] text-white/45">{k}</dt>
                  <dd className="mt-1 text-[15px] font-semibold leading-snug">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div id="anketa" className="scroll-mt-20 lg:pt-10">
            <LeadForm lang={lang} funnel="visa" />
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="wrap grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-[30px] font-extrabold tracking-[-0.03em] md:text-[40px]">{s.steps}</h2>
            <ol className="mt-8">
              {c.steps.map(([t, d], k) => (
                <li key={t} className="grid grid-cols-[52px_1fr] gap-4 border-t border-line py-6 last:border-b">
                  <span className="text-[28px] font-extrabold leading-none tracking-[-0.04em] text-ink/20">{String(k + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="text-[19px] font-bold tracking-[-0.015em]">{t}</p>
                    <p className="mt-1.5 text-[15.5px] leading-[1.6] text-ink-2">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl bg-cream p-6 md:p-8">
              <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">{s.docs}</h2>
              <ul className="mt-5 grid gap-3">
                {c.docs.map((d) => (
                  <li key={d} className="flex gap-3 text-[15px] leading-snug">
                    <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0 text-emerald-deep" fill="none" stroke="currentColor" strokeWidth="2.6">
                      <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-[30px] font-extrabold tracking-[-0.03em] md:text-[40px]">{s.money}</h2>
            <p className="mt-5 text-[17px] leading-[1.7] text-ink-2">{c.money}</p>
            <p className="mt-6 border-l-2 border-emerald pl-4 text-[14px] leading-[1.6] text-ink-3">{s.note}</p>
          </div>
          <div>
            <h2 className="text-[30px] font-extrabold tracking-[-0.03em] md:text-[40px]">{s.risks}</h2>
            <ul className="mt-6 grid gap-3">
              {c.risks.map((r) => (
                <li key={r} className="flex gap-3 text-[16px] leading-[1.55]">
                  <span className="mt-[3px] grid size-5 shrink-0 place-items-center rounded-full border border-ink/25 text-[11px]">✕</span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <h2 className="text-[30px] font-extrabold tracking-[-0.03em] md:text-[40px]">{s.faq}</h2>
          <Faq items={c.faq} />
        </div>
      </section>

      <section className="border-t border-line bg-paper pb-20 pt-12">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          {guides.length > 0 && (
            <div>
              <p className="text-[20px] font-bold">{s.guides}</p>
              <ul className="mt-4">
                {guides.map((a) => (
                  <li key={a.slug} className="border-b border-line">
                    <Link href={href(lang, `/maqolalar/${a.slug}`)} className="block py-3.5 text-[15.5px] font-semibold leading-snug hover:text-emerald-deep">
                      {a[lang].t}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <p className="text-[20px] font-bold">{s.others}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {VISA_COUNTRIES.filter((x) => x.slug !== v.slug).map((x) => (
                <li key={x.slug}>
                  <Link
                    href={href(lang, `/talaba-vizasi/${x.slug}`)}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/15 px-4 text-[14px] font-semibold text-ink-2 hover:border-ink hover:text-ink"
                  >
                    <span className="font-mono text-[11px] text-ink-3">{x.code}</span>
                    {x[lang].name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
