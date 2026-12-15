import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QuizLanding from "@/views/QuizLanding";
import { LANDINGS, landingBySlug } from "@/content/landings";

const L = "ru";

export const dynamicParams = false;
export const generateStaticParams = () => LANDINGS.map((l) => ({ slug: l.slug }));

export async function generateMetadata({ params }: PageProps<"/ru/lp/[slug]">): Promise<Metadata> {
  const l = landingBySlug((await params).slug);
  if (!l) return {};
  return {
    title: { absolute: `${l.meta[L].title} | Portfolio Consulting` },
    description: l.meta[L].description,
    robots: { index: false, follow: false },
    openGraph: { title: l.meta[L].title, description: l.meta[L].description, images: ["/opengraph-image"] },
  };
}

export default async function Page({ params }: PageProps<"/ru/lp/[slug]">) {
  const l = landingBySlug((await params).slug);
  if (!l) notFound();
  return <QuizLanding lang={L} landing={l} />;
}
