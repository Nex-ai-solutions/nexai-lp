import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SolutionCard } from "@/components/sections/SolutionCard";
import { CTASection } from "@/components/sections/CTASection";
import { solutions } from "@/lib/data/solutions";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Software development, AI & automation, digital growth, and STEM education solutions from Nex.ai.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
        eyebrow="Solutions"
        title="Every system a modern business needs, under one roof"
        subtitle="Software, AI & automation, digital growth, and STEM education — scoped to your business and built to last."
      />
      <Section variant="light">
        <div className="grid gap-6 md:grid-cols-2">
          {solutions.map((solution) => (
            <SolutionCard key={solution.slug} solution={solution} />
          ))}
        </div>
      </Section>
      <CTASection
        headline="Not sure which solution fits your problem?"
        subtitle="Tell us what you're trying to solve — we'll point you to the right starting point."
      />
    </>
  );
}
