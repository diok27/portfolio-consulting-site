import type { Metadata } from "next";
import Home from "@/views/Home";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Xorijda o‘qish, vizalar va rezidentlik — Portfolio Consulting" },
  description: "2009-yildan beri, 2500+ mijoz: xorijda o‘qish va grantlar, talaba vizasi, Shengen va AQSh vizalari, rezidentlik. Premium paketda rad bo‘lsa — 100% qaytarish.",
  alternates: alternates("/", "uz"),
};

export default function Page() {
  return <Home lang="uz" />;
}
