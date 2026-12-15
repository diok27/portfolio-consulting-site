import type { Metadata } from "next";
import TouristVisa, { TOURIST_META } from "@/views/TouristVisa";
import { alternates } from "@/lib/seo";

const L = "ru";

export const metadata: Metadata = { ...TOURIST_META[L].shengen, alternates: alternates("/turistik-viza/shengen", L) };

export default function Page() {
  return <TouristVisa lang={L} page="shengen" />;
}
