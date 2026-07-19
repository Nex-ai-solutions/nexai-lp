import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { StatCounter } from "@/components/sections/StatCounter";
import { SolutionCard } from "@/components/sections/SolutionCard";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { TestimonialCard } from "@/components/sections/TestimonialCard";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { IndustryPillRow } from "@/components/sections/IndustryPill";
import { CTASection } from "@/components/sections/CTASection";
import { solutions } from "@/lib/data/solutions";
import { projects } from "@/lib/data/projects";
import { industries } from "@/lib/data/industries";
import { articles } from "@/lib/data/resources";
import { stats, differentiators, testimonials, heroStats } from "@/lib/data/site";

export default function Home() {
  const featuredProjects = projects.slice(0, 3);
  const latestArticles = articles.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border animate-gradient-bg bg-gradient-to-br from-bg via-primary/5 to-surface min-h-[90vh] flex items-center">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/30 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob" style={{ animationDelay: "0s" }}></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-warning/30 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob" style={{ animationDelay: "2s" }}></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-primary-dark/30 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob" style={{ animationDelay: "4s" }}></div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(circle_at_15%_20%,var(--color-primary)_0,transparent_40%),radial-gradient(circle_at_85%_60%,var(--color-dark)_0,transparent_45%)]"
        />
        <div className="relative mx-auto max-w-[1200px] px-6 md:px-10 py-16 md:py-24 w-full z-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 animate-fade-up">
              <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-primary shadow-sm ring-1 ring-inset ring-primary/20 animate-pulse-glow">
                ✨ AI · Automation · Software · STEM
              </span>
              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] animate-text-shimmer bg-gradient-to-r from-primary via-primary-dark to-warning bg-clip-text text-transparent drop-shadow-sm">
                Building Intelligent Solutions for Modern Businesses & Education
              </h1>
              <p className="mt-6 text-lg text-dark/80 max-w-2xl leading-relaxed font-medium">
                We design custom software, AI automation, digital experiences, 
                and STEM programs that help businesses grow and prepare the next generation for tomorrow's technology.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button href="/contact" size="lg" className="shadow-lg transition-all duration-300 hover:opacity-90">
                  Book a Free Consultation
                </Button>
                <Button href="/solutions" variant="ghost" size="lg" className="group">
                  Explore Our Solutions <ArrowRight className="inline ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </Button>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6 max-w-lg animate-fade-up" style={{ animationDelay: "200ms" }}>
                {heroStats.map((s) => (
                  <div key={s.label} className="flex flex-col items-start justify-center">
                    <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-br from-dark to-primary-dark bg-clip-text text-transparent">{s.value}</div>
                    <div className="mt-1 text-xs font-medium uppercase tracking-wider text-text-secondary">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 animate-fade-up flex flex-col justify-center items-center relative py-8" style={{ animationDelay: "300ms" }}>
              <div 
                className="relative w-full max-w-lg lg:max-w-2xl animate-levitate"
                style={{ animation: "float-smooth 5.5s ease-in-out infinite" }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-warning/20 rounded-full blur-3xl -z-10"></div>
                <Image
                  src="/assets/images/hero-mockup.webp"
                  alt="Nex.ai Intelligent Solutions Mockup"
                  width={1000}
                  height={750}
                  priority
                  className="w-full h-auto object-contain mix-blend-multiply drop-shadow-2xl scale-110 lg:scale-125"
                />
              </div>

              {/* Dynamic Ground Shadow for Levitation Effect */}
              <div 
                className="w-3/4 h-6 bg-dark/30 rounded-[100%] blur-md animate-shadow-pulse mt-4 pointer-events-none"
                style={{ animation: "shadow-smooth 5.5s ease-in-out infinite" }}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <Section variant="light" className="relative">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <RevealOnScroll>
          <div className="relative grid gap-12 lg:grid-cols-2 items-center z-10">
            <div className="glass-panel p-8 md:p-10 rounded-3xl">
              <span className="text-sm font-bold tracking-widest uppercase text-primary">Who We Are</span>
              <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-dark leading-tight">
                AI Solutions partner built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-warning">real-world results</span>
              </h2>
              <p className="mt-5 text-dark/80 text-lg leading-relaxed">
                Nex.ai Solutions LLP is a technology-driven company delivering AI, robotics, automation, software
                development, and digital transformation. We help schools, institutions, startups, and
                businesses adopt modern technology through practical systems and customized solutions.
              </p>
              <p className="mt-4 text-dark/80 text-lg leading-relaxed">
                Our mission is to make advanced technology accessible, affordable, and impactful — for
                every business and institution we work with.
              </p>
              <Button href="/about" variant="ghost" className="mt-8 group">
                Learn more about us <ArrowRight className="inline ml-2 group-hover:translate-x-1 transition-transform" size={16} />
              </Button>
            </div>
            <div className="rounded-card bg-gradient-to-br from-surface to-border border border-white/50 aspect-[4/3] flex items-center justify-center shadow-xl relative overflow-hidden">
              <Image
                src="/assets/images/robotics-lab-setup.png"
                alt="Nex.ai Robotics Lab Setup & Workspace"
                width={800}
                height={600}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/30 via-transparent to-transparent opacity-50 pointer-events-none"></div>
            </div>
          </div>
        </RevealOnScroll>
      </Section>

      {/* Our Solutions */}
      <Section variant="surface" className="relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        <RevealOnScroll>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-xs font-bold tracking-widest uppercase text-primary mb-4">Our Solutions</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-dark">
              Everything your modern business needs to run on <span className="underline decoration-primary decoration-4 underline-offset-4">better technology</span>
            </h2>
          </div>
        </RevealOnScroll>
        <div className="grid gap-8 md:grid-cols-2 relative z-10">
          {solutions.map((solution, i) => (
            <RevealOnScroll key={solution.slug} delay={i * 80}>
              <div className="h-full">
                <SolutionCard solution={solution} />
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Section>

      {/* Why Choose Nex.ai */}
      <Section variant="dark" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
        <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-xs font-bold tracking-widest uppercase text-primary mb-4">Why Choose Nex.ai</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white drop-shadow-md">
            Delivery you can measure, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-warning">not just promises</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 relative z-10 glass-panel-dark p-8 rounded-3xl">
          {stats.map((stat) => (
            <StatCounter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} dark />
          ))}
        </div>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 relative z-10">
          {differentiators.map((d) => (
            <div key={d.title} className="glass-panel-dark p-8 rounded-2xl transition-all duration-300">
              <h3 className="font-bold text-xl text-white mb-4">{d.title}</h3>
              <p className="text-sm text-white/70 leading-relaxed font-medium">{d.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Featured Projects */}
      <Section variant="light" className="relative">
        <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent -z-10 pointer-events-none"></div>
        <RevealOnScroll>
          <div className="flex items-end justify-between mb-16 gap-4 flex-wrap relative z-10">
            <div className="max-w-2xl">
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-xs font-bold tracking-widest uppercase text-primary mb-4">Featured Projects</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-dark">
                Proof, not just promises
              </h2>
            </div>
            <Button href="/projects" variant="ghost" className="group">
              View all projects <ArrowRight size={18} className="inline ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </RevealOnScroll>
        <div className="grid gap-8 md:grid-cols-3 relative z-10">
          {featuredProjects.map((project, i) => (
            <RevealOnScroll key={project.slug} delay={i * 80}>
              <div className="h-full group">
                <ProjectCard project={project} />
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Section>

      {/* Industries We Serve */}
      <Section variant="surface" className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none"></div>
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-12 relative z-10">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-xs font-bold tracking-widest uppercase text-primary mb-4">Industries We Serve</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-dark">
              Built for the way your industry actually works
            </h2>
          </div>
          <div className="relative z-10">
            <IndustryPillRow industries={industries} />
          </div>
        </RevealOnScroll>
      </Section>

      {/* Testimonials */}
      <Section variant="light" className="relative overflow-hidden">
        <div className="absolute -left-40 top-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        <div className="absolute -right-40 bottom-20 w-96 h-96 bg-warning/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-xs font-bold tracking-widest uppercase text-primary mb-4">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-dark">
              Trusted by teams who needed it to <span className="italic text-primary">just work</span>
            </h2>
          </div>
        </RevealOnScroll>
        <div className="relative overflow-hidden flex w-full py-8 z-10" style={{ maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)' }}>
          <div className="animate-marquee gap-8 flex">
            {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
              <div key={`${t.name}-${i}`} className="w-[350px] md:w-[450px] shrink-0">
                <TestimonialCard {...t} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Latest Resources */}
      <Section variant="surface" className="relative">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#df1f4f0a_1px,transparent_1px),linear-gradient(to_bottom,#df1f4f0a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <RevealOnScroll>
          <div className="flex items-end justify-between mb-16 gap-4 flex-wrap relative z-10">
            <div className="max-w-2xl">
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-xs font-bold tracking-widest uppercase text-primary mb-4">Latest Resources</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-dark">
                Ideas worth borrowing
              </h2>
            </div>
            <Button href="/resources" variant="ghost" className="group bg-white shadow-sm border border-border">
              Visit Resources <ArrowRight size={18} className="inline ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </RevealOnScroll>
        <div className="grid gap-8 md:grid-cols-3 relative z-10">
          {latestArticles.map((article, i) => (
            <RevealOnScroll key={article.slug} delay={i * 80}>
              <div className="h-full">
                <ArticleCard article={article} />
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Section>

      <CTASection
        headline="Ready to build something better?"
        subtitle="Tell us what you're working on — we'll tell you how we'd approach it."
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
