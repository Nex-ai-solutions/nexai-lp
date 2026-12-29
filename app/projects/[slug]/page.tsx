import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/Section";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { TestimonialCard } from "@/components/sections/TestimonialCard";
import { CTASection } from "@/components/sections/CTASection";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { MouseGlow } from "@/components/ui/MouseGlow";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { Button } from "@/components/ui/Button";
import { projects, getProject, Project } from "@/lib/data/projects";
import { getIndustry } from "@/lib/data/industries";
import { getSolution, process } from "@/lib/data/solutions";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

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
  return pageMetadata({
    title: `${project.name} | ${project.client}`,
    description: `${project.summary} Result: ${project.result}.`,
    path: `/projects/${slug}`,
  });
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

  const facts: { label: string; value: string; href?: string }[] = [
    { label: "Client", value: project.client },
    {
      label: "Industry",
      value: project.industry,
      href: getIndustry(project.industrySlug) && `/industries/${project.industrySlug}`,
    },
    {
      label: "Services",
      value: project.solutionName,
      href: getSolution(project.solutionSlug) && `/solutions/${project.solutionSlug}`,
    },
    { label: "Timeline", value: project.timeline },
    { label: "Technologies", value: project.technologies.join(", ") },
  ];

  const relatedProjects = getRelatedProjects(project);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.name, path: `/projects/${project.slug}` },
        ])}
      />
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
              { label: "Projects", href: "/projects" },
              { label: project.name },
            ]}
            dark
          />
          <RevealOnScroll>
            <div className="max-w-3xl mt-4">
              <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-xs font-bold tracking-widest uppercase text-primary-light mb-4">
                {project.industry}
              </span>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight drop-shadow-md">
                {project.name}
              </h1>
              <p className="mt-5 text-lg md:text-xl text-white/70 leading-relaxed font-normal">
                {project.summary}
              </p>
              <div className="mt-8">
                <Button href="/contact" size="lg">
                  Start Your Project
                </Button>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Overview Facts (Dark Floating Layer) */}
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
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 glass-panel-dark p-8 rounded-card relative z-20">
            {facts.map((fact) => (
              <div key={fact.label}>
                <span className="block text-xs font-bold uppercase tracking-wider text-primary-light mb-2">
                  {fact.label}
                </span>
                {fact.href ? (
                  <Link
                    href={fact.href}
                    className="text-white font-medium text-sm leading-relaxed underline underline-offset-4 hover:text-primary-light transition-colors"
                  >
                    {fact.value}
                  </Link>
                ) : (
                  <span className="text-white font-medium text-sm leading-relaxed">{fact.value}</span>
                )}
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </Section>

      {/* Client Challenge (Surface Grid Recessed Layer) */}
      <Section variant="surface" className="relative overflow-hidden">
        <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[1000px] h-[800px] bg-[#ff0044]/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        <RevealOnScroll>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-dark mb-8">The Challenge</h2>
          <p className="max-w-3xl text-lg text-dark/80 leading-relaxed font-medium">{project.challenge}</p>
        </RevealOnScroll>
      </Section>

      {/* Solution (Dark Floating Layer) */}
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
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-8 relative z-20">The Solution</h2>
          <p className="max-w-3xl text-lg text-white/80 leading-relaxed font-medium relative z-20">{project.solutionText}</p>
        </RevealOnScroll>
      </Section>

      {/* Development Process (Surface Grid Recessed Layer) */}
      <Section variant="surface" className="relative overflow-hidden">
        <RevealOnScroll>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-dark mb-14">Development Process</h2>
          <ProcessSteps steps={process} />
        </RevealOnScroll>
      </Section>

      {/* Technologies (Dark Floating Layer) */}
      <Section variant="dark" className="relative overflow-hidden">
        <MouseGlow />
        <RevealOnScroll>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-8 relative z-20">Technologies</h2>
          <div className="flex flex-wrap gap-3 relative z-20">
            {project.technologies.map((t) => (
              <Badge key={t} tone="primary">{t}</Badge>
            ))}
          </div>
        </RevealOnScroll>
      </Section>

      {/* Screenshots (Surface Grid Recessed Layer) - Hiding for now */}
      {false && (
        <Section variant="surface" className="relative overflow-hidden">
          <RevealOnScroll>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-dark mb-10">Product Screenshots</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="aspect-video rounded-card bg-white border border-border flex items-center justify-center shadow-card hover:shadow-card-hover transition-all"
                >
                  <span className="text-text-secondary/50 font-medium">Image {n}</span>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </Section>
      )}

      {/* Results (Dark Floating Layer) */}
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
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-10 relative z-20">Impact & Results</h2>
          <div className="grid gap-8 sm:grid-cols-3 relative z-20">
            {project.results.map((r) => (
              <div key={r.label} className="glass-panel-dark p-8 rounded-card text-center transition-all duration-300 hover:border-white/20">
                <div className="text-4xl font-bold tracking-tight text-primary-light">{r.metric}</div>
                <p className="mt-3 text-sm text-white/70 leading-relaxed font-medium">{r.label}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </Section>

      {/* Client Testimonial (Surface Grid Recessed Layer) */}
      <Section variant="surface" className="relative overflow-hidden">
        <RevealOnScroll>
          <h2 className="text-3xl font-bold tracking-tight text-dark mb-10">Client Testimonial</h2>
          <div className="max-w-2xl">
            <TestimonialCard
              quote={project.testimonial.quote}
              name={project.testimonial.name}
              title={project.testimonial.title}
            />
          </div>
        </RevealOnScroll>
      </Section>

      {/* Related Projects (Dark Floating Layer) */}
      {relatedProjects.length > 0 && (
        <Section variant="dark" className="relative overflow-hidden">
          <MouseGlow />
          <RevealOnScroll>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-10 relative z-20">Related Projects</h2>
            <div className="grid gap-6 md:grid-cols-3 relative z-20">
              {relatedProjects.map((related) => (
                <ProjectCard key={related.slug} project={related} />
              ))}
            </div>
          </RevealOnScroll>
        </Section>
      )}

      <CTASection headline="Start Your Project" subtitle="Tell us what you're building — we'll show you how we'd approach it." />
    </>
  );
}
