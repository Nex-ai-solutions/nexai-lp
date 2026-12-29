import Link from "next/link";
import { Article, getAuthor, getRelatedArticles } from "@/lib/data/resources";
import { getProject } from "@/lib/data/projects";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { Section } from "@/components/ui/Section";
import { ArticleCard, typePath } from "@/components/sections/ArticleCard";
import { NewsletterForm } from "@/components/sections/NewsletterForm";

const typeLabels: Record<Article["type"], string> = {
  blog: "Blog",
  guide: "Guides",
  "case-study": "Case Studies",
  news: "News",
};

export function ArticleDetail({ article }: { article: Article }) {
  const author = getAuthor(article.authorSlug);
  const related = getRelatedArticles(article);
  const project = article.relatedProjectSlug ? getProject(article.relatedProjectSlug) : undefined;
  const formattedDate = new Date(article.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <>
      <article>
        <section className="border-b border-border bg-surface">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10 py-16 md:py-20">
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Resources", href: "/resources" },
                { label: typeLabels[article.type], href: `/resources/${typePath(article.type)}` },
                { label: article.title },
              ]}
            />
            <div className="max-w-2xl">
              <Badge tone="primary">{article.category}</Badge>
              <h1 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight text-dark leading-tight">
                {article.title}
              </h1>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-text-secondary">
                {author && (
                  <Link href={`/resources/authors/${author.slug}`} className="text-dark font-medium hover:text-primary transition-colors">
                    {author.name}
                  </Link>
                )}
                {author && <span aria-hidden="true">·</span>}
                {author && <span>{author.role}</span>}
                <span aria-hidden="true">·</span>
                <time dateTime={article.date}>{formattedDate}</time>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>
        </section>

        <Section variant="light">
          <div className="max-w-2xl mx-auto">
            <div>
              {article.content.map((paragraph, i) => (
                <p key={i} className="text-lg text-text-secondary leading-relaxed mb-6">
                  {paragraph}
                </p>
              ))}
            </div>

            {project && (
              <div className="mt-4 rounded-card border border-border bg-surface p-6">
                <p className="text-sm text-text-secondary">
                  Want the full breakdown of this engagement, including results and technologies used?
                </p>
                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-2 inline-block text-primary-text font-medium underline-offset-4 hover:underline"
                >
                  Read the full case study →
                </Link>
              </div>
            )}

            {author && (
              <div className="mt-12 rounded-card border border-border bg-surface p-6 flex flex-col sm:flex-row sm:items-start gap-4">
                <div aria-hidden="true" className="h-12 w-12 rounded-full bg-surface-alt flex items-center justify-center shrink-0 text-text-secondary text-sm font-medium">
                  {author.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="font-semibold text-dark">{author.name}</p>
                  <p className="text-sm text-text-secondary">{author.role}</p>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">{author.bio}</p>
                </div>
              </div>
            )}
          </div>
        </Section>

      </article>

      {related.length > 0 && (
        <Section variant="surface">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-dark mb-8">
            Related Articles
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </Section>
      )}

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
