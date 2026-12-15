import type { Metadata } from "next";
import Study from "@/views/Study";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Учёба за рубежом: вуз, грант и документы",
  description: "Поступление в зарубежные вузы из Узбекистана: анализ профиля, выбор вуза, гранты и scholarship, CV, мотивационное письмо и подача. Бесплатно оценим профиль.",
  alternates: alternates("/chet-elda-oqish", "ru"),
};

export default function Page() {
  return <Study lang="ru" />;
}
