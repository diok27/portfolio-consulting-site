import type { Metadata } from "next";
import Study from "@/views/Study";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Chet elda o‘qish: universitet, grant va hujjatlar",
  description: "Chet el universitetlariga kirish: profil tahlili, universitet tanlash, grant va scholarship, CV, Motivation Letter va application. Profilni bepul baholaymiz.",
  alternates: alternates("/chet-elda-oqish", "uz"),
};

export default function Page() {
  return <Study lang="uz" />;
}
