import type { Metadata } from "next";
import QuizEntry from "@/views/QuizEntry";

export const metadata: Metadata = {
  title: { absolute: "Viza va chet elda o‘qish: yo‘nalishni tanlang | Portfolio Consulting" },
  description: "3 ta savol: o‘qish va grant, talaba vizasi, turistik viza yoki ishlash huquqini beruvchi viza. Ish topib bermaymiz.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <QuizEntry lang="uz" />;
}
