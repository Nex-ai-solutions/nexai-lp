import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { TestimonialCard } from "@/components/sections/TestimonialCard";
import { industries, getIndustry } from "@/lib/data/industries";
import { getSolution } from "@/lib/data/solutions";
import { getProjectsByIndustry } from "@/lib/data/projects";
import { testimonials } from "@/lib/data/site";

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
  return { title: industry.seoTitle, description: industry.seoDescription };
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
  const testimonial = testimonials[industries.findIndex((i) => i.slug === industry.slug) % testimonials.length];

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.name },
        ]}
        eyebrow={industry.name}
        title={industry.heroHeadline}
        subtitle={industry.heroSubhead}
        primaryCta={{ label: industry.ctaLabel, href: "/contact" }}
        visual={
          <div className="rounded-card bg-white border border-border aspect-[4/3] flex items-center justify-center">
            <span className="text-text-secondary text-sm">{industry.name} visual</span>
          </div>
        }
      />

      {/* Industry Challenges */}
      <Section variant="light">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10">Industry Challenges</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {industry.challenges.map((c) => (
            <div key={c} className="rounded-card border border-border bg-white p-6 shadow-card">
              <p className="text-dark">{c}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How Nex.ai Solves Them */}
      <Section variant="surface">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10">How Nex.ai Solves Them</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {industry.howWeSolve.map((h) => (
            <div key={h} className="flex items-start gap-3">
              <ShieldCheck size={22} className="text-primary shrink-0 mt-0.5" strokeWidth={1.75} />
              <p className="text-dark">{h}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Relevant Services */}
      {relatedSolutions.length > 0 && (
        <Section variant="light">
          <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10">Relevant Services</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {relatedSolutions.map((s) => (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                className="group block rounded-card border border-border bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <h3 className="font-semibold text-dark">{s.shortName}</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">{s.heroSubhead}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Learn more
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <Section variant="surface">
          <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10">Related Projects</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {relatedProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Section>
      )}

      {/* Testimonial */}
      <Section variant="light">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10">What Clients Say</h2>
        <div className="max-w-2xl">
          <TestimonialCard {...testimonial} />
        </div>
      </Section>

      {/* FAQs */}
      <Section variant="surface">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10">
          Frequently Asked Questions
        </h2>
        <div className="max-w-3xl">
          <FAQAccordion faqs={industry.faqs} />
        </div>
      </Section>

      <CTASection headline={industry.ctaLabel} primaryLabel="Book a Consultation" />
    </>
  );
}
