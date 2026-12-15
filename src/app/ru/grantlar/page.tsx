import type { Metadata } from "next";
import Grantlar from "@/views/Grantlar";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Гранты и full scholarship: бесплатная учёба за рубежом",
  description: "Türkiye Bursları, El-yurt umidi, DAAD, GKS, MEXT, Chevening и гранты вузов. Определим, для какого гранта силён ваш профиль.",
  alternates: alternates("/grantlar", "ru"),
};

export default function Page() {
  return <Grantlar lang="ru" />;
}
