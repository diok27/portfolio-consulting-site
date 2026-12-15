import type { Metadata } from "next";
import { ArticleView } from "@/views/Blog";
import { ARTICLES, bySlug } from "@/lib/articles";
import { alternates, metaDesc, metaTitle } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: PageProps<"/maqolalar/[slug]">): Promise<Metadata> {
  const a = bySlug((await params).slug);
  if (!a) return {};
  return {
    title: { absolute: metaTitle(a.uz.t) },
    description: metaDesc(a.uz.d),
    alternates: alternates(`/maqolalar/${a.slug}`, "uz"),
    openGraph: { type: "article", title: a.uz.t, description: metaDesc(a.uz.d), images: ["/opengraph-image"] },
  };
}

export default async function Page({ params }: PageProps<"/maqolalar/[slug]">) {
  return <ArticleView lang="uz" slug={(await params).slug} />;
}
