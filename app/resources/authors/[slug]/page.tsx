import { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { authors, getAuthor, getArticlesByAuthor } from "@/lib/data/resources";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return authors.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthor(slug);
  if (!author) return {};
  return pageMetadata({
    title: `${author.name}, ${author.role}`,
    description: `${author.bio} Read articles by ${author.name}.`,
    path: `/resources/authors/${slug}`,
  });
}

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = getAuthor(slug);
  if (!author) notFound();

  const articles = getArticlesByAuthor(author.slug);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: author.name, path: `/resources/authors/${author.slug}` },
        ])}
      />
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: author.name },
        ]}
        eyebrow={author.role}
        title={author.name}
        subtitle={author.bio}
      />

      <Section variant="light">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-dark mb-8">
          Articles by {author.name}
        </h2>
        {articles.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <p className="text-text-secondary">No articles published yet.</p>
        )}
      </Section>
    </>
  );
}
