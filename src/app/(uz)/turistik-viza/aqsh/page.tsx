import type { Metadata } from "next";
import TouristVisa, { TOURIST_META } from "@/views/TouristVisa";
import { alternates } from "@/lib/seo";

const L = "uz";

export const metadata: Metadata = { ...TOURIST_META[L].aqsh, alternates: alternates("/turistik-viza/aqsh", L) };

export default function Page() {
  return <TouristVisa lang={L} page="aqsh" />;
}
