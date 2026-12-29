import { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { ArticleCard, typePath } from "@/components/sections/ArticleCard";
import { NewsletterForm } from "@/components/sections/NewsletterForm";
import { articles, getArticlesByType, getAuthor, ArticleType } from "@/lib/data/resources";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Guides & Articles on AI, Software & STEM",
  description:
    "Practical guides, blog posts, case studies, and news from Nex.ai on AI automation, choosing software partners, and school robotics labs.",
  path: "/resources",
});

const categories: { type: ArticleType; label: string; description: string }[] = [
  { type: "blog", label: "Blog", description: "Short, practical reads and perspectives." },
  { type: "guide", label: "Guides", description: "In-depth, how-to resources." },
  { type: "case-study", label: "Case Studies", description: "Real engagements and results." },
  { type: "news", label: "News", description: "Company announcements and updates." },
];

export default function ResourcesPage() {
  const featured = [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )[0];
  const featuredAuthor = featured ? getAuthor(featured.authorSlug) : undefined;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
        ])}
      />
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Resources" }]}
        eyebrow="Resources"
        title="Thinking, built from real engagements"
        subtitle="Guides, case studies, and news on AI, automation, software development, and STEM education — written by the team that does the work."
      />

      {featured && (
        <Section variant="light">
          <Link
            href={`/resources/${typePath(featured.type)}/${featured.slug}`}
            className="group grid gap-8 lg:grid-cols-2 items-center rounded-card border border-border bg-surface overflow-hidden shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover"
          >
            <div className="h-56 lg:h-full bg-surface-alt flex items-center justify-center">
              <span className="text-text-secondary text-xs uppercase tracking-wide">
                {featured.category}
              </span>
            </div>
            <div className="p-8 lg:pr-12">
              <Badge tone="primary">Featured · {featured.type.replace("-", " ")}</Badge>
              <h2 className="mt-4 text-2xl md:text-3xl font-semibold tracking-tight text-dark leading-snug group-hover:text-primary transition-colors">
                {featured.title}
              </h2>
              <p className="mt-3 text-text-secondary leading-relaxed">{featured.excerpt}</p>
              <div className="mt-5 text-sm text-text-secondary">
                {featuredAuthor && <span>{featuredAuthor.name} · </span>}
                {featured.readTime}
              </div>
            </div>
          </Link>
        </Section>
      )}

      {categories.map((cat, i) => {
        const items = getArticlesByType(cat.type).slice(0, 3);
        if (items.length === 0) return null;
        return (
          <Section key={cat.type} variant={i % 2 === 0 ? "surface" : "light"}>
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-dark">
                  {cat.label}
                </h2>
                <p className="mt-2 text-text-secondary">{cat.description}</p>
              </div>
              <Link
                href={`/resources/${typePath(cat.type)}`}
                className="hidden sm:inline-block text-sm font-medium text-primary hover:underline whitespace-nowrap"
              >
                View all {cat.label.toLowerCase()} →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
            <div className="mt-6 sm:hidden">
              <Link
                href={`/resources/${typePath(cat.type)}`}
                className="text-sm font-medium text-primary hover:underline"
              >
                View all {cat.label.toLowerCase()} →
              </Link>
            </div>
          </Section>
        );
      })}

      <Section variant="dark">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Stay ahead of the curve
          </h2>
          <p className="mt-3 text-white/70">
            Ask to join our list for guides, case studies, and product news by email.
          </p>
          <div className="mt-6 flex justify-center">
            <NewsletterForm dark />
          </div>
        </div>
      </Section>
    </>
  );
}
