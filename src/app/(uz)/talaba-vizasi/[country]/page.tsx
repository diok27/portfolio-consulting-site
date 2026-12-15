import type { Metadata } from "next";
import VisaCountry from "@/views/VisaCountry";
import { VISA_COUNTRIES, visaBySlug } from "@/content/visas";
import { alternates } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => VISA_COUNTRIES.map((v) => ({ country: v.slug }));

export async function generateMetadata({ params }: PageProps<"/talaba-vizasi/[country]">): Promise<Metadata> {
  const v = visaBySlug((await params).country);
  if (!v) return {};
  return {
    title: { absolute: v.uz.title },
    description: v.uz.desc,
    alternates: alternates(`/talaba-vizasi/${v.slug}`, "uz"),
    openGraph: { title: v.uz.title, description: v.uz.desc, images: ["/opengraph-image"] },
  };
}

export default async function Page({ params }: PageProps<"/talaba-vizasi/[country]">) {
  return <VisaCountry lang="uz" slug={(await params).country} />;
}
