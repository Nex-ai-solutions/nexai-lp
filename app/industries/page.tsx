import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { CTASection } from "@/components/sections/CTASection";
import { industries } from "@/lib/data/industries";

export const metadata: Metadata = {
  title: "Industries",
  description: "Technology solutions tailored for education, startups, small business, healthcare, retail, and construction.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Industries" }]}
        eyebrow="Industries"
        title="Technology built for the way your industry actually works"
        subtitle="Every industry has different constraints. Our solutions are shaped around yours."
      />
      <Section variant="light">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="group block rounded-card border border-border bg-white p-8 shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <h3 className="text-lg font-semibold text-dark">{industry.name}</h3>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">{industry.heroSubhead}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                Explore
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Section>
      <CTASection
        headline="Don't see your industry?"
        subtitle="We work across most sectors — tell us about your business and we'll tell you how we'd approach it."
      />
    </>
  );
}
