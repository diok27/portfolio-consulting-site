import type { Metadata } from "next";
import Grantlar from "@/views/Grantlar";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Grantlar va full scholarship: chet elda bepul o‘qish",
  description: "Türkiye Bursları, El-yurt umidi, DAAD, GKS, MEXT, Chevening va universitet grantlari. Profilingiz qaysi grant uchun kuchli ekanini aniqlaymiz.",
  alternates: alternates("/grantlar", "uz"),
};

export default function Page() {
  return <Grantlar lang="uz" />;
}
