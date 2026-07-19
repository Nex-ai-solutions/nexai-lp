import { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { TestimonialCard } from "@/components/sections/TestimonialCard";
import { IndustryPillRow } from "@/components/sections/IndustryPill";
import { Badge } from "@/components/ui/Badge";
import { solutions, getSolution, process } from "@/lib/data/solutions";
import { getIndustry } from "@/lib/data/industries";
import { getProjectsBySolution } from "@/lib/data/projects";
import { testimonials } from "@/lib/data/site";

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
  return {
    title: solution.seoTitle,
    description: solution.seoDescription,
  };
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

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Solutions", href: "/solutions" },
          { label: solution.shortName },
        ]}
        eyebrow={solution.shortName}
        title={solution.heroHeadline}
        subtitle={solution.heroSubhead}
        primaryCta={{ label: "Book a Consultation", href: "/contact" }}
        visual={
          <div className="rounded-card bg-white border border-border aspect-[4/3] flex items-center justify-center">
            <span className="text-text-secondary text-sm">{solution.name} visual</span>
          </div>
        }
      />

      {/* Introduction */}
      <Section variant="light">
        <div className="max-w-3xl">
          {solution.intro.map((p) => (
            <p key={p} className="text-lg text-text-secondary leading-relaxed mb-4">
              {p}
            </p>
          ))}
        </div>
      </Section>

      {/* Business Problems We Solve */}
      <Section variant="surface">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10">
          Business Problems We Solve
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {solution.problems.map((p) => (
            <div key={p.title} className="rounded-card border border-border bg-white p-6 shadow-card">
              <h3 className="font-semibold text-dark">{p.title}</h3>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">{p.solution}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Services */}
      <Section variant="light">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10">Services</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solution.services.map((s) => (
            <div key={s.name} className="rounded-card border border-border bg-white p-6 shadow-card">
              <h3 className="font-semibold text-dark">{s.name}</h3>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Benefits */}
      <Section variant="surface">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10">Benefits</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {solution.benefits.map((b) => (
            <div key={b} className="flex items-start gap-3">
              <CheckCircle2 size={22} className="text-primary shrink-0 mt-0.5" strokeWidth={1.75} />
              <p className="text-dark">{b}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Industries */}
      {relatedIndustries.length > 0 && (
        <Section variant="light">
          <h2 className="text-3xl font-semibold tracking-tight text-dark mb-8 text-center">
            Industries We Apply This To
          </h2>
          <IndustryPillRow industries={relatedIndustries} />
        </Section>
      )}

      {/* Process */}
      <Section variant="surface">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-14">Our Process</h2>
        <ProcessSteps steps={process} />
      </Section>

      {/* Technologies */}
      <Section variant="light">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-8">Technologies</h2>
        <div className="flex flex-wrap gap-3">
          {solution.technologies.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
      </Section>

      {/* Case Studies */}
      {caseStudies.length > 0 && (
        <Section variant="surface">
          <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10">Case Studies</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {caseStudies.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Section>
      )}

      {/* Testimonials */}
      <Section variant="light">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10">What Clients Say</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.slice(0, 2).map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </Section>

      {/* FAQs */}
      <Section variant="surface">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10">
          Frequently Asked Questions
        </h2>
        <div className="max-w-3xl">
          <FAQAccordion faqs={solution.faqs} />
        </div>
      </Section>

      <CTASection headline={solution.ctaHeadline} primaryLabel={solution.ctaLabel} />
    </>
  );
}
