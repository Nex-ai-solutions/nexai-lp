import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/Section";
import { SolutionCard } from "@/components/sections/SolutionCard";
import { ArticleDetail } from "@/components/sections/ArticleDetail";
import { articleJsonLd, articleMetadata, getArticle, getArticlesByType } from "@/lib/data/resources";
import { solutions } from "@/lib/data/solutions";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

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
  return articleMetadata(article, `/resources/guides/${slug}`);
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || article.type !== "guide") notFound();

  const path = `/resources/guides/${slug}`;
  const solution = solutions.find((s) => s.shortName === article.category);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Guides", path: "/resources/guides" },
          { name: article.title, path },
        ])}
      />
      <JsonLd data={articleJsonLd(article, path)} />
      <ArticleDetail article={article} />
      {solution && (
        <Section variant="surface">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-dark mb-8">
            Related Solution
          </h2>
          <div className="max-w-xl">
            <SolutionCard solution={solution} />
          </div>
        </Section>
      )}
    </>
  );
}
