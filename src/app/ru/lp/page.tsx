import type { Metadata } from "next";
import QuizEntry from "@/views/QuizEntry";

export const metadata: Metadata = {
  title: { absolute: "Виза и учёба за рубежом: выберите направление | Portfolio Consulting" },
  description: "3 вопроса: учёба и грант, студенческая виза, туристическая виза или виза с правом работы. Работу не подбираем.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <QuizEntry lang="ru" />;
}
