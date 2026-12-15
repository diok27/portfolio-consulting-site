export const YM_ID = 114778722;
export const YM_INIT = { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true };

type YmFn = ((...a: unknown[]) => void) & { a?: unknown[]; l?: number };
type W = { gtag?: (...a: unknown[]) => void; ym?: YmFn; __ymInit?: boolean };
export type Params = Record<string, string | Record<string, string>>;

function ym(w: W): YmFn | undefined {
  if (!YM_ID) return undefined;
  if (!w.ym) {
    const f: YmFn = function () {
      // eslint-disable-next-line prefer-rest-params
      (f.a = f.a || []).push(arguments);
    };
    f.l = Date.now();
    w.ym = f;
  }
  if (!w.__ymInit) {
    w.__ymInit = true;
    w.ym(YM_ID, "init", YM_INIT);
  }
  return w.ym;
}

const flat = (p: Params) => {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(p)) {
    if (typeof v === "string") out[k] = v;
    else for (const [k2, v2] of Object.entries(v)) out[`${k}_${k2}`] = v2;
  }
  return out;
};

export function track(name: string, params: Params = {}) {
  try {
    const w = window as unknown as W;
    w.gtag?.("event", name === "lp_lead" ? "generate_lead" : name, flat(params));
    ym(w)?.(YM_ID, "reachGoal", name, params);
  } catch {}
}

export function visitParams(quiz: Record<string, string>) {
  try {
    ym(window as unknown as W)?.(YM_ID, "params", { quiz });
  } catch {}
}
