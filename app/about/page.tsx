import { Metadata } from "next";
import { Lightbulb, Globe, ShieldCheck, Wrench } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { CTASection } from "@/components/sections/CTASection";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/data/site";
import { authors } from "@/lib/data/resources";

export const metadata: Metadata = {
  title: "About",
  description:
    "Nex.ai bridges the gap between technology and real-world applications — building practical AI, automation, and software solutions, and STEM programs that make advanced technology accessible.",
};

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
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="About Nex.ai"
        title="Building the Technology Behind Tomorrow's Businesses"
        subtitle="We're a technology-driven team delivering practical AI, automation, and software — and making that same technology accessible to the next generation through STEM education."
      />

      {/* Story */}
      <Section variant="light">
        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          <RevealOnScroll>
            <p className="text-lg text-text-secondary leading-relaxed">
              Nex.ai started from a simple observation: the businesses and
              schools that most needed modern technology were often the ones
              least served by it. Enterprise-grade AI, automation, and
              robotics tooling existed — but the cost, complexity, and vendor
              overhead built around it kept it out of reach for growing
              companies, independent schools, and lean teams.
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={100}>
            <p className="text-lg text-text-secondary leading-relaxed">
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
            <p className="text-lg text-text-secondary leading-relaxed">
              That same principle — bridging the gap between technology and
              real-world application — still shapes every project we take on
              today, whether it&apos;s a computer-vision inventory system for
              a retail chain or a first robotics lab for a school just
              starting its STEM program.
            </p>
          </RevealOnScroll>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section variant="surface">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-card border border-border bg-white p-8 shadow-card">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
              Our Mission
            </h2>
            <p className="mt-4 text-xl text-dark leading-relaxed">
              To bridge the gap between technology and real-world
              applications by providing practical, innovative, and affordable
              digital solutions for everyone.
            </p>
          </div>
          <div className="rounded-card border border-border bg-white p-8 shadow-card">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
              Our Vision
            </h2>
            <p className="mt-4 text-xl text-dark leading-relaxed">
              To become a leading innovation-driven technology company
              delivering advanced AI, robotics, and automation solutions that
              empower education, businesses, and future generations.
            </p>
          </div>
        </div>
      </Section>

      {/* Timeline */}
      <Section variant="light">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-4 text-center">
          Our Journey
        </h2>
        <p className="text-text-secondary text-center max-w-xl mx-auto mb-14">
          Key milestones in how we&apos;ve grown from a small technical team
          into a cross-domain technology partner.
        </p>
        <div className="relative border-l-2 border-border pl-8 flex flex-col gap-12 max-w-2xl mx-auto">
          {milestones.map((milestone, i) => (
            <RevealOnScroll key={milestone.title} delay={i * 100} className="relative">
              <span
                className="absolute -left-[37px] top-1 h-3 w-3 rounded-full bg-primary ring-4 ring-bg"
                aria-hidden="true"
              />
              <h3 className="font-semibold text-dark">{milestone.title}</h3>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                {milestone.description}
              </p>
            </RevealOnScroll>
          ))}
        </div>
      </Section>

      {/* Values */}
      <Section variant="surface">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10 text-center">
          What We Value
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-card border border-border bg-white p-6 shadow-card"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/8 text-primary">
                <value.icon size={24} strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 font-semibold text-dark">{value.title}</h3>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section variant="light">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10 text-center">
          The Team
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {authors.map((author) => (
            <div
              key={author.slug}
              className="rounded-card border border-border bg-white p-6 shadow-card text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface-alt text-dark font-semibold text-lg">
                {initials(author.name)}
              </div>
              <h3 className="mt-4 font-semibold text-dark">{author.name}</h3>
              <p className="text-sm text-primary">{author.role}</p>
              <p className="mt-3 text-sm text-text-secondary leading-relaxed">
                {author.bio}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Careers */}
      <Section variant="surface" id="careers">
        <div className="rounded-card border border-border bg-white p-10 md:p-14 shadow-card text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-semibold tracking-tight text-dark">
            Join Our Team
          </h2>
          <p className="mt-4 text-text-secondary leading-relaxed">
            We don&apos;t have open roles listed here yet, but we&apos;re
            always glad to hear from engineers, AI practitioners, and
            educators who want to build practical technology. Send us a note
            with what you do and what you&apos;re looking for.
          </p>
          <div className="mt-8">
            <Button href={`mailto:${site.email}?subject=Career%20Interest%20at%20Nex.ai`}>
              Express Interest
            </Button>
          </div>
        </div>
      </Section>

      <CTASection
        headline="Let's build the technology behind your next chapter."
        subtitle="Tell us about your project — we'll follow up within one business day."
        primaryLabel="Work With Us"
      />
    </>
  );
}
