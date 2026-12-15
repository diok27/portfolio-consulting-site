"use client";

import { useEffect, useRef, useState } from "react";
import { DATA_NOTE, POLICY_REV, landingBySlug, type Landing } from "@/content/landings";
import {
  COUNTRIES,
  EMPLOYER,
  JOB,
  Q1_NOTE,
  Q1_TITLE,
  Q2_TITLE,
  Q3_EMPLOYER_TITLE,
  Q3_TITLE,
  QUESTION_ID,
  STAGES,
  goalByCode,
  goalBySlug,
  q1Options,
} from "@/content/quiz";
import { type Lang } from "@/lib/i18n";
import { MANAGER_HANDLE, buildManagerMessage, buildTelegramUrl, displayCode } from "@/lib/quizMessage";
import { track, visitParams } from "@/lib/track";
import { PRIVACY_PATH } from "@/views/Privacy";
import { UTM_KEYS } from "./UtmCapture";

const L = {
  uz: {
    time: "1 daqiqa",
    q: "Savol",
    back: "Orqaga",
    ack: "Tushunarli, davom etish",
    ackNote: "Tugmani bosib, shu shartlar sizga tushunarli ekanini tasdiqlaysiz.",
    contactTitle: "Siz bilan qanday bog‘lanaylik?",
    name: "Ismingiz",
    phone: "Telefon",
    channel: "Qaysi biri qulay?",
    call: "Qo‘ng‘iroq",
    tg: "Telegram",
    tgHint: "Telegram shu raqamda bo‘lsa, yozamiz",
    submit: "Konsultatsiyaga yozilish",
    sending: "Yuborilmoqda…",
    phoneErr: "Raqamni to‘liq kiriting: +998 XX XXX XX XX",
    nameErr: "Ismingizni yozing",
    fail: "Yuborib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.",
    fail422: "Ism va telefon raqamini tekshirib, qayta yuboring.",
    fail5xx: "Yuborib bo‘lmadi. Birozdan keyin urinib ko‘ring yoki Telegramda yozing: @portfolio_consulting",
    why: "Batafsil: ma’lumotlar nima uchun kerak",
    exitTitle: "Biz sizga ish topib bera olmaymiz",
    exitText:
      "Biz o‘qishga kirish, grantlar va viza rasmiylashtirish bilan shug‘ullanamiz. Chet elda ish qidirish va ishga joylashtirish bilan shug‘ullanmaymiz, shu sababli bu masalada yordam bera olmaymiz. Vaqtingizni olmaslik uchun raqamingizni so‘ramaymiz.",
    exitBack: "Savolga qaytish",
    exitVisa: "Menga viza yoki o‘qish kerak",
    codeTitle: "Arizangiz:",
    codeNote: "Raqam xabarda bor, menejer uni ko‘radi.",
    oneStep: "Bitta qadam qoldi: menejerga xabar yuboring.",
    callNote: "Menejer ko‘rsatilgan raqamingizga bog‘lanadi. Telegramda o‘zingiz ham yozishingiz mumkin: javoblaringiz xabarda tayyor.",
    tgBtn: "Telegramda yozish",
    tgNote: ["", " bilan chat ochiladi. Javoblaringiz xabarda tayyor, Telegramda xabarni yuborish qoladi."],
    copy: "Matnni nusxalash",
    copied: "Nusxalandi. @Portfolio_Menejer chatiga qo‘ying",
    nextTitle: "Keyingi qadamlar",
    next: [
      "«Telegramda yozish» tugmasini bosing va xabarni yuboring.",
      "Menejer kodingiz va javoblaringizni ko‘radi va suhbatni davom ettiradi.",
      "Telegram ochilmasa yoki matn chiqmasa: «Matnni nusxalash» ni bosing, @Portfolio_Menejer chatini o‘zingiz oching va qo‘ying.",
    ],
    online: "Anketani onlayn, ofisga bormasdan to‘ldirish mumkin.",
  },
  ru: {
    time: "1 минута",
    q: "Вопрос",
    back: "Назад",
    ack: "Понятно, продолжить",
    ackNote: "Нажимая «продолжить», вы подтверждаете, что эти условия вам понятны.",
    contactTitle: "Как с вами связаться?",
    name: "Ваше имя",
    phone: "Телефон",
    channel: "Как удобнее?",
    call: "Звонок",
    tg: "Telegram",
    tgHint: "Напишем, если Telegram на этом номере",
    submit: "Записаться на консультацию",
    sending: "Отправляем…",
    phoneErr: "Введите номер полностью: +998 XX XXX XX XX",
    nameErr: "Укажите имя",
    fail: "Не удалось отправить. Проверьте интернет и попробуйте ещё раз.",
    fail422: "Проверьте имя и номер телефона и отправьте ещё раз.",
    fail5xx: "Не получилось отправить. Попробуйте чуть позже или напишите в Telegram: @portfolio_consulting",
    why: "Подробнее: зачем нужны данные",
    exitTitle: "Мы не подберём вам работу",
    exitText:
      "Мы занимаемся поступлением, грантами и оформлением виз. Поиском работы и трудоустройством за рубежом мы не занимаемся, поэтому в этом вопросе помочь не сможем. Чтобы не тратить ваше время, номер телефона не спрашиваем.",
    exitBack: "Назад к вопросу",
    exitVisa: "Мне нужна виза или учёба",
    codeTitle: "Ваша заявка:",
    codeNote: "Номер есть в сообщении, менеджер его увидит.",
    oneStep: "Остался один шаг: отправьте сообщение менеджеру.",
    callNote: "Менеджер свяжется по указанному номеру. Можно и самому написать ему в Telegram: ответы уже в сообщении.",
    tgBtn: "Написать в Telegram",
    tgNote: ["Откроется чат с ", ". Ваши ответы уже в сообщении, останется отправить его."],
    copy: "Скопировать текст",
    copied: "Скопировано. Вставьте в чат с @Portfolio_Menejer",
    nextTitle: "Что дальше",
    next: [
      "Нажмите «Написать в Telegram» и отправьте сообщение.",
      "Менеджер увидит код и ваши ответы и продолжит разговор.",
      "Если Telegram не открылся или текст не вставился: нажмите «Скопировать текст», откройте чат с @Portfolio_Menejer вручную и вставьте.",
    ],
    online: "Анкету можно заполнить онлайн, без поездки в офис.",
  },
};

const memSeen = new Set<string>();
function firstTime(key: string) {
  const k = `pcq:${key}`;
  try {
    if (sessionStorage.getItem(k)) return false;
    sessionStorage.setItem(k, "1");
    return true;
  } catch {
    if (memSeen.has(k)) return false;
    memSeen.add(k);
    return true;
  }
}

function formatPhone(d: string) {
  return [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(" ");
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
      <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function QuizForm({ lang, landing }: { lang: Lang; landing?: Landing }) {
  const s = L[lang];
  const note = DATA_NOTE[lang];
  const entry = landing ? landing.slug : "lp";
  const first = landing ? 2 : 1;
  const [step, setStep] = useState(first);
  const [ans, setAns] = useState({ q1: landing ? (goalBySlug(landing.slug)?.code ?? "") : "", q2: "", q3: "" });
  const [exited, setExited] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [channel, setChannel] = useState<"call" | "tg">("call");
  const [consent, setConsent] = useState(false);
  const [hp, setHp] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "ok">("idle");
  const [code, setCode] = useState("");
  const [creative, setCreative] = useState("");
  const [copied, setCopied] = useState(false);
  const [manual, setManual] = useState(false);
  const lock = useRef(0);
  const acked = useRef(false);
  const busy = useRef(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const manualRef = useRef<HTMLTextAreaElement>(null);
  const box = useRef<HTMLDivElement>(null);

  const goal = goalByCode(ans.q1);
  const cur = landing ?? (goal ? landingBySlug(goal.slug) : undefined);
  const residency = ans.q1 === "g_residency";
  const onQuestion = step <= 3;
  const onTerms = step === 4;
  const onContact = step === 5;
  const qKey = (["", "q1", "q2", "q3"] as const)[step];
  const qName: string = step === 3 && residency ? "employer" : QUESTION_ID[step as 1 | 2 | 3];
  const quizParams = (n: number, extra: Record<string, string> = {}) => ({ quiz: { step: String(n), ...extra, entry, lang } });
  const message = goal && ans.q2 && ans.q3 && code ? buildManagerMessage(lang, ans, code, creative) : "";

  useEffect(() => {
    const el = box.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
  }, [step, exited, state]);

  useEffect(() => {
    const once = (key: string, goalName: string, p: ReturnType<typeof quizParams>) => firstTime(`${entry}:${key}`) && track(goalName, p);
    if (state === "ok") return void once("final", "lp_view_final", quizParams(6));
    if (exited) return;
    if (onQuestion) {
      if (step === 2 && landing) once("answer1auto", "lp_answer_1", quizParams(1, { question: "goal", answer: ans.q1, auto: "1" }));
      once(`view${step}`, `lp_view_${step}`, quizParams(step, { question: qName }));
    } else if (onTerms) once("viewterms", "lp_view_terms", quizParams(4));
    else if (onContact) once("viewcontact", "lp_view_contact", quizParams(5));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, exited, state]);

  function go(to: number) {
    lock.current = Date.now() + 350;
    setStep(Math.max(first, Math.min(to, acked.current ? 5 : 4)));
  }

  function back() {
    track("lp_back", quizParams(step));
    go(step - 1);
  }

  function pick(v: string) {
    if (Date.now() < lock.current) return;
    const n = step;
    const next = { ...ans, [qKey]: v, ...(n === 1 && v !== ans.q1 ? { q3: "" } : {}) };
    setAns(next);
    visitParams(Object.fromEntries(Object.entries({ ...next, entry }).filter(([, x]) => x)));
    if (firstTime(`${entry}:answer${n}`)) track(`lp_answer_${n}`, quizParams(n, { question: qName, answer: v }));
    if (n === 1 && v === JOB.code) {
      track("lp_exit", quizParams(1, { question: "goal", answer: v }));
      lock.current = Date.now() + 350;
      setTimeout(() => setExited(true), 160);
      return;
    }
    lock.current = Date.now() + 510;
    setTimeout(() => go(n + 1), 160);
  }

  function leaveExit(all: boolean) {
    track("lp_back", quizParams(1));
    setExited(false);
    setAns(all ? { q1: "", q2: "", q3: "" } : { ...ans, q1: "" });
    setStep(1);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    if (busy.current || !acked.current || !goal || !cur) return;
    const bad = (msg: string, el: HTMLElement | null, reason?: string) => {
      setErr(msg);
      if (reason) track("lp_submit_error", quizParams(5, { reason }));
      el?.focus({ preventScroll: true });
      el?.scrollIntoView({ block: "center" });
    };
    if (!name.trim()) return bad(s.nameErr, nameRef.current, "name");
    if (phone.length !== 9) return bad(s.phoneErr, phoneRef.current, "phone");
    if (!consent) return bad(note.consentErr, consentRef.current, "consent");
    busy.current = true;
    setState("sending");
    let utm: Record<string, string> = {};
    let from = "";
    try {
      utm = JSON.parse(sessionStorage.getItem("utm") || "{}");
      from = sessionStorage.getItem("landing") || "";
    } catch {}
    const here = new URLSearchParams(location.search);
    for (const k of UTM_KEYS) if (!utm[k] && here.get(k)) utm[k] = here.get(k)!;

    const stamp = new Date().toLocaleString("ru-RU", { timeZone: "Asia/Tashkent" });
    const t3 = (residency ? EMPLOYER : STAGES).find((x) => x.code === ans.q3);
    const answers = [
      ...(cur.preset ?? []),
      { id: "interest", label: Q1_TITLE.ru, value: goal.t.ru },
      { id: "country", label: Q2_TITLE.ru, value: COUNTRIES.find((x) => x.code === ans.q2)?.t.ru ?? ans.q2 },
      { id: residency ? "employer" : "stage", label: (residency ? Q3_EMPLOYER_TITLE : Q3_TITLE).ru, value: t3?.t.ru ?? ans.q3 },
      { id: "contact_channel", label: "Как связаться", value: channel === "tg" ? "Telegram (на этом номере)" : "Звонок" },
      { id: "terms", label: "Экран «что делаем / чего не делаем»", value: "прочитал(а) и подтвердил(а) кнопкой" },
      { id: "consent", label: "Согласие на обработку персональных данных", value: `да, ${stamp} (Ташкент), политика от ${POLICY_REV}` },
    ];
    const r = await fetch("/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        funnel: cur.funnel,
        lang,
        name,
        phone: "998" + phone,
        telegram: "",
        website: hp,
        answers,
        comment: channel === "tg" ? "Просит написать в Telegram, а не звонить" : "",
        page: location.pathname + (from && from !== location.pathname ? ` (вход: ${from})` : ""),
        utm: Object.fromEntries(UTM_KEYS.map((k) => [k, utm[k] ?? ""])),
      }),
      signal: AbortSignal.timeout(20000),
    }).catch(() => null);
    busy.current = false;
    const j = r?.ok ? await r.json().catch(() => null) : null;
    if (r?.ok && typeof j?.code === "string" && j.code) {
      setCode(j.code);
      setCreative(utm.utm_content || utm.utm_campaign || "");
      setState("ok");
      const p = { funnel: cur.funnel, landing: cur.slug, campaign: utm.utm_campaign || "", channel, quiz_v: "2", entry };
      track("lp_lead", p);
      track(`lp_lead_${cur.slug}`, p);
    } else {
      setState("idle");
      const reason = !r ? "network" : r.status >= 500 || r.ok ? "server_5xx" : "server_4xx";
      track("lp_submit_error", quizParams(5, { reason }));
      setErr(!r ? s.fail : r.status === 422 ? s.fail422 : s.fail5xx);
    }
  }

  async function copy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(message);
      ok = true;
    } catch {
      setManual(true);
      try {
        const ta = document.createElement("textarea");
        ta.value = message;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;left:-9999px;top:0;font-size:16px";
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, message.length);
        ok = document.execCommand("copy");
        ta.remove();
      } catch {}
    }
    setCopied(ok);
    track("lp_copy_click", quizParams(6, { ok: ok ? "1" : "0" }));
  }

  useEffect(() => {
    const ta = manualRef.current;
    if (manual && ta) {
      ta.focus({ preventScroll: true });
      ta.select();
    }
  }, [manual]);

  const privacyHref = PRIVACY_PATH[lang];
  const q3Opts = residency ? EMPLOYER : STAGES;
  const opts =
    step === 1
      ? q1Options().map((g) => ({ code: g.code, t: g.t[lang] }))
      : step === 2
        ? COUNTRIES.map((c) => ({ code: c.code, t: c.t[lang] }))
        : q3Opts.map((c) => ({ code: c.code, t: c.t[lang] }));
  const qTitle = step === 1 ? Q1_TITLE[lang] : step === 2 ? Q2_TITLE[lang] : residency ? Q3_EMPLOYER_TITLE[lang] : Q3_TITLE[lang];
  const sel = onQuestion ? ans[qKey as "q1" | "q2" | "q3"] : "";
  const btn = "flex min-h-12 w-full items-center justify-center rounded-lg px-4 py-2 text-center text-[16px] font-semibold";

  return (
    <div ref={box} className="scroll-mt-20 overflow-hidden rounded-2xl bg-cream text-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between bg-ink px-5 py-3 text-white md:px-6">
        <span className="text-[14px] font-semibold text-white/85">{landing ? landing.eyebrow[lang] : "Portfolio Consulting"}</span>
        <span className="text-[13px] text-white/50">{s.time}</span>
      </div>

      <div className="px-5 pb-6 pt-5 md:px-6">
        {state === "ok" ? (
          <div role="status" data-step="final">
            <h2 className="text-[18px] font-bold leading-tight text-ink-2">
              {s.codeTitle}{" "}
              <span data-code className="tnum block select-all text-[36px] font-extrabold leading-tight tracking-[-0.02em] text-ink">
                № {displayCode(code)}
              </span>
            </h2>
            <p className="mt-2 text-[16px] leading-relaxed text-ink-2">{s.codeNote}</p>
            <p className="mt-1 text-[16px] font-semibold leading-relaxed">{s.oneStep}</p>
            {channel === "call" && <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{s.callNote}</p>}
            <a
              href={buildTelegramUrl(message)}
              target="_blank"
              rel="noopener"
              data-tg-link
              onClick={() => track("lp_tg_click", { quiz: { step: "6", lang } })}
              className={`${btn} mt-4 bg-emerald-deep text-white hover:bg-ink`}
            >
              {s.tgBtn}
            </a>
            <p className="mt-2 text-[14px] leading-snug text-ink-2">
              {s.tgNote[0]}
              <strong className="text-[18px] font-bold text-ink">{MANAGER_HANDLE}</strong>
              {s.tgNote[1]}
            </p>
            <button type="button" onClick={copy} data-copy className={`${btn} mt-4 border border-ink/20 bg-white text-ink hover:border-ink/50`}>
              {s.copy}
            </button>
            {copied && (
              <p role="status" className="mt-2 text-[14px] font-medium text-emerald-deep">
                {s.copied}
              </p>
            )}
            {manual && (
              <textarea
                ref={manualRef}
                readOnly
                value={message}
                rows={4}
                aria-label={s.copy}
                data-manual
                onFocus={(e) => e.currentTarget.select()}
                className="mt-2 w-full select-all rounded-lg border border-ink/20 bg-white p-3 text-[16px] leading-snug"
              />
            )}
            <div className="mt-5 rounded-xl border border-ink/12 bg-white/70 p-4">
              <p className="text-[16px] font-bold">{s.nextTitle}</p>
              <ol className="mt-2 grid list-decimal gap-1.5 pl-5 text-[15px] leading-snug text-ink">
                {s.next.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </div>
            <p className="mt-4 text-[14px] leading-snug text-ink-2">{s.online}</p>
          </div>
        ) : exited ? (
          <div data-step="exit">
            <h2 className="text-[22px] font-bold leading-snug tracking-[-0.015em]">{s.exitTitle}</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{s.exitText}</p>
            <button type="button" onClick={() => leaveExit(false)} className={`${btn} mt-5 border border-ink/20 bg-white text-ink hover:border-ink/50`}>
              {s.exitBack}
            </button>
            <button type="button" onClick={() => leaveExit(true)} className={`${btn} mt-2 bg-emerald-deep text-white hover:bg-ink`}>
              {s.exitVisa}
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between text-[13px] text-ink-3">
              <span>{onQuestion ? (lang === "ru" ? `${s.q} ${step} из 3` : `${s.q} ${step}/3`) : ""}</span>
              {step > first && (
                <button type="button" onClick={back} className="-my-3.5 flex min-h-12 items-center pl-6 text-[16px] text-ink-2 hover:text-ink">
                  ← {s.back}
                </button>
              )}
            </div>
            <div className="mt-2 flex gap-1" aria-hidden>
              {Array.from({ length: 3 }).map((_, k) => (
                <span key={k} className={`h-1 flex-1 rounded-full transition-colors ${k < step ? "bg-emerald" : "bg-ink/10"}`} />
              ))}
            </div>

            {onQuestion && (
              <fieldset key={step} className="mt-5 min-h-[28rem]" data-step={`q-${qName}`}>
                <legend className="text-[20px] font-bold leading-snug tracking-[-0.015em] md:text-[22px]">{qTitle}</legend>
                <div className="mt-4 grid gap-2">
                  {opts.map((op) => {
                    const on = sel === op.code;
                    return (
                      <button
                        key={op.code}
                        type="button"
                        aria-pressed={on}
                        data-code={op.code}
                        onClick={() => pick(op.code)}
                        className={`flex min-h-12 items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-[16px] leading-snug transition-colors duration-150 ${
                          on ? "border-ink bg-ink text-white" : "border-ink/15 bg-white/70 hover:border-ink/40 hover:bg-white"
                        }`}
                      >
                        <span className={`grid size-5 shrink-0 place-items-center rounded-full border ${on ? "border-emerald bg-emerald text-white" : "border-ink/25"}`}>{on && <Check />}</span>
                        {op.t}
                      </button>
                    );
                  })}
                </div>
                {step === 1 && <p className="mt-3 text-[14px] leading-snug text-ink-2">{Q1_NOTE[lang]}</p>}
              </fieldset>
            )}

            {onTerms && cur && (
              <div className="mt-5" data-step="terms">
                <h2 className="text-[18px] font-bold tracking-[-0.01em]">{cur.doTitle[lang]}</h2>
                <ul className="mt-2.5 grid gap-2">
                  {cur.dos[lang].map((x) => (
                    <li key={x} className="flex gap-2.5 text-[15px] leading-snug">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald text-white">
                        <Check />
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>
                <h2 className="mt-5 text-[18px] font-bold tracking-[-0.01em]">{cur.dontTitle[lang]}</h2>
                <ul className="mt-2.5 grid gap-2 rounded-xl border border-ink/15 bg-white/70 p-3.5">
                  {cur.donts[lang].map((x) => (
                    <li key={x} className="flex gap-2.5 text-[15px] font-medium leading-snug">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-ink text-[13px] font-bold leading-none text-white" aria-hidden>
                        ×
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => {
                    if (Date.now() < lock.current) return;
                    acked.current = true;
                    track("lp_terms_ack", quizParams(4));
                    go(5);
                  }}
                  className="mt-4 h-12 w-full rounded-lg bg-emerald-deep text-[16px] font-semibold text-white hover:bg-ink"
                >
                  {s.ack} →
                </button>
                <p className="mt-2 text-center text-[12.5px] leading-snug text-ink-3">{s.ackNote}</p>
              </div>
            )}

            {onContact && (
              <form onSubmit={submit} className="mt-5" noValidate data-step="contact">
                <h2 className="text-[20px] font-bold leading-snug tracking-[-0.015em] md:text-[22px]">{s.contactTitle}</h2>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-2">{cur?.promise[lang]}</p>
                <div className="mt-4 grid gap-2.5">
                  <input
                    ref={nameRef}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="given-name"
                    placeholder={s.name}
                    aria-label={s.name}
                    className="h-12 rounded-lg border border-ink/15 bg-white px-4 text-[16px] outline-none placeholder:text-ink-3 focus:border-ink"
                  />
                  <span className="flex h-12 items-center rounded-lg border border-ink/15 bg-white px-4 focus-within:border-ink">
                    <span className="mr-2 text-[16px] text-ink-3">+998</span>
                    <input
                      ref={phoneRef}
                      value={formatPhone(phone)}
                      onChange={(e) => {
                        let d = e.target.value.replace(/\D/g, "");
                        if (d.startsWith("998") && d.length >= 12) d = d.slice(3);
                        setPhone(d.slice(0, 9));
                      }}
                      inputMode="tel"
                      autoComplete="off"
                      placeholder="90 123 45 67"
                      aria-label={s.phone}
                      className="h-full min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-ink/25"
                    />
                  </span>
                  <div>
                    <p className="text-[13px] text-ink-3">{s.channel}</p>
                    <div role="radiogroup" aria-label={s.channel} className="mt-1.5 grid grid-cols-2 gap-2">
                      {(["call", "tg"] as const).map((c) => (
                        <button
                          key={c}
                          type="button"
                          role="radio"
                          aria-checked={channel === c}
                          onClick={() => setChannel(c)}
                          className={`h-12 rounded-lg border text-[15px] font-semibold transition-colors ${
                            channel === c ? "border-ink bg-ink text-white" : "border-ink/15 bg-white text-ink hover:border-ink/40"
                          }`}
                        >
                          {c === "call" ? s.call : s.tg}
                        </button>
                      ))}
                    </div>
                    {channel === "tg" && <p className="mt-1.5 text-[12.5px] text-ink-3">{s.tgHint}</p>}
                  </div>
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

                <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-lg border border-ink/15 bg-white/70 p-3">
                  <input
                    ref={consentRef}
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (e.target.checked) setErr(null);
                    }}
                    className="mt-0.5 size-6 shrink-0 accent-[#0b7a4a]"
                    data-consent
                  />
                  <span className="text-[13px] leading-[1.4] text-ink">
                    {note.consent[0]}
                    <a href={privacyHref} target="_blank" rel="noopener" className="font-semibold text-emerald-deep underline underline-offset-2">
                      {note.consent[1]}
                    </a>
                    {note.consent[2]}
                  </span>
                </label>
                <a href="#malumotlar" className="mt-1 inline-flex min-h-11 items-center text-[13.5px] font-semibold text-emerald-deep underline underline-offset-2">
                  {s.why}
                </a>

                {err && (
                  <p className="mt-2 text-[14px] font-medium text-red-700" role="alert">
                    {err}
                  </p>
                )}
                <button
                  disabled={state === "sending"}
                  className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-emerald-deep font-semibold text-white transition-colors hover:bg-ink disabled:opacity-60"
                >
                  {state === "sending" ? s.sending : s.submit}
                  <span aria-hidden>→</span>
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}
