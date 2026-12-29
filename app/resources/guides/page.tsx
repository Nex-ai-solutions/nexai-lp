import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { getArticlesByType } from "@/lib/data/resources";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Guides: AI Automation, Software & Robotics Labs",
  description:
    "How-to guides on starting with AI automation, choosing a software development partner, and setting up a school robotics lab.",
  path: "/resources/guides",
});

export default function GuidesPage() {
  const articles = getArticlesByType("guide");

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Guides", path: "/resources/guides" },
        ])}
      />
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
        <h2 className="sr-only">All guides</h2>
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
