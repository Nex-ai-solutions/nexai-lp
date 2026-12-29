import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { getArticlesByType } from "@/lib/data/resources";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog: AI, Automation & Software Insights",
  description:
    "Short, practical articles from the Nex.ai team on AI chatbots, business automation, custom software, and technology strategy.",
  path: "/resources/blog",
});

export default function BlogPage() {
  const articles = getArticlesByType("blog");

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Blog", path: "/resources/blog" },
        ])}
      />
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
        <h2 className="sr-only">All posts</h2>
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
