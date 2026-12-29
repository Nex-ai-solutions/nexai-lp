import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/sections/ContactForm";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { Button } from "@/components/ui/Button";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { MouseGlow } from "@/components/ui/MouseGlow";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/data/site";
import { mailtoUrl, whatsappUrl } from "@/lib/contact";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Nex.ai in Malappuram, Kerala about software development, AI and automation, digital growth or STEM education. Send a message, email or WhatsApp us.",
  path: "/contact",
});

const faqs = [
  {
    question: "How quickly will I hear back?",
    answer:
      "We reply to every inquiry within one business day. For active client work, response times are typically same-day.",
  },
  {
    question: "How does pricing work?",
    answer:
      "We scope each engagement to the problem, not a fixed package — most projects are quoted as a fixed-fee build or a monthly retainer for ongoing automation and support. You'll get a clear estimate before any work starts.",
  },
  {
    question: "Is there a minimum project size?",
    answer:
      "We work with everything from a single automation workflow to multi-month platform builds. There's no hard minimum, but we're upfront if a project is too small for us to deliver well and will point you elsewhere if so.",
  },
  {
    question: "Do you work with startups, or only established businesses?",
    answer:
      "Both. We work with seed-stage startups needing an MVP as often as we work with established businesses automating existing operations.",
  },
  {
    question: "Can you sign an NDA before we share details?",
    answer:
      "Yes — we're happy to sign an NDA before any discovery call if your project requires it.",
  },
  {
    question: "Do you work with clients outside your local timezone?",
    answer:
      "Yes, we're a remote-first team serving clients worldwide and regularly work across timezones with asynchronous updates and scheduled calls.",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          faqJsonLd(faqs),
        ]}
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
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} dark />
          <RevealOnScroll>
            <div className="max-w-3xl mt-4">
              <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-xs font-bold tracking-widest uppercase text-white mb-4">
                Get In Touch
              </span>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight drop-shadow-md">
                Let&apos;s Build{" "}
                <span className="animate-text-shimmer bg-gradient-to-r from-primary via-warning to-primary bg-clip-text text-transparent">
                  Something Better
                </span>
              </h1>
              <p className="mt-5 text-lg md:text-xl text-white/70 leading-relaxed font-normal">
                Tell us what you&apos;re trying to solve, or skip straight to booking a call — whichever gets you moving faster.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Contact Form + Consultation Booking (Surface Grid Recessed Layer) */}
      <Section variant="surface" className="relative overflow-hidden">
        {/* Smooth Magenta Overlays */}
        <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[1000px] h-[800px] bg-[#ff0044]/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-[800px] h-[600px] bg-[#c70039]/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-start relative z-20">
          <RevealOnScroll>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-dark mb-6 flex items-center gap-3">
                Send Us a Message
              </h2>
              <ContactForm />
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={150}>
            <div className="h-full">
              <h2 className="text-2xl font-bold tracking-tight text-dark mb-6">
                Prefer to Just Talk?
              </h2>
              <div className="rounded-card border border-border bg-white p-8 md:p-10 shadow-card h-full flex flex-col justify-between">
                <div>
                  <p className="text-text-secondary leading-relaxed text-base">
                    If you&apos;d rather skip the form and talk through your project directly, email us or message us on WhatsApp and we&apos;ll find a time that works.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button href={mailtoUrl("Book a call")} size="lg" className="w-full sm:w-auto">
                      Email Us to Book a Call
                    </Button>
                    <Button
                      href={whatsappUrl("Hi Nex.ai, I'd like to talk about a project.")}
                      variant="secondary"
                      size="lg"
                      className="w-full sm:w-auto"
                    >
                      <MessageCircle size={18} aria-hidden="true" />
                      Chat on WhatsApp
                    </Button>
                  </div>
                </div>
                <div className="mt-10 pt-6 border-t border-border">
                  <p className="text-xs text-text-secondary leading-relaxed">
                    Calls typically run 20–30 minutes and are scoped to your project — no pressure, no sales script.
                  </p>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </Section>

      {/* FAQ (Dark Floating Layer) */}
      <Section variant="dark" className="relative overflow-hidden">
        {/* Animated Background Blobs */}
        <div
          className="absolute top-0 left-10 w-72 h-72 bg-[#ff0044]/15 rounded-full filter blur-3xl opacity-60 animate-blob pointer-events-none"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-0 right-10 w-72 h-72 bg-[#c70039]/15 rounded-full filter blur-3xl opacity-60 animate-blob pointer-events-none"
          style={{ animationDelay: "3s" }}
        ></div>

        {/* Grain Overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay z-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundSize: "150px 150px",
          }}
        />

        <MouseGlow />

        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-xs font-bold tracking-widest uppercase text-white mb-4">
              FAQ
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white drop-shadow-md">
              Frequently Asked{" "}
              <span className="animate-text-shimmer bg-gradient-to-r from-primary via-warning to-primary bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
          </div>
          <div className="max-w-3xl mx-auto relative z-10">
            <FAQAccordion faqs={faqs} dark />
          </div>
        </RevealOnScroll>
      </Section>

      {/* Location & Business Hours (Surface Grid Recessed Layer) */}
      <Section variant="surface" className="relative overflow-hidden">
        {/* Smooth Magenta Overlays */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#ff0044]/10 to-transparent -z-10 pointer-events-none"></div>

        <h2 className="sr-only">Location and contact details</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto relative z-20">
          <RevealOnScroll delay={0}>
            <div className="rounded-card border border-border bg-white p-6 md:p-8 shadow-card h-full flex flex-col justify-between hover:shadow-card-hover transition-all">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5">
                  <MapPin size={24} strokeWidth={2} />
                </div>
                <h3 className="font-bold text-lg text-dark">Where We Work</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed font-medium">
                  {site.address}
                </p>
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm font-medium text-dark underline underline-offset-4 hover:text-primary transition-colors"
                >
                  View on map
                </a>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={80}>
            <div className="rounded-card border border-border bg-white p-6 md:p-8 shadow-card h-full flex flex-col justify-between hover:shadow-card-hover transition-all">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5">
                  <Clock size={24} strokeWidth={2} />
                </div>
                <h3 className="font-bold text-lg text-dark">Business Hours</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed font-medium">
                  {site.workingHours}
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={160}>
            <div className="rounded-card border border-border bg-white p-6 md:p-8 shadow-card h-full flex flex-col justify-between hover:shadow-card-hover transition-all">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5">
                  <Mail size={24} strokeWidth={2} />
                </div>
                <h3 className="font-bold text-lg text-dark">Email</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed font-medium">
                  <a href={mailtoUrl()} className="break-words hover:text-primary transition-colors">
                    {site.email}
                  </a>
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={240}>
            <div className="rounded-card border border-border bg-white p-6 md:p-8 shadow-card h-full flex flex-col justify-between hover:shadow-card-hover transition-all">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5">
                  <Phone size={24} strokeWidth={2} />
                </div>
                <h3 className="font-bold text-lg text-dark">Phone</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed font-medium">
                  <a href={`tel:${site.phone}`} className="hover:text-primary transition-colors">
                    {site.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </Section>
    </>
  );
}
