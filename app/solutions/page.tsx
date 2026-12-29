import { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { SolutionCard } from "@/components/sections/SolutionCard";
import { CTASection } from "@/components/sections/CTASection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { MouseGlow } from "@/components/ui/MouseGlow";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { solutions } from "@/lib/data/solutions";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Solutions: AI Automation, Software, Growth & STEM",
  description:
    "Explore Nex.ai solutions: custom software and apps, AI chatbots and automation, branding and digital marketing, and school robotics labs.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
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
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Solutions" }]} dark />
          <RevealOnScroll>
            <div className="max-w-3xl mt-4">
              <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-xs font-bold tracking-widest uppercase text-primary-light mb-4">
                Our Solutions
              </span>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight drop-shadow-md">
                Every system a modern business needs,{" "}
                <span className="animate-text-shimmer bg-gradient-to-r from-primary via-warning to-primary bg-clip-text text-transparent">
                  under one roof
                </span>
              </h1>
              <p className="mt-5 text-lg md:text-xl text-white/70 leading-relaxed font-normal">
                Software, AI & automation, digital growth, and STEM education — scoped to your business and built to last.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Solutions Grid (Surface Grid Recessed Layer) */}
      <Section variant="surface" className="relative overflow-hidden">
        {/* Smooth Magenta Overlays */}
        <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[1000px] h-[800px] bg-[#ff0044]/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-[800px] h-[600px] bg-[#c70039]/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

        <h2 className="sr-only">What we offer</h2>
        <div className="grid gap-8 md:grid-cols-2 relative z-10">
          {solutions.map((solution, i) => (
            <RevealOnScroll key={solution.slug} delay={i * 100}>
              <div className="h-full">
                <SolutionCard solution={solution} />
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Section>

      {/* CTA Section (Dark Glowing Layer) */}
      <CTASection
        headline="Not sure which solution fits your problem?"
        subtitle="Tell us what you're trying to solve — we'll point you to the right starting point."
      />
    </>
  );
}
