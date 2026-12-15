import { SITE, href, type Lang } from "./i18n";

export function alternates(path: string, lang: Lang, only?: Lang) {
  const abs = (l: Lang) => SITE.url + (href(l, path) === "/" ? "" : href(l, path));
  if (only) return { canonical: abs(lang) };
  return {
    canonical: abs(lang),
    languages: { uz: abs("uz"), ru: abs("ru"), "x-default": abs("uz") },
  };
}

export function metaTitle(t: string, max = 70): string {
  if (t.length <= max) return t;
  let s = t.replace(/\s*\([^()]*\)/g, "").replace(/\s{2,}/g, " ").trim();
  if (s.length <= max) return s;
  const i = s.indexOf(": ");
  if (i > 0) {
    let tail = s.slice(i + 2);
    while ((s.slice(0, i + 2) + tail).length > max) {
      const j = Math.max(tail.lastIndexOf(", "), tail.lastIndexOf(" — "));
      if (j < 15) break;
      tail = tail.slice(0, j);
    }
    const r = s.slice(0, i + 2) + tail;
    if (r.length <= max && r.length >= 50) s = r;
  }
  return s;
}
export function metaDesc(d: string, max = 160): string {
  if (d.length <= max) return d;
  let cut = d.slice(0, max);
  const se = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
  if (se >= 90) return cut.slice(0, se + 1);
  cut = d.slice(0, max - 1);
  const op = cut.lastIndexOf("("), cl = cut.lastIndexOf(")");
  if (op > cl) cut = cut.slice(0, op);
  const c = cut.lastIndexOf(", ");
  if (c >= 100) return cut.slice(0, c).replace(/[\s:—–-]+$/, "") + ".";
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:—–-]+$/, "") + "…";
}
