import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { CTASection } from "@/components/sections/CTASection";
import { projects } from "@/lib/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A portfolio of software, AI & automation, and digital growth work Nex.ai has delivered for startups, schools, and growing businesses.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        eyebrow="Projects"
        title="Delivered work, not just a pitch deck"
        subtitle="A portfolio of software, automation, and growth projects we've shipped for real clients — filter by solution or industry to find work like yours."
      />
      <Section variant="light">
        <ProjectsGrid projects={projects} />
      </Section>
      <CTASection
        headline="Have a project like this in mind?"
        subtitle="Tell us what you're building — we'll show you how we'd approach it."
      />
    </>
  );
}
