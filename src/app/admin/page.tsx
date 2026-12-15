import Link from "next/link";
import { adminConfigured, isAdmin } from "@/lib/adminAuth";
import { listLeads, type Lead } from "@/lib/leadStore";
import { login, logout, updateLead } from "./actions";

export const dynamic = "force-dynamic";

type SP = Promise<{ tab?: string; f?: string; q?: string; e?: string }>;

const FUNNEL = { admission: "🎓 Учёба / грант", visa: "🛂 Студ. виза", tourist: "✈️ Турвиза", residency: "🏠 Резидентство" } as const;

const fmt = (iso: string) =>
  new Intl.DateTimeFormat("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Tashkent" }).format(new Date(iso));

const phoneFmt = (p: string) => `+${p.slice(0, 3)} ${p.slice(3, 5)} ${p.slice(5, 8)} ${p.slice(8, 10)} ${p.slice(10)}`;

export default async function AdminPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  if (!(await isAdmin())) return <Login error={sp.e} configured={adminConfigured()} />;

  const tab = sp.tab === "deleted" ? "deleted" : "active";
  const f = sp.f && sp.f in FUNNEL ? (sp.f as keyof typeof FUNNEL) : "all";
  const q = (sp.q ?? "").trim().toLowerCase();
  const all = (await listLeads()).reverse();
  const live = all.filter((l) => !l.deleted);
  const fresh = live.filter((l) => l.status === "new").length;
  const leads = all.filter(
    (l) =>
      l.deleted === (tab === "deleted") &&
      (f === "all" || l.funnel === f) &&
      (!q || `${l.name} ${l.phone} ${l.telegram} ${l.comment}`.toLowerCase().includes(q.replace(/^\+/, ""))),
  );
  const link = (p: Record<string, string>) => {
    const u = new URLSearchParams({ ...(tab !== "active" && { tab }), ...(f !== "all" && { f }), ...(q && { q }), ...p });
    for (const [k, v] of [...u]) if (!v || (k === "tab" && v === "active") || (k === "f" && v === "all")) u.delete(k);
    return `/${u.size ? `?${u}` : ""}`;
  };

  return (
    <div>
      <header className="bg-night text-white">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-4 py-3.5">
          <p className="font-bold">
            Portfolio Consulting <span className="font-normal text-white/50">· заявки с сайта</span>
          </p>
          <form action={logout}>
            <button className="h-9 rounded-full px-4 text-[14px] text-white/70 hover:bg-white/10 hover:text-white">Выйти</button>
          </form>
        </div>
      </header>

      <main className="mx-auto max-w-[1180px] px-4 py-6 md:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-[28px] font-extrabold tracking-[-0.03em]">Заявки</h1>
            <p className="mt-1 text-[14px] text-ink-2">
              Всего {live.length} · новых <b className="text-emerald-deep">{fresh}</b>
            </p>
          </div>
          <form action="/" className="flex w-full gap-2 sm:w-auto">
            {tab !== "active" && <input type="hidden" name="tab" value={tab} />}
            {f !== "all" && <input type="hidden" name="f" value={f} />}
            <input
              name="q"
              defaultValue={sp.q}
              placeholder="Имя, телефон, Telegram"
              className="h-10 min-w-0 flex-1 rounded-full border border-line bg-white px-4 text-[14px] outline-none focus:border-ink sm:w-64"
            />
            <button className="h-10 rounded-full bg-ink px-4 text-[14px] font-semibold text-white">Найти</button>
          </form>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            ["active", "Активные"],
            ["deleted", "Удалённые"],
          ].map(([k, label]) => (
            <Pill key={k} href={link({ tab: k })} on={tab === k}>
              {label}
            </Pill>
          ))}
          <span className="mx-1 w-px self-stretch bg-line" />
          {[
            ["all", "Все"],
            ...Object.entries(FUNNEL),
          ].map(([k, label]) => (
            <Pill key={k} href={link({ f: k })} on={f === k}>
              {label}
            </Pill>
          ))}
        </div>

        {leads.length === 0 ? (
          <p className="mt-10 text-ink-2">{q ? "Ничего не найдено." : tab === "deleted" ? "Удалённых заявок нет." : "Заявок пока нет."}</p>
        ) : (
          <ul className="mt-5 grid gap-3">
            {leads.map((l) => (
              <Row key={l.id} l={l} deleted={tab === "deleted"} />
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

function Pill({ href, on, children }: { href: string; on: boolean; children: React.ReactNode }) {
  return (
    <Link href={href} className={`inline-flex h-9 items-center rounded-full px-4 text-[14px] font-semibold transition-colors ${on ? "bg-ink text-white" : "bg-white text-ink-2 hover:text-ink"}`}>
      {children}
    </Link>
  );
}

function Row({ l, deleted }: { l: Lead; deleted: boolean }) {
  const done = l.status === "processed";
  const tg = l.telegram.replace(/^@/, "");
  return (
    <li className={`rounded-2xl border border-line bg-white p-4 md:p-5 ${done ? "opacity-60" : ""}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-ink-3">
            <span>#{l.id}</span>
            <span>{fmt(l.createdAt)}</span>
            <span className="rounded-full bg-paper-2 px-2 py-0.5 font-semibold text-ink-2">{FUNNEL[l.funnel]}</span>
            <span className="uppercase">{l.lang}</span>
            {l.crm === false && <span className="font-semibold text-red-600">не дошла до CRM</span>}
          </p>
          <p className="mt-1.5 text-[18px] font-bold">{l.name}</p>
          <p className="mt-0.5 flex flex-wrap gap-x-4 text-[15px]">
            <a href={`tel:+${l.phone}`} className="font-semibold text-emerald-deep hover:underline">
              {phoneFmt(l.phone)}
            </a>
            {tg && (
              <a href={`https://t.me/${tg}`} target="_blank" rel="noopener" className="text-[#229ED9] hover:underline">
                @{tg}
              </a>
            )}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          {deleted ? (
            <Act id={l.id} op="restore" label="Вернуть" />
          ) : (
            <>
              <Act id={l.id} op={done ? "new" : "processed"} label={done ? "✓ Обработана" : "Новая → обработать"} strong={!done} />
              <Act id={l.id} op="delete" label="Удалить" />
            </>
          )}
        </div>
      </div>

      {l.answers.length > 0 && (
        <dl className="mt-3 grid gap-x-6 gap-y-1.5 border-t border-line pt-3 text-[14px] sm:grid-cols-2">
          {l.answers.map((a) => (
            <div key={a.id || a.label} className="flex gap-2">
              <dt className="shrink-0 text-ink-3">{a.label}:</dt>
              <dd className="font-semibold">{a.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {l.comment && <p className="mt-3 rounded-xl bg-paper-2 px-3 py-2 text-[14px]">💬 {l.comment}</p>}
      <p className="mt-3 text-[12.5px] text-ink-3">
        Страница: {l.page || "/"}
        {Object.keys(l.utm).length > 0 && <> · UTM: {Object.entries(l.utm).map(([k, v]) => `${k.replace("utm_", "")}=${v}`).join(" · ")}</>}
      </p>
    </li>
  );
}

function Act({ id, op, label, strong }: { id: number; op: string; label: string; strong?: boolean }) {
  return (
    <form action={updateLead}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="op" value={op} />
      <button
        className={`h-9 rounded-full px-4 text-[13.5px] font-semibold transition-colors ${
          strong ? "bg-emerald-deep text-white hover:bg-emerald" : op === "delete" ? "text-ink-3 hover:bg-red-50 hover:text-red-600" : "border border-line text-ink-2 hover:border-ink hover:text-ink"
        }`}
      >
        {label}
      </button>
    </form>
  );
}

function Login({ error, configured }: { error?: string; configured: boolean }) {
  return (
    <div className="grid min-h-dvh place-items-center px-4">
      <form action={login} className="w-full max-w-sm rounded-2xl border border-line bg-white p-8 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.25)]">
        <p className="text-center text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-3">Portfolio Consulting</p>
        <h1 className="mt-2 text-center text-[22px] font-extrabold">Вход в админку</h1>
        <div className="mt-6 grid gap-3">
          <input name="login" placeholder="Логин" autoComplete="username" required className="h-12 rounded-xl border border-line px-4 outline-none focus:border-ink" />
          <input name="password" type="password" placeholder="Пароль" autoComplete="current-password" required className="h-12 rounded-xl border border-line px-4 outline-none focus:border-ink" />
          {!configured && <p className="text-[14px] text-red-600">Вход не настроен: нет ADMIN_LOGIN / ADMIN_PASSWORD / ADMIN_SECRET в .env.</p>}
          {error === "1" && <p className="text-[14px] text-red-600">Неверный логин или пароль</p>}
          {error === "limit" && <p className="text-[14px] text-red-600">Слишком много попыток. Подождите 15 минут.</p>}
          <button className="h-12 rounded-xl bg-ink font-semibold text-white hover:bg-night">Войти</button>
        </div>
      </form>
    </div>
  );
}
