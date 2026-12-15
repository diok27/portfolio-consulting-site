import type { Metadata } from "next";
import { BlogIndex } from "@/views/Blog";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Статьи: учёба за рубежом, гранты, IELTS/SAT и визы",
  description: "Практические гайды: гранты (Türkiye Bursları, El-yurt umidi, DAAD, GKS, MEXT), экзамены, мотивационные письма и визы.",
  alternates: alternates("/maqolalar", "ru"),
};

export default function Page() {
  return <BlogIndex lang="ru" />;
}
