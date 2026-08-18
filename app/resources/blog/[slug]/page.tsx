import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetail } from "@/components/sections/ArticleDetail";
import { getArticle, getArticlesByType } from "@/lib/data/resources";

export function generateStaticParams() {
  return getArticlesByType("blog").map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || article.type !== "blog") return {};
  return {
    alternates: { canonical: `/resources/blog/${slug}` },
    title: article.title,
    description: article.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || article.type !== "blog") notFound();

  return <ArticleDetail article={article} />;
}
