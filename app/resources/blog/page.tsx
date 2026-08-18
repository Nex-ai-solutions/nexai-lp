import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { getArticlesByType } from "@/lib/data/resources";

export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/blog',
  },
  title: "Blog",
  description:
    "Perspectives on AI, automation, software development, and STEM education from the Nex.ai team.",
};

export default function BlogPage() {
  const articles = getArticlesByType("blog");

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Blog" },
        ]}
        eyebrow="Blog"
        title="Ideas, perspectives, and lessons from the field"
        subtitle="Short, practical reads on AI, automation, software, and technology strategy — written by the people who build it."
      />

      <Section variant="light">
        {articles.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <p className="text-text-secondary">No blog posts yet — check back soon.</p>
        )}
      </Section>
    </>
  );
}
