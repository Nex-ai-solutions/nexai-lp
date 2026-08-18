import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { getArticlesByType } from "@/lib/data/resources";

export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/case-studies',
  },
  title: "Case Studies",
  description:
    "Real client engagements, results, and technical breakdowns from Nex.ai's work in AI, automation, and software development.",
};

export default function CaseStudiesPage() {
  const articles = getArticlesByType("case-study");

  return (
    <>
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
