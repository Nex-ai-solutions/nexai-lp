import { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { TestimonialCard } from "@/components/sections/TestimonialCard";
import { CTASection } from "@/components/sections/CTASection";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Badge } from "@/components/ui/Badge";
import { projects, getProject, Project } from "@/lib/data/projects";
import { process } from "@/lib/data/solutions";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
  };
}

function getRelatedProjects(project: Project): Project[] {
  const related = projects.filter(
    (p) =>
      p.slug !== project.slug &&
      (p.industrySlug === project.industrySlug || p.solutionSlug === project.solutionSlug)
  );
  const fallback = projects.filter(
    (p) => p.slug !== project.slug && !related.includes(p)
  );
  return [...related, ...fallback].slice(0, 3);
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const facts = [
    { label: "Client", value: project.client },
    { label: "Industry", value: project.industry },
    { label: "Services", value: project.solutionName },
    { label: "Timeline", value: project.timeline },
    { label: "Technologies", value: project.technologies.join(", ") },
  ];

  const relatedProjects = getRelatedProjects(project);

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.name },
        ]}
        eyebrow={project.industry}
        title={project.name}
        subtitle={project.summary}
        primaryCta={{ label: "Start Your Project", href: "/contact" }}
        visual={
          <div className="rounded-card bg-white border border-border aspect-[4/3] flex items-center justify-center">
            <span className="text-text-secondary text-sm">{project.client} visual</span>
          </div>
        }
      />

      {/* Overview */}
      <Section variant="light">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 rounded-card border border-border bg-white p-8 shadow-card">
          {facts.map((fact) => (
            <div key={fact.label}>
              <span className="block text-xs font-medium uppercase tracking-wide text-text-secondary mb-2">
                {fact.label}
              </span>
              <span className="text-dark font-medium leading-relaxed">{fact.value}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Client Challenge */}
      <Section variant="surface">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-8">The Challenge</h2>
        <p className="max-w-3xl text-lg text-text-secondary leading-relaxed">{project.challenge}</p>
      </Section>

      {/* Solution */}
      <Section variant="light">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-8">The Solution</h2>
        <p className="max-w-3xl text-lg text-text-secondary leading-relaxed">{project.solutionText}</p>
      </Section>

      {/* Development Process */}
      <Section variant="surface">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-14">Development Process</h2>
        <ProcessSteps steps={process} />
      </Section>

      {/* Technologies */}
      <Section variant="light">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-8">Technologies</h2>
        <div className="flex flex-wrap gap-3">
          {project.technologies.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
      </Section>

      {/* Screenshots */}
      <Section variant="surface">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10">Product Screenshots</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="aspect-video rounded-card bg-white border border-border flex items-center justify-center"
            >
              <span className="text-text-secondary text-sm">Product screenshot</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Results */}
      <Section variant="light">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10">Results</h2>
        <div className="grid gap-8 sm:grid-cols-3">
          {project.results.map((r) => (
            <div key={r.label} className="rounded-card border border-border bg-white p-8 shadow-card text-center">
              <div className="text-4xl font-semibold tracking-tight text-primary">{r.metric}</div>
              <p className="mt-3 text-sm text-text-secondary leading-relaxed">{r.label}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Client Testimonial */}
      <Section variant="surface">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10">Client Testimonial</h2>
        <div className="max-w-2xl">
          <TestimonialCard
            quote={project.testimonial.quote}
            name={project.testimonial.name}
            title={project.testimonial.title}
          />
        </div>
      </Section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <Section variant="light">
          <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10">Related Projects</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {relatedProjects.map((related) => (
              <ProjectCard key={related.slug} project={related} />
            ))}
          </div>
        </Section>
      )}

      <CTASection headline="Start Your Project" subtitle="Tell us what you're building — we'll show you how we'd approach it." />
    </>
  );
}
