import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetail } from "@/components/sections/ArticleDetail";
import { getArticle, getArticlesByType } from "@/lib/data/resources";

export function generateStaticParams() {
  return getArticlesByType("guide").map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || article.type !== "guide") return {};
  return {
    alternates: { canonical: `/resources/guides/${slug}` },
    title: article.title,
    description: article.excerpt,
  };
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || article.type !== "guide") notFound();

  return <ArticleDetail article={article} />;
}
