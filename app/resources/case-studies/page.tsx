import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { getArticlesByType } from "@/lib/data/resources";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Case Studies: AI Automation & Software Projects",
  description:
    "Read how Nex.ai approaches AI automation and software projects: the problem, the build, the rollout, and what changed afterwards.",
  path: "/resources/case-studies",
});

export default function CaseStudiesPage() {
  const articles = getArticlesByType("case-study");

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Case Studies", path: "/resources/case-studies" },
        ])}
      />
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Case Studies" },
        ]}
        eyebrow="Case Studies"
        title="Real engagements, measured results"
        subtitle="A closer look at the problems we've solved for clients — the approach, the build, and the numbers that followed."
      />

      <Section variant="light">
        <h2 className="sr-only">All case studies</h2>
        {articles.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <p className="text-text-secondary">No case studies published yet — check back soon.</p>
        )}
      </Section>
    </>
  );
}
