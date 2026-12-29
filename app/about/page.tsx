import { Metadata } from "next";
import { Lightbulb, Globe, ShieldCheck, Wrench } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { CTASection } from "@/components/sections/CTASection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { MouseGlow } from "@/components/ui/MouseGlow";
import { Button } from "@/components/ui/Button";
import { authors } from "@/lib/data/resources";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us: AI, Software & Robotics Team in Kerala",
  description:
    "Nex.ai Solutions LLP is a Malappuram, Kerala technology company making AI, automation, custom software, and STEM education practical and affordable.",
  path: "/about",
});

const milestones = [
  {
    title: "Company Founded",
    description:
      "Nex.ai launched with a small cross-disciplinary team spanning software engineering, AI, and robotics, united around one goal: practical technology for real businesses.",
  },
  {
    title: "First Enterprise Engagement",
    description:
      "Delivered our first end-to-end automation platform for an operations-heavy client, proving out the model of one team owning strategy through long-term support.",
  },
  {
    title: "STEM Partnership Program Launched",
    description:
      "Began partnering with schools to bring robotics labs, Arduino and Raspberry Pi curricula, and project-based AI learning into classrooms.",
  },
  {
    title: "Expanded Into New Industries",
    description:
      "Grew our practice to serve compliance-conscious industries such as healthcare and retail with dedicated delivery playbooks.",
  },
];

const values = [
  {
    icon: Lightbulb,
    title: "Practical Innovation",
    description:
      "We build for real constraints — budget, timeline, and team size — not for a demo that never ships.",
  },
  {
    icon: Globe,
    title: "Accessibility",
    description:
      "Advanced technology should be within reach of schools and small businesses, not reserved for enterprises alone.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "We scope honestly, communicate early when something changes, and never oversell a solution we can't deliver.",
  },
  {
    icon: Wrench,
    title: "Craftsmanship",
    description:
      "Every system we ship is built to be understood, maintained, and extended — not just handed off.",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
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
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} dark />
          <RevealOnScroll>
            <div className="max-w-3xl mt-4">
              <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-xs font-bold tracking-widest uppercase text-primary-light mb-4">
                About Nex.ai
              </span>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight drop-shadow-md">
                Building the Technology Behind{" "}
                <span className="animate-text-shimmer bg-gradient-to-r from-primary via-warning to-primary bg-clip-text text-transparent">
                  Tomorrow&apos;s Businesses
                </span>
              </h1>
              <p className="mt-5 text-lg md:text-xl text-white/70 leading-relaxed font-normal">
                We&apos;re a technology-driven team delivering practical AI, automation, and software — and making that same technology accessible to the next generation through STEM education.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Story (Surface Grid Recessed Layer) */}
      <Section variant="surface" className="relative overflow-hidden">
        <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[1000px] h-[800px] bg-[#ff0044]/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        <div className="max-w-3xl mx-auto flex flex-col gap-6 relative z-10">
          <RevealOnScroll>
            <p className="text-lg md:text-xl font-medium text-dark/90 leading-relaxed">
              Nex.ai started from a simple observation: the businesses and
              schools that most needed modern technology were often the ones
              least served by it. Enterprise-grade AI, automation, and
              robotics tooling existed — but the cost, complexity, and vendor
              overhead built around it kept it out of reach for growing
              companies, independent schools, and lean teams.
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={100}>
            <p className="text-lg md:text-xl font-medium text-dark/90 leading-relaxed">
              We set out to close that gap. Our team brings together software
              engineers, AI practitioners, and STEM educators under one roof,
              with a shared belief that &ldquo;advanced&rdquo; and
              &ldquo;accessible&rdquo; don&apos;t have to be opposites. Rather
              than selling point solutions, we build systems — workflows
              automated end-to-end, custom software owned outright by the
              client, and learning programs that leave a school
              self-sufficient rather than dependent on us.
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={200}>
            <p className="text-lg md:text-xl font-medium text-dark/90 leading-relaxed">
              That same principle — bridging the gap between technology and
              real-world application — still shapes every project we take on
              today, whether it&apos;s a computer-vision inventory system for
              a retail chain or a first robotics lab for a school just
              starting its STEM program.
            </p>
          </RevealOnScroll>
        </div>
      </Section>

      {/* Mission & Vision (Dark Floating Layer) */}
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
          <div className="grid gap-6 md:grid-cols-2 relative z-20">
            <div className="glass-panel-dark p-10 rounded-3xl transition-all duration-300 hover:border-white/20">
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary-light">
                Our Mission
              </h2>
              <p className="mt-5 text-xl lg:text-2xl font-medium text-white leading-relaxed">
                To bridge the gap between technology and real-world
                applications by providing practical, innovative, and affordable
                digital solutions for everyone.
              </p>
            </div>
            <div className="glass-panel-dark p-10 rounded-3xl transition-all duration-300 hover:border-white/20">
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary-light">
                Our Vision
              </h2>
              <p className="mt-5 text-xl lg:text-2xl font-medium text-white leading-relaxed">
                To become a leading innovation-driven technology company
                delivering advanced AI, robotics, and automation solutions that
                empower education, businesses, and future generations.
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </Section>

      {/* Timeline (Surface Grid Recessed Layer) */}
      <Section variant="surface" className="relative overflow-hidden">
        <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-[800px] h-[600px] bg-[#c70039]/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        <RevealOnScroll>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-dark mb-4 text-center">
            Our Journey
          </h2>
          <p className="text-dark/70 text-center font-medium text-lg max-w-xl mx-auto mb-16">
            Key milestones in how we&apos;ve grown from a small technical team
            into a cross-domain technology partner.
          </p>
          <div className="relative border-l-2 border-primary/20 pl-8 flex flex-col gap-12 max-w-2xl mx-auto">
            {milestones.map((milestone, i) => (
              <RevealOnScroll key={milestone.title} delay={i * 100} className="relative">
                <span
                  className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full bg-primary ring-4 ring-white shadow-sm"
                  aria-hidden="true"
                />
                <h3 className="text-xl font-bold text-dark">{milestone.title}</h3>
                <p className="mt-3 text-base text-dark/80 font-medium leading-relaxed">
                  {milestone.description}
                </p>
              </RevealOnScroll>
            ))}
          </div>
        </RevealOnScroll>
      </Section>

      {/* Values (Dark Floating Layer) */}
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
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-14 text-center relative z-20">
            What We Value
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 relative z-20">
            {values.map((value, i) => (
              <RevealOnScroll key={value.title} delay={i * 80} className="h-full">
                <div
                  className="glass-panel-dark p-8 rounded-card h-full transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-primary-light border border-white/10 mb-6">
                    <value.icon size={26} strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-sm font-medium text-white/70 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </RevealOnScroll>
      </Section>

      {/* Team (Surface Grid Recessed Layer) - Hiding for now */}
      {false && (
        <Section variant="surface" className="relative overflow-hidden">
          <RevealOnScroll>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-dark mb-14 text-center">
              The Team
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {authors.map((author, i) => (
                <RevealOnScroll key={author.slug} delay={i * 80}>
                  <div
                    className="rounded-card border border-border bg-white p-8 shadow-card text-center hover:shadow-card-hover transition-all duration-300"
                  >
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-2xl mb-6">
                      {initials(author.name)}
                    </div>
                    <h3 className="text-xl font-bold text-dark">{author.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-primary uppercase tracking-wider">{author.role}</p>
                    <p className="mt-4 text-sm font-medium text-dark/70 leading-relaxed">
                      {author.bio}
                    </p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </RevealOnScroll>
        </Section>
      )}

      {/* Careers (linked from the footer as /about#careers) */}
      <Section id="careers" variant="surface">
        <RevealOnScroll>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-dark">Careers</h2>
            <p className="mt-4 text-lg text-dark/80 font-medium leading-relaxed">
              Interested in working with us on software, AI, or robotics education? Send us a short
              introduction and tell us what you&apos;d like to work on.
            </p>
            <Button href="/contact" variant="secondary" className="mt-8">
              Introduce Yourself
            </Button>
          </div>
        </RevealOnScroll>
      </Section>

      <CTASection
        headline="Let's build the technology behind your next chapter."
        subtitle="Tell us about your project — we'll follow up within one business day."
        primaryLabel="Work With Us"
      />
    </>
  );
}
