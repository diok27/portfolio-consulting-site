"use client";

import { useState } from "react";
import { ADMISSION_SHORT, RESIDENCY_SHORT, TOURIST_SHORT, VISA_SHORT, type Question } from "@/lib/forms";
import type { Lang } from "@/lib/i18n";
import { Mark } from "./Logo";
import { UTM_KEYS } from "./UtmCapture";

export type Funnel = "admission" | "visa" | "tourist" | "residency";

const QS: Record<Funnel, Question[]> = { admission: ADMISSION_SHORT, visa: VISA_SHORT, tourist: TOURIST_SHORT, residency: RESIDENCY_SHORT };


const L = {
  uz: {
    pass: "Bepul baholash",
    time: "2 daqiqa",
    from: "Toshkent",
    q: "Savol",
    back: "Orqaga",
    next: "Davom etish",
    multi: "Bir nechtasini tanlash mumkin",
    contactTitle: "Talonni kimga rasmiylashtiramiz?",
    contactNote: "Menejer 1 ish kuni ichida qo‘ng‘iroq qiladi va profilingiz bo‘yicha birinchi xulosani aytadi.",
    name: "Ismingiz",
    phone: "Telefon",
    tg: "Telegram (ixtiyoriy)",
    submit: "Talonni olish",
    sending: "Yuborilmoqda…",
    phoneErr: "Raqamni to‘liq kiriting: +998 XX XXX XX XX",
    nameErr: "Ismingizni yozing",
    fail: "Yuborib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.",
    okTitle: "Talon rasmiylashtirildi",
    okText: "Menejerimiz tez orada qo‘ng‘iroq qiladi — raqam +998 bilan boshlanadi. Profilingiz bo‘yicha birinchi xulosani shu suhbatda olasiz.",
    stamp: "Qabul qilindi",
    privacy: "Ma’lumotlar faqat konsultatsiya uchun",
    passenger: "Yo‘lovchi",
  },
  ru: {
    pass: "Бесплатная оценка",
    time: "2 минуты",
    from: "Ташкент",
    q: "Вопрос",
    back: "Назад",
    next: "Дальше",
    multi: "Можно выбрать несколько",
    contactTitle: "На кого оформить талон?",
    contactNote: "Менеджер позвонит в течение 1 рабочего дня и даст первый вывод по вашему профилю.",
    name: "Ваше имя",
    phone: "Телефон",
    tg: "Telegram (необязательно)",
    submit: "Получить талон",
    sending: "Отправляем…",
    phoneErr: "Введите номер полностью: +998 XX XXX XX XX",
    nameErr: "Укажите имя",
    fail: "Не удалось отправить. Проверьте интернет и попробуйте ещё раз.",
    okTitle: "Талон оформлен",
    okText: "Менеджер скоро позвонит — номер начинается с +998. Первый вывод по профилю вы получите в этом разговоре.",
    stamp: "Принято",
    privacy: "Данные — только для консультации",
    passenger: "Пассажир",
  },
};

const DEST: Record<string, string> = {
  usa: "USA",
  uk: "GBR",
  germany: "DEU",
  canada: "CAN",
  europe: "EUR",
  asia: "ASIA",
  korea: "KOR",
  japan: "JPN",
  schengen: "SCH",
  other: "INT",
  unsure: "???",
};

const FIELDS: Record<Funnel, { id: string; label: Record<Lang, string> }[]> = {
  admission: [
    { id: "level", label: { uz: "Klass", ru: "Класс" } },
    { id: "intake", label: { uz: "Uchish", ru: "Вылет" } },
    { id: "funding", label: { uz: "Tarif", ru: "Тариф" } },
  ],
  visa: [
    { id: "offer", label: { uz: "Offer", ru: "Offer" } },
    { id: "refusal", label: { uz: "Tarix", ru: "История" } },
    { id: "timing", label: { uz: "Qachon", ru: "Когда" } },
  ],
  tourist: [
    { id: "applicants", label: { uz: "Kim", ru: "Кто" } },
    { id: "refusal", label: { uz: "Tarix", ru: "История" } },
    { id: "timing", label: { uz: "Qachon", ru: "Когда" } },
  ],
  residency: [
    { id: "goal", label: { uz: "Maqsad", ru: "Цель" } },
    { id: "timing", label: { uz: "Qachon", ru: "Когда" } },
  ],
};

const short = (s: string) => s.split(/\s[(—–]|\s\/\s/)[0].trim();

function formatPhone(d: string) {
  return [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(" ");
}

export default function LeadForm({ lang, funnel = "admission" }: { lang: Lang; funnel?: Funnel }) {
  const qs: Question[] = QS[funnel];
  const s = L[lang];
  const [i, setI] = useState(0);
  const [ans, setAns] = useState<Record<string, string[]>>({});
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [tg, setTg] = useState("");
  const [hp, setHp] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "ok">("idle");

  const total = qs.length + 1;
  const q = qs[i];
  const onContact = i >= qs.length;
  const sel = q ? (ans[q.id] ?? []) : [];

  const label = (qid: string) => {
    const qq = qs.find((x) => x.id === qid);
    const v = ans[qid];
    if (!qq || !v?.length) return null;
    return v.map((x) => short(qq.options.find((o) => o.v === x)?.t[lang] ?? x)).join(", ");
  };
  const countries = ans.country ?? [];
  const dest = countries.length > 1 ? "MULTI" : countries.length ? DEST[countries[0]] : "???";
  const destName = label("country");

  function pick(v: string) {
    const cur = ans[q.id] ?? [];
    if (q.multi) {
      setAns({ ...ans, [q.id]: cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v] });
    } else {
      setAns({ ...ans, [q.id]: [v] });
      setTimeout(() => setI((n) => Math.min(n + 1, qs.length)), 160);
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    if (!name.trim()) return setErr(s.nameErr);
    if (phone.length !== 9) return setErr(s.phoneErr);
    setState("sending");
    let utm: Record<string, string> = {};
    let landing = "";
    try {
      utm = JSON.parse(sessionStorage.getItem("utm") || "{}");
      landing = sessionStorage.getItem("landing") || "";
    } catch {}
    const answers = qs.map((x) => ({
      id: x.id,
      label: x.label.ru,
      value: (ans[x.id] ?? []).map((v) => x.options.find((op) => op.v === v)?.t.ru ?? v).join(", "),
    }));
    const r = await fetch("/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        funnel,
        lang,
        name,
        phone: "998" + phone,
        telegram: tg,
        website: hp,
        answers,
        page: location.pathname + (landing && landing !== location.pathname ? ` (вход: ${landing})` : ""),
        utm: Object.fromEntries(UTM_KEYS.map((k) => [k, utm[k] ?? ""])),
      }),
    }).catch(() => null);
    if (r?.ok) {
      setState("ok");
      try {
        (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("track", "Lead", { content_name: funnel });
        (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "generate_lead", { funnel });
        (window as unknown as { ym?: (...a: unknown[]) => void }).ym?.(114778722, "reachGoal", "site_lead", { funnel });
      } catch {}
    } else {
      setState("idle");
      setErr(s.fail);
    }
  }

  return (
    <div className="relative overflow-hidden rounded-2xl bg-cream text-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between bg-ink px-5 py-3 text-white md:px-6">
        <span className="flex items-center gap-2">
          <Mark className="h-5 w-auto" color="var(--emerald)" />
          <span className="text-[14px] font-semibold text-white/85">{s.pass}</span>
        </span>
        <span className="text-[13px] text-white/50">{s.time}</span>
      </div>

      <div className="px-5 pt-5 md:px-6">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[34px] font-extrabold leading-none tracking-[-0.03em] md:text-[40px]">TAS</p>
            <p className="mt-1 text-[13px] text-ink-3">{s.from}</p>
          </div>
          <div className="mb-4 flex flex-1 items-center gap-1 text-emerald-deep" aria-hidden>
            <span className="h-px flex-1 border-t-2 border-dotted border-ink/25" />
            <svg viewBox="0 0 24 24" className="size-5 shrink-0 rotate-90" fill="currentColor">
              <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
            </svg>
            <span className="h-px flex-1 border-t-2 border-dotted border-ink/25" />
          </div>
          <div className="text-right">
            <p
              className={`text-[34px] font-extrabold leading-none tracking-[-0.03em] transition-colors md:text-[40px] ${
                countries.length ? "text-emerald-deep" : "text-ink/20"
              }`}
            >
              {dest}
            </p>
            <p className="mt-1 max-w-[150px] truncate text-[13px] text-ink-3">{destName ?? "—"}</p>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-3 gap-x-4 gap-y-3 border-t border-ink/10 pt-4">
          {FIELDS[funnel].map((f) => {
            const v = label(f.id);
            return (
              <div key={f.id} className="min-w-0">
                <dt className="text-[12.5px] text-ink-3">{f.label[lang]}</dt>
                <dd className={`mt-0.5 truncate text-[13px] font-semibold ${v ? "text-ink" : "text-ink/25"}`}>{v ?? "—"}</dd>
              </div>
            );
          })}
        </dl>
      </div>

      <div className="perf mt-5" />

      <div className="relative min-h-[360px] px-5 pb-6 pt-5 md:px-6">
        {state === "ok" ? (
          <div className="flex min-h-[320px] flex-col justify-center" role="status">
            <div className="stamp pointer-events-none absolute right-5 top-4 rotate-[-12deg] rounded-md border-[3px] border-emerald-deep px-3 py-1.5 font-mono text-[15px] font-bold uppercase tracking-[0.2em] text-emerald-deep opacity-80">
              {s.stamp}
            </div>
            <p className="text-[13px] text-ink-3">
              {s.passenger}: {name}
            </p>
            <h3 className="mt-2 text-[26px] font-bold leading-tight tracking-[-0.02em]">{s.okTitle}</h3>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink-2">{s.okText}</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between text-[13px] text-ink-3">
              <span className="tnum">
                {s.q} {String(Math.min(i + 1, total)).padStart(2, "0")}/{total}
              </span>
              {i > 0 && (
                <button type="button" onClick={() => setI(i - 1)} className="hover:text-ink">
                  ← {s.back}
                </button>
              )}
            </div>
            <div className="mt-2 flex gap-1" aria-hidden>
              {Array.from({ length: total }).map((_, k) => (
                <span key={k} className={`h-1 flex-1 rounded-full transition-colors ${k <= i ? "bg-emerald" : "bg-ink/10"}`} />
              ))}
            </div>

            {!onContact ? (
              <fieldset key={q.id} className="mt-5">
                <legend className="text-[20px] font-bold leading-snug tracking-[-0.015em] md:text-[22px]">{q.label[lang]}</legend>
                {q.multi && <p className="mt-1 text-[13px] text-ink-3">{s.multi}</p>}
                <div className={`mt-4 grid gap-2 ${q.options.length > 4 ? "sm:grid-cols-2" : ""}`}>
                  {q.options.map((op) => {
                    const on = sel.includes(op.v);
                    return (
                      <button
                        key={op.v}
                        type="button"
                        aria-pressed={on}
                        onClick={() => pick(op.v)}
                        className={`flex min-h-12 items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left text-[14.5px] leading-snug transition-all duration-150 ${
                          on ? "border-ink bg-ink text-white" : "border-ink/15 bg-white/60 hover:-translate-y-px hover:border-ink/40 hover:bg-white"
                        }`}
                      >
                        <span
                          className={`grid size-5 shrink-0 place-items-center border ${q.multi ? "rounded-[5px]" : "rounded-full"} ${
                            on ? "border-emerald bg-emerald text-white" : "border-ink/25"
                          }`}
                        >
                          {on && (
                            <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="3">
                              <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </span>
                        {op.t[lang]}
                      </button>
                    );
                  })}
                </div>
                {q.multi && (
                  <button
                    type="button"
                    disabled={!sel.length}
                    onClick={() => setI(i + 1)}
                    className="mt-4 h-12 w-full rounded-lg bg-emerald-deep font-semibold text-white transition-opacity disabled:opacity-30"
                  >
                    {s.next} →
                  </button>
                )}
              </fieldset>
            ) : (
              <form onSubmit={submit} className="mt-5" noValidate>
                <h3 className="text-[20px] font-bold leading-snug tracking-[-0.015em] md:text-[22px]">{s.contactTitle}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink-2">{s.contactNote}</p>
                <div className="mt-4 grid gap-2.5">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    placeholder={s.name}
                    aria-label={s.name}
                    className="h-12 rounded-lg border border-ink/15 bg-white px-4 text-[16px] outline-none placeholder:text-ink-3 focus:border-ink"
                  />
                  <span className="flex h-12 items-center rounded-lg border border-ink/15 bg-white px-4 focus-within:border-ink">
                    <span className="mr-2 font-mono text-[15px] text-ink-3">+998</span>
                    <input
                      value={formatPhone(phone)}
                      onChange={(e) => {
                        let d = e.target.value.replace(/\D/g, "");
                        if (d.startsWith("998") && d.length > 9) d = d.slice(3);
                        setPhone(d.slice(0, 9));
                      }}
                      inputMode="tel"
                      autoComplete="tel-national"
                      placeholder="90 123 45 67"
                      aria-label={s.phone}
                      className="h-full flex-1 bg-transparent font-mono text-[16px] outline-none placeholder:text-ink/25"
                    />
                  </span>
                  <input
                    value={tg}
                    onChange={(e) => setTg(e.target.value)}
                    placeholder={s.tg}
                    aria-label={s.tg}
                    className="h-12 rounded-lg border border-ink/15 bg-white px-4 text-[16px] outline-none placeholder:text-ink-3 focus:border-ink"
                  />
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={hp}
                    onChange={(e) => setHp(e.target.value)}
                    name="website"
                    className="absolute -left-[9999px] h-0 w-0 opacity-0"
                    aria-hidden
                  />
                </div>
                {err && (
                  <p className="mt-3 text-sm text-red-700" role="alert">
                    {err}
                  </p>
                )}
                <button
                  disabled={state === "sending"}
                  className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-emerald-deep font-semibold text-white transition-colors hover:bg-ink disabled:opacity-60"
                >
                  {state === "sending" ? s.sending : s.submit}
                  <span aria-hidden>→</span>
                </button>
                <p className="mt-2.5 text-center text-[12.5px] text-ink-3">{s.privacy}</p>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}
