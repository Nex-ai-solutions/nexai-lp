import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { getArticlesByType } from "@/lib/data/resources";

export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/guides',
  },
  title: "Guides",
  description:
    "In-depth, practical guides on AI automation, software development, and STEM education from Nex.ai.",
};

export default function GuidesPage() {
  const articles = getArticlesByType("guide");

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Guides" },
        ]}
        eyebrow="Guides"
        title="Practical guides for making better technology decisions"
        subtitle="Deeper, how-to resources for founders, operators, and school leaders evaluating AI, software, and STEM programs."
      />

      <Section variant="light">
        {articles.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <p className="text-text-secondary">No guides published yet — check back soon.</p>
        )}
      </Section>
    </>
  );
}
