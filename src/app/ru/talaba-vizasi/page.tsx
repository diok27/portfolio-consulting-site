import type { Metadata } from "next";
import StudentVisa from "@/views/StudentVisa";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Студенческая виза: F-1 в США, Великобритания, Германия, Канада",
  description: "Студенческая виза из Узбекистана: финансовые документы, анкета, подготовка к интервью и подача после отказа. Гайды по 10 странам.",
  alternates: alternates("/talaba-vizasi", "ru"),
};

export default function Page() {
  return <StudentVisa lang="ru" />;
}
