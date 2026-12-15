import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "pc_admin";
const TTL = 7 * 24 * 3600 * 1000;

const key = () => `${process.env.ADMIN_SECRET ?? ""}:${process.env.ADMIN_PASSWORD ?? ""}`;
const sign = (v: string) => createHmac("sha256", key()).update(v).digest("base64url");

const same = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export const adminConfigured = () => Boolean(process.env.ADMIN_LOGIN && process.env.ADMIN_PASSWORD && process.env.ADMIN_SECRET);

export function checkCredentials(login: string, password: string) {
  if (!adminConfigured()) return false;
  const ok = [same(login, process.env.ADMIN_LOGIN!), same(password, process.env.ADMIN_PASSWORD!)];
  return ok[0] && ok[1];
}

export async function startSession() {
  const exp = String(Date.now() + TTL);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TTL / 1000,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/" });
}

export async function isAdmin() {
  if (!adminConfigured()) return false;
  const v = (await cookies()).get(COOKIE)?.value ?? "";
  const [exp, sig] = v.split(".");
  return Boolean(exp && sig && Number(exp) > Date.now() && same(sig, sign(exp)));
}

const fails = new Map<string, number[]>();
export function tooManyAttempts(ip: string) {
  const now = Date.now();
  const recent = (fails.get(ip) ?? []).filter((t) => now - t < 15 * 60 * 1000);
  fails.set(ip, recent);
  return recent.length >= 8;
}
export function noteFailure(ip: string) {
  fails.set(ip, [...(fails.get(ip) ?? []), Date.now()]);
}
