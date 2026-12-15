import { NextResponse } from "next/server";
import { SITE } from "@/lib/i18n";
import { addLead, patchLead } from "@/lib/leadStore";

const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

const clean = (v: unknown, n = 200) =>
  String(v ?? "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, n);

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: true });

  const name = clean(body.name, 80);
  const digits = clean(body.phone, 30).replace(/\D/g, "");
  const phone = digits.length === 9 ? "998" + digits : digits;
  if (!name || !/^998\d{9}$/.test(phone)) return NextResponse.json({ ok: false }, { status: 422 });

  const FUNNELS = { admission: "🎓 O‘qish / grant", visa: "🛂 Talaba vizasi", tourist: "✈️ Turistik viza", residency: "🏠 Viza va rezidentlik" } as const;
  const funnel = (typeof body.funnel === "string" && body.funnel in FUNNELS ? body.funnel : "admission") as keyof typeof FUNNELS;
  const answers = (Array.isArray(body.answers) ? body.answers : [])
    .slice(0, 20)
    .map((a) => (a && typeof a === "object" ? (a as Record<string, unknown>) : {}))
    .map((a) => ({ id: clean(a.id, 40), label: clean(a.label, 80), value: clean(a.value, 300) }))
    .filter((a) => a.label && a.value);
  const utmIn = (body.utm && typeof body.utm === "object" ? body.utm : {}) as Record<string, unknown>;
  const utm = UTM.map((k) => [k, clean(utmIn[k], 120)] as const).filter(([, v]) => v);

  const buildText = (code: string | null) => [
    `<b>${FUNNELS[funnel]}</b> — ${SITE.domain}`,
    code ? `Kod: <b>${code}</b>` : "",
    ``,
    `<b>${esc(name)}</b>`,
    `+${phone}`,
    clean(body.telegram, 40) ? `TG: ${esc(clean(body.telegram, 40))}` : "",
    ``,
    ...answers.map((a) => `• ${esc(a.label)}: <b>${esc(a.value)}</b>`),
    clean(body.comment, 1000) ? `\n💬 ${esc(clean(body.comment, 1000))}` : "",
    ``,
    `Sahifa: ${esc(clean(body.page) || "/")} · til: ${body.lang === "ru" ? "ru" : "uz"}`,
    utm.length ? `UTM: ${utm.map(([k, v]) => `${k.replace("utm_", "")}=${esc(v)}`).join(" · ")}` : "",
  ]
    .filter((l, i, arr) => l !== "" || arr[i - 1] !== "")
    .join("\n");

  const payload = {
    funnel, lang: body.lang === "ru" ? ("ru" as const) : ("uz" as const), name, phone, telegram: clean(body.telegram, 40),
    comment: clean(body.comment, 1000), answers, page: clean(body.page), utm: Object.fromEntries(utm),
  };
  const stored = await addLead({ ...payload, crm: null }).catch((e) => (console.error("[lead] не сохранилась в файл админки", e?.message), null));
  const crm = await sendToCrm(payload);
  const crmOk = crm === null ? null : crm.ok;
  const id = crm?.id ?? null;
  const code = id ? `PC-${id}` : stored ? `PC-S${stored.id}` : null;
  const text = buildText(code);
  const tgSend = sendToTelegram(text);
  const tgOk = stored ? null : await tgSend;
  if (stored && crmOk !== null) await patchLead(stored.id, { crm: crmOk }).catch(() => {});
  if (stored) return NextResponse.json({ ok: true, delivered: true, id, code });
  if (crmOk === null && tgOk === null) {
    console.log("[lead] ни CRM, ни Telegram не настроены, заявка только в логе:\n" + text);
    return NextResponse.json({ ok: true, delivered: false, id, code });
  }
  if (!crmOk && !tgOk) {
    console.error("[lead] заявка не дошла ни до CRM, ни до Telegram:\n" + text);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true, delivered: true, id, code });
}

async function sendToCrm(payload: Record<string, unknown>): Promise<{ ok: boolean; id: number | null } | null> {
  const url = process.env.CRM_INTAKE_URL;
  const token = process.env.CRM_INTAKE_TOKEN;
  if (!url || !token) return null;
  const r = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", "x-intake-token": token },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(4000),
  }).catch((e) => (console.error("[lead] CRM недоступна", e?.message), null));
  if (!r?.ok) console.error("[lead] CRM не приняла заявку", r?.status);
  const j = r?.ok ? await r.json().catch(() => null) : null;
  const id = Number.isInteger(j?.id) && j.id > 0 ? (j.id as number) : null;
  return { ok: Boolean(r?.ok), id };
}

async function sendToTelegram(text: string): Promise<boolean | null> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return null;
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text, parse_mode: "HTML", disable_web_page_preview: true }),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);
  if (!r?.ok) console.error("[lead] Telegram не принял заявку", r?.status);
  return Boolean(r?.ok);
}
