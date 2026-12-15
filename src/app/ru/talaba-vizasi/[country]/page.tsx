import type { Metadata } from "next";
import VisaCountry from "@/views/VisaCountry";
import { VISA_COUNTRIES, visaBySlug } from "@/content/visas";
import { alternates } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => VISA_COUNTRIES.map((v) => ({ country: v.slug }));

export async function generateMetadata({ params }: PageProps<"/ru/talaba-vizasi/[country]">): Promise<Metadata> {
  const v = visaBySlug((await params).country);
  if (!v) return {};
  return {
    title: { absolute: v.ru.title },
    description: v.ru.desc,
    alternates: alternates(`/talaba-vizasi/${v.slug}`, "ru"),
    openGraph: { title: v.ru.title, description: v.ru.desc, images: ["/opengraph-image"] },
  };
}

export default async function Page({ params }: PageProps<"/ru/talaba-vizasi/[country]">) {
  return <VisaCountry lang="ru" slug={(await params).country} />;
}
