import type { Metadata } from "next";
import TouristVisa, { TOURIST_META } from "@/views/TouristVisa";
import { alternates } from "@/lib/seo";

const L = "uz";

export const metadata: Metadata = { ...TOURIST_META[L].hub, alternates: alternates("/turistik-viza", L) };

export default function Page() {
  return <TouristVisa lang={L} page="hub" />;
}
