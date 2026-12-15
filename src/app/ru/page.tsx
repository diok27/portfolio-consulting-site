import type { Metadata } from "next";
import Home from "@/views/Home";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Учёба за рубежом, визы и ВНЖ — Portfolio Consulting" },
  description: "С 2009 года, 2500+ клиентов: учёба за рубежом и гранты, студенческая виза, визы в Шенген и США, резидентство. В Premium — 100% возврат при отказе в визе.",
  alternates: alternates("/", "ru"),
};

export default function Page() {
  return <Home lang="ru" />;
}
