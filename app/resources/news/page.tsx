import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { getArticlesByType } from "@/lib/data/resources";

export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/news',
  },
  title: "News",
  description: "Company announcements and updates from Nex.ai.",
};

export default function NewsPage() {
  const articles = getArticlesByType("news");

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "News" },
        ]}
        eyebrow="News"
        title="What's new at Nex.ai"
        subtitle="Announcements, program launches, and updates from across the company."
      />

      <Section variant="light">
        {articles.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <p className="text-text-secondary">No news yet — check back soon.</p>
        )}
      </Section>
    </>
  );
}
