import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { TestimonialCard } from "@/components/sections/TestimonialCard";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { MouseGlow } from "@/components/ui/MouseGlow";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { Button } from "@/components/ui/Button";
import { industries, getIndustry } from "@/lib/data/industries";
import { getSolution } from "@/lib/data/solutions";
import { getProjectsByIndustry } from "@/lib/data/projects";
import { getGuidesForSolutions } from "@/lib/data/resources";
import { testimonials } from "@/lib/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return pageMetadata({
    title: industry.seoTitle,
    description: industry.seoDescription,
    path: `/industries/${slug}`,
  });
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const relatedSolutions = industry.relevantSolutions
    .map(getSolution)
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const relatedProjects = getProjectsByIndustry(industry.slug).slice(0, 3);
  const guides = getGuidesForSolutions(relatedSolutions.map((s) => s.shortName));
  const testimonial = testimonials[industries.findIndex((i) => i.slug === industry.slug) % testimonials.length];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: industry.name, path: `/industries/${industry.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(industry.faqs)} />
      {/* Hero (Dark Floating Top Layer) */}
      <section className="relative overflow-hidden border-b border-white/5 min-h-[50vh] flex items-center bg-[#0a0a0c] z-20 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] py-16 md:py-24">
        {/* Animated Background Blobs */}
        <div
          className="absolute top-0 -left-4 w-72 h-72 bg-[#ff0044]/30 rounded-full filter blur-3xl opacity-80 animate-blob mix-blend-screen pointer-events-none"
          style={{ animationDelay: "0s" }}
        ></div>
        <div
          className="absolute top-0 -right-4 w-72 h-72 bg-[#c70039]/30 rounded-full filter blur-3xl opacity-80 animate-blob mix-blend-screen pointer-events-none"
          style={{ animationDelay: "2s" }}
        ></div>

        {/* Grain Overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay z-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundSize: "150px 150px",
          }}
        />

        {/* Interactive Mouse Track Glow */}
        <MouseGlow />

        <div className="mx-auto max-w-[1200px] px-6 md:px-10 relative z-20 w-full">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Industries", href: "/industries" },
              { label: industry.name },
            ]}
            dark
          />
          <RevealOnScroll>
            <div className="max-w-3xl mt-4">
              <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-xs font-bold tracking-widest uppercase text-primary-light mb-4">
                {industry.name}
              </span>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight drop-shadow-md">
                {industry.heroHeadline}
              </h1>
              <p className="mt-5 text-lg md:text-xl text-white/70 leading-relaxed font-normal">
                {industry.heroSubhead}
              </p>
              <div className="mt-8">
                <Button href="/contact" size="lg">
                  {industry.ctaLabel}
                </Button>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Industry Challenges (Dark Floating Layer) */}
      <Section variant="dark" className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay z-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundSize: "150px 150px",
          }}
        />
        <MouseGlow />

        <RevealOnScroll>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-10 relative z-20">
            Industry Challenges
          </h2>
          <div className="grid gap-6 md:grid-cols-2 relative z-20">
            {industry.challenges.map((c) => (
              <div key={c} className="glass-panel-dark p-6 rounded-2xl transition-all duration-300 hover:border-white/20">
                <p className="text-white/90 text-base leading-relaxed font-medium">{c}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </Section>

      {/* How Nex.ai Solves Them (Surface Grid Recessed Layer) */}
      <Section variant="surface" className="relative overflow-hidden">
        <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[1000px] h-[800px] bg-[#ff0044]/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        <RevealOnScroll>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-dark mb-10">
            How Nex.ai Solves Them
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {industry.howWeSolve.map((h) => (
              <div key={h} className="rounded-card border border-border bg-white p-6 shadow-card flex items-start gap-4 hover:shadow-card-hover transition-all">
                <ShieldCheck size={24} className="text-primary shrink-0 mt-0.5" strokeWidth={2} />
                <p className="text-dark font-medium leading-relaxed">{h}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </Section>

      {/* Relevant Services (Dark Floating Layer) */}
      {relatedSolutions.length > 0 && (
        <Section variant="dark" className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay z-10"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              backgroundSize: "150px 150px",
            }}
          />
          <MouseGlow />

          <RevealOnScroll>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-10 relative z-20">
              Relevant Services
            </h2>
            <div className="grid gap-6 md:grid-cols-2 relative z-20">
              {relatedSolutions.map((s) => (
                <Link
                  key={s.slug}
                  href={`/solutions/${s.slug}`}
                  className="group block glass-panel-dark p-8 rounded-card transition-all duration-300 hover:border-white/30"
                >
                  <h3 className="text-xl font-bold text-white group-hover:text-primary-light transition-colors">{s.shortName}</h3>
                  <p className="mt-3 text-sm text-white/70 leading-relaxed font-medium">{s.heroSubhead}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary-light">
                    Learn more
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
                  </span>
                </Link>
              ))}
            </div>
          </RevealOnScroll>
        </Section>
      )}

      {/* Related Projects (Surface Grid Recessed Layer) */}
      {relatedProjects.length > 0 && (
        <Section variant="surface" className="relative overflow-hidden">
          <RevealOnScroll>
            <h2 className="text-3xl font-bold tracking-tight text-dark mb-10">Related Projects</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {relatedProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </RevealOnScroll>
        </Section>
      )}

      {/* Testimonial (Dark Floating Layer) */}
      <Section variant="dark" className="relative overflow-hidden">
        <MouseGlow />
        <RevealOnScroll>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-10 relative z-20">What Clients Say</h2>
          <div className="max-w-2xl relative z-20">
            <TestimonialCard {...testimonial} />
          </div>
        </RevealOnScroll>
      </Section>

      {/* FAQs (Surface Grid Recessed Layer) */}
      <Section variant="surface" className="relative overflow-hidden">
        <RevealOnScroll>
          <h2 className="text-3xl font-bold tracking-tight text-dark mb-10">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl">
            <FAQAccordion faqs={industry.faqs} />
          </div>
        </RevealOnScroll>
      </Section>

      {guides.length > 0 && (
        <Section variant="light">
          <h2 className="text-3xl font-bold tracking-tight text-dark mb-10">Related Guides</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </Section>
      )}

      <CTASection headline={industry.ctaLabel} primaryLabel="Book a Consultation" />
    </>
  );
}
