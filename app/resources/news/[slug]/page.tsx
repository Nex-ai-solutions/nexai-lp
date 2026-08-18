import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetail } from "@/components/sections/ArticleDetail";
import { getArticle, getArticlesByType } from "@/lib/data/resources";

export function generateStaticParams() {
  return getArticlesByType("news").map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || article.type !== "news") return {};
  return {
    alternates: { canonical: `/resources/news/${slug}` },
    title: article.title,
    description: article.excerpt,
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || article.type !== "news") notFound();

  return <ArticleDetail article={article} />;
}
