import type { Metadata } from "next";
import { ArticleView } from "@/views/Blog";
import { ARTICLES, bySlug } from "@/lib/articles";
import { alternates, metaDesc, metaTitle } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: PageProps<"/ru/maqolalar/[slug]">): Promise<Metadata> {
  const a = bySlug((await params).slug);
  if (!a) return {};
  return {
    title: { absolute: metaTitle(a.ru.t) },
    description: metaDesc(a.ru.d),
    alternates: alternates(`/maqolalar/${a.slug}`, "ru"),
    openGraph: { type: "article", title: a.ru.t, description: metaDesc(a.ru.d), images: ["/opengraph-image"] },
  };
}

export default async function Page({ params }: PageProps<"/ru/maqolalar/[slug]">) {
  return <ArticleView lang="ru" slug={(await params).slug} />;
}
