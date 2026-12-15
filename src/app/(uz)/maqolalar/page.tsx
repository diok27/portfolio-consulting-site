import type { Metadata } from "next";
import { BlogIndex } from "@/views/Blog";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Maqolalar: chet elda o‘qish, grantlar, IELTS/SAT va viza",
  description: "Grantlar (Türkiye Bursları, El-yurt umidi, DAAD, GKS, MEXT), imtihonlar, motivatsion xat va viza bo‘yicha amaliy qo‘llanmalar.",
  alternates: alternates("/maqolalar", "uz"),
};

export default function Page() {
  return <BlogIndex lang="uz" />;
}
