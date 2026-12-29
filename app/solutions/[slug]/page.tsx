import { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { TestimonialCard } from "@/components/sections/TestimonialCard";
import { IndustryPillRow } from "@/components/sections/IndustryPill";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { MouseGlow } from "@/components/ui/MouseGlow";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { Button } from "@/components/ui/Button";
import { solutions, getSolution, process } from "@/lib/data/solutions";
import { getIndustry } from "@/lib/data/industries";
import { getProjectsBySolution } from "@/lib/data/projects";
import { getGuidesForSolutions } from "@/lib/data/resources";
import { testimonials } from "@/lib/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { ORGANIZATION_ID, absoluteUrl, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return pageMetadata({
    title: solution.seoTitle,
    description: solution.seoDescription,
    path: `/solutions/${slug}`,
  });
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const relatedIndustries = solution.relatedIndustries
    .map(getIndustry)
    .filter((i): i is NonNullable<typeof i> => Boolean(i));
  const caseStudies = getProjectsBySolution(solution.slug).slice(0, 3);
  const guides = getGuidesForSolutions([solution.shortName]);
  const path = `/solutions/${solution.slug}`;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
          { name: solution.shortName, path: path },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${absoluteUrl(path)}#service`,
          name: solution.name,
          serviceType: solution.shortName,
          description: solution.seoDescription,
          url: absoluteUrl(path),
          provider: { "@id": ORGANIZATION_ID },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${solution.shortName} services`,
            itemListElement: solution.services.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.name, description: s.description },
            })),
          },
        }}
      />
      <JsonLd data={faqJsonLd(solution.faqs)} />
      {/* Hero (Dark Floating Top Layer) */}
      <section className="relative overflow-hidden border-b border-white/5 min-h-[55vh] flex items-center bg-[#0a0a0c] z-20 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] py-16 md:py-24">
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
              { label: "Solutions", href: "/solutions" },
              { label: solution.shortName },
            ]}
            dark
          />
          <RevealOnScroll>
            <div className="max-w-3xl mt-4">
              <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-xs font-bold tracking-widest uppercase text-primary-light mb-4">
                {solution.shortName}
              </span>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight drop-shadow-md">
                {solution.heroHeadline}
              </h1>
              <p className="mt-5 text-lg md:text-xl text-white/70 leading-relaxed font-normal">
                {solution.heroSubhead}
              </p>
              <div className="mt-8">
                <Button href="/contact" size="lg">
                  Book a Consultation
                </Button>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Introduction (Surface Grid Recessed Layer) */}
      <Section variant="surface" className="relative overflow-hidden">
        <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[1000px] h-[800px] bg-[#ff0044]/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        <RevealOnScroll>
          <div className="max-w-3xl">
            {solution.intro.map((p) => (
              <p key={p} className="text-lg text-dark/80 leading-relaxed mb-4 font-medium">
                {p}
              </p>
            ))}
          </div>
        </RevealOnScroll>
      </Section>

      {/* Business Problems We Solve (Dark Floating Layer) */}
      <Section variant="dark" className="relative overflow-hidden">
        <div
          className="absolute top-0 right-10 w-72 h-72 bg-[#ff0044]/15 rounded-full filter blur-3xl opacity-60 animate-blob pointer-events-none"
          style={{ animationDelay: "1s" }}
        ></div>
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
            Business Problems We Solve
          </h2>
          <div className="grid gap-6 md:grid-cols-2 relative z-20">
            {solution.problems.map((p) => (
              <div key={p.title} className="glass-panel-dark p-6 rounded-2xl transition-all duration-300 hover:border-white/20">
                <h3 className="font-bold text-xl text-white mb-3">{p.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed font-medium">{p.solution}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </Section>

      {/* Services (Surface Grid Recessed Layer) */}
      <Section variant="surface" className="relative overflow-hidden">
        <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-[800px] h-[600px] bg-[#c70039]/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        <RevealOnScroll>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-dark mb-10">Services</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {solution.services.map((s) => (
              <div key={s.name} className="rounded-card border border-border bg-white p-6 shadow-card hover:shadow-card-hover transition-all">
                <h3 className="font-semibold text-dark text-lg">{s.name}</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </Section>

      {/* Benefits (Dark Floating Layer) */}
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
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-10 relative z-20">Key Benefits</h2>
          <div className="grid gap-5 md:grid-cols-2 relative z-20">
            {solution.benefits.map((b) => (
              <div key={b} className="glass-panel-dark p-5 rounded-xl flex items-start gap-4">
                <CheckCircle2 size={24} className="text-primary-light shrink-0 mt-0.5" strokeWidth={2} />
                <p className="text-white font-medium text-base leading-relaxed">{b}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </Section>

      {/* Industries */}
      {relatedIndustries.length > 0 && (
        <Section variant="surface" className="relative overflow-hidden">
          <RevealOnScroll>
            <h2 className="text-3xl font-bold tracking-tight text-dark mb-8 text-center">
              Industries We Apply This To
            </h2>
            <IndustryPillRow industries={relatedIndustries} dark={false} />
          </RevealOnScroll>
        </Section>
      )}

      {/* Process (Dark Floating Layer) */}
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
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-14 relative z-20">Our Process</h2>
          <div className="relative z-20">
            <ProcessSteps steps={process} />
          </div>
        </RevealOnScroll>
      </Section>

      {/* Technologies (Surface Grid Recessed Layer) */}
      <Section variant="surface" className="relative overflow-hidden">
        <RevealOnScroll>
          <h2 className="text-3xl font-bold tracking-tight text-dark mb-8">Technologies</h2>
          <div className="flex flex-wrap gap-3">
            {solution.technologies.map((t) => (
              <Badge key={t} tone="primary">{t}</Badge>
            ))}
          </div>
        </RevealOnScroll>
      </Section>

      {/* Case Studies */}
      {caseStudies.length > 0 && (
        <Section variant="dark" className="relative overflow-hidden">
          <MouseGlow />
          <RevealOnScroll>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-10 relative z-20">Case Studies</h2>
            <div className="grid gap-6 md:grid-cols-3 relative z-20">
              {caseStudies.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </RevealOnScroll>
        </Section>
      )}

      {/* Testimonials */}
      <Section variant="surface" className="relative overflow-hidden">
        <RevealOnScroll>
          <h2 className="text-3xl font-bold tracking-tight text-dark mb-10">What Clients Say</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.slice(0, 2).map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </RevealOnScroll>
      </Section>

      {/* FAQs (Dark Floating Layer) */}
      <Section variant="dark" className="relative overflow-hidden">
        <MouseGlow />
        <RevealOnScroll>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-10 relative z-20">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl relative z-20">
            <FAQAccordion faqs={solution.faqs} dark />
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

      <CTASection headline={solution.ctaHeadline} primaryLabel={solution.ctaLabel} />
    </>
  );
}
