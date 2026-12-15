import type { Metadata } from "next";
import StudentVisa from "@/views/StudentVisa";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Talaba vizasi: AQSh F-1, Buyuk Britaniya, Germaniya, Kanada",
  description: "O‘zbekistondan talaba vizasi: moliyaviy hujjatlar, anketa, intervyuga tayyorgarlik va rad javobidan keyin qayta topshirish. 10 davlat bo‘yicha qo‘llanma.",
  alternates: alternates("/talaba-vizasi", "uz"),
};

export default function Page() {
  return <StudentVisa lang="uz" />;
}
