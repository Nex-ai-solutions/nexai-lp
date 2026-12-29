import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { getArticlesByType } from "@/lib/data/resources";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Company News & Announcements",
  description:
    "Company announcements, program launches, and updates from Nex.ai Solutions LLP, including its STEM and healthcare technology work.",
  path: "/resources/news",
});

export default function NewsPage() {
  const articles = getArticlesByType("news");

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "News", path: "/resources/news" },
        ])}
      />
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
        <h2 className="sr-only">Latest news</h2>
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
