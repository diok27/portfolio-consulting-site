import type { Metadata } from "next";
import About, { ABOUT_META } from "@/views/About";
import { alternates } from "@/lib/seo";

const L = "ru";

export const metadata: Metadata = { ...ABOUT_META[L], alternates: alternates("/biz-haqimizda", L) };

export default function Page() {
  return <About lang={L} />;
}
