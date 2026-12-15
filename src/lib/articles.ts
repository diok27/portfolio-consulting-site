import type { Lang } from "./i18n";
import { A1 } from "@/content/articles/a1";
import { A2 } from "@/content/articles/a2";
import { A3 } from "@/content/articles/a3";
import { A4 } from "@/content/articles/a4";
import { A5 } from "@/content/articles/a5";
import { A6 } from "@/content/articles/a6";
import { A7 } from "@/content/articles/a7";
import { A8 } from "@/content/articles/a8";
import { A9 } from "@/content/articles/a9";
import { A10 } from "@/content/articles/a10";
import { A11 } from "@/content/articles/a11";
import { A12 } from "@/content/articles/a12";
import { A13 } from "@/content/articles/a13";
import { A14 } from "@/content/articles/a14";
import { A15 } from "@/content/articles/a15";
import { A16 } from "@/content/articles/a16";
import { A17 } from "@/content/articles/a17";
import { A18 } from "@/content/articles/a18";
import { A19 } from "@/content/articles/a19";
import { A20 } from "@/content/articles/a20";
import { A21 } from "@/content/articles/a21";
import { A22 } from "@/content/articles/a22";
import { A23 } from "@/content/articles/a23";
import { A24 } from "@/content/articles/a24";
import { A25 } from "@/content/articles/a25";
import { A26 } from "@/content/articles/a26";
import { A27 } from "@/content/articles/a27";
import { A28 } from "@/content/articles/a28";
import { A29 } from "@/content/articles/a29";
import { A30 } from "@/content/articles/a30";
import { A31 } from "@/content/articles/a31";
import { A32 } from "@/content/articles/a32";
import { A33 } from "@/content/articles/a33";
import { A34 } from "@/content/articles/a34";
import { A35 } from "@/content/articles/a35";
import { A36 } from "@/content/articles/a36";
import { A37 } from "@/content/articles/a37";
import { A38 } from "@/content/articles/a38";
import { A39 } from "@/content/articles/a39";
import { A40 } from "@/content/articles/a40";
import { A41 } from "@/content/articles/a41";
import { A42 } from "@/content/articles/a42";
import { A43 } from "@/content/articles/a43";
import { A44 } from "@/content/articles/a44";
import { A45 } from "@/content/articles/a45";
import { A46 } from "@/content/articles/a46";
import { A47 } from "@/content/articles/a47";
import { GENERATED } from "@/content/generated";
import { LONG } from "@/content/long";
import { REMOVED } from "@/content/removed";

export type Cat = "grant" | "exam" | "docs" | "admission" | "visa" | "migration";

export type Article = {
  slug: string;
  cat: Cat;
  kw: string;
  vol: number;
  uz: { t: string; d: string; b: string };
  ru: { t: string; d: string; b: string };
  upd?: string;
  pub?: string;
  fn?: Funnel;
};

export type Funnel = "study" | "student" | "tourist" | "residency";

const OLD_FUNNEL: Record<string, Funnel> = {
  "premium-viza-xizmati": "student",
  "dubay-vizasi": "tourist",
  "shengen-viza": "tourist",
  "amerika-vizasi-b1-b2": "tourist",
  "bola-bilan-chet-elga": "tourist",
};

export function funnelOf(a: Article): Funnel {
  if (a.fn) return a.fn;
  if (a.cat === "visa") return "student";
  if (a.cat === "migration") return OLD_FUNNEL[a.slug] ?? "residency";
  return "study";
}

export const CATS: Record<Cat, Record<Lang, string>> = {
  grant: { uz: "Grantlar va scholarship", ru: "Гранты и стипендии" },
  admission: { uz: "Qabul va davlatlar", ru: "Поступление и страны" },
  exam: { uz: "Imtihonlar", ru: "Экзамены" },
  docs: { uz: "Hujjatlar", ru: "Документы" },
  visa: { uz: "Talaba vizasi", ru: "Студенческая виза" },
  migration: { uz: "Boshqa vizalar va rezidentlik", ru: "Другие визы и ВНЖ" },
};

const BASE: Article[] = [...A1, ...A2, ...A3, ...A4, ...A5, ...A6, ...A7, ...A8, ...A9, ...A10, ...A11, ...A12, ...A13, ...A14, ...A15, ...A16, ...A17, ...A18, ...A19, ...A20, ...A21, ...A22, ...A23, ...A24, ...A25, ...A26, ...A27, ...A28, ...A29, ...A30, ...A31, ...A32, ...A33, ...A34, ...A35, ...A36, ...A37, ...A38, ...A39, ...A40, ...A41, ...A42, ...A43, ...A44, ...A45, ...A46, ...A47, ...GENERATED];

export const ARTICLES: Article[] = BASE.filter((a) => !(a.slug in REMOVED)).map((a) => {
  const l = LONG[a.slug];
  return l ? { ...a, upd: l.upd, uz: { ...a.uz, ...l.uz }, ru: { ...a.ru, ...l.ru } } : a;
});

export const bySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);

const STOP = new Set(["va", "uchun", "qanday", "nima", "bilan", "chet", "elda", "xorijda", "oqish", "viza", "vizasi", "talaba", "universiteti", "universitet", "ga", "kirish", "2026", "2027", "hujjatlar", "qancha", "kerak", "turist", "turistik", "yangi", "bosqich", "namuna", "farqi"]);
const TOK = new Map(ARTICLES.map((a) => [a.slug, new Set(a.slug.split("-").filter((w) => w.length > 2 && !STOP.has(w)))]));
const BY_CAT = new Map<Cat, Article[]>();
for (const a of ARTICLES) BY_CAT.set(a.cat, [...(BY_CAT.get(a.cat) ?? []), a]);

export function related(a: Article, n = 6) {
  const mine = TOK.get(a.slug)!;
  const score = (x: Article) => {
    let s = 0;
    for (const w of TOK.get(x.slug)!) if (mine.has(w)) s += 3;
    return s + (x.cat === a.cat ? 1 : 0);
  };
  const top = ARTICLES.filter((x) => x.slug !== a.slug && score(x) >= 3)
    .map((x, i) => ({ x, s: score(x), i }))
    .sort((p, q) => q.s - p.s || p.i - q.i)
    .slice(0, 3)
    .map((r) => r.x);
  const ring = BY_CAT.get(a.cat)!;
  const p = ring.indexOf(a);
  const out = [...top];
  for (let k = 1; out.length < n && k < ring.length; k++) {
    const x = ring[(p + k) % ring.length];
    if (!out.includes(x)) out.push(x);
  }
  return out;
}
