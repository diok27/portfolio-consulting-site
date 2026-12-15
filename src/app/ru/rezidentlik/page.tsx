import type { Metadata } from "next";
import Residency, { RESIDENCY_META } from "@/views/Residency";
import { alternates } from "@/lib/seo";

const L = "ru";

export const metadata: Metadata = { ...RESIDENCY_META[L], alternates: alternates("/rezidentlik", L) };

export default function Page() {
  return <Residency lang={L} />;
}
