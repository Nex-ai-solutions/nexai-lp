import { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/sections/ContactForm";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Nex.ai about software development, AI & automation, digital growth, or STEM education — or book a call directly.",
};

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
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact"
        title="Let's Build Something Together"
        subtitle="Tell us what you're trying to solve, or skip straight to booking a call — whichever gets you moving faster."
      />

      {/* Contact Form + Consultation Booking — two equally-weighted paths */}
      <Section variant="light">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-dark mb-6">
              Send Us a Message
            </h2>
            <ContactForm />
          </div>

          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-dark mb-6">
              Prefer to Just Talk?
            </h2>
            {/*
              Placeholder slot for a future Calendly / Cal.com scheduling
              embed. No scheduling tool is integrated yet, so this renders a
              simple card that routes interested visitors to email instead.
            */}
            <div className="rounded-card border border-border bg-white p-8 shadow-card h-full flex flex-col">
              <p className="text-text-secondary leading-relaxed">
                If you&apos;d rather skip the form and talk through your
                project directly, reach out and we&apos;ll find a time that
                works. A
                self-serve booking calendar is on the way — for now, email
                gets you the fastest response.
              </p>
              <div className="mt-8">
                <Button href={`mailto:${site.email}`} size="lg">
                  Email Us to Book a Call
                </Button>
              </div>
              <p className="mt-4 text-xs text-text-secondary">
                Calls typically run 20–30 minutes and are scoped to your
                project — no sales script.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section variant="surface">
        <h2 className="text-3xl font-semibold tracking-tight text-dark mb-10 text-center">
          Frequently Asked Questions
        </h2>
        <div className="max-w-3xl mx-auto">
          <FAQAccordion faqs={faqs} />
        </div>
      </Section>

      {/* Location & Business Hours */}
      <Section variant="light">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto">
          <div>
            <MapPin size={22} strokeWidth={1.75} className="text-primary" />
            <h3 className="mt-4 font-semibold text-dark">Where We Work</h3>
            <p className="mt-2 text-sm text-text-secondary leading-relaxed">
              {site.address}
            </p>
          </div>
          <div>
            <Clock size={22} strokeWidth={1.75} className="text-primary" />
            <h3 className="mt-4 font-semibold text-dark">Business Hours</h3>
            <p className="mt-2 text-sm text-text-secondary leading-relaxed">
              Monday–Friday, 9:00 AM–6:00 PM (UTC−5)
            </p>
          </div>
          <div>
            <Mail size={22} strokeWidth={1.75} className="text-primary" />
            <h3 className="mt-4 font-semibold text-dark">Email</h3>
            <p className="mt-2 text-sm text-text-secondary leading-relaxed">
              <a href={`mailto:${site.email}`} className="hover:text-dark transition-colors">
                {site.email}
              </a>
            </p>
          </div>
          <div>
            <Phone size={22} strokeWidth={1.75} className="text-primary" />
            <h3 className="mt-4 font-semibold text-dark">Phone</h3>
            <p className="mt-2 text-sm text-text-secondary leading-relaxed">
              <a href={`tel:${site.phone}`} className="hover:text-dark transition-colors">
                {site.phone}
              </a>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
