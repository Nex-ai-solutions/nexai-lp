"use client";

import { Button } from "../ui/Button";
import { Section } from "../ui/Section";
import { MouseGlow } from "../ui/MouseGlow";

export function CTASection({
  headline,
  subtitle,
  primaryLabel = "Book a Consultation",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  dark = true,
}: {
  headline: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  dark?: boolean;
}) {
  return (
    <Section variant={dark ? "dark" : "surface"} className="relative overflow-hidden">
      {dark && (
        <>
          {/* Animated Background Blobs */}
          <div className="absolute top-0 -left-4 w-72 h-72 bg-[#ff0044]/20 rounded-full filter blur-3xl opacity-60 animate-blob mix-blend-screen pointer-events-none" style={{ animationDelay: "0s" }}></div>
          <div className="absolute bottom-0 -right-4 w-72 h-72 bg-[#c70039]/20 rounded-full filter blur-3xl opacity-60 animate-blob mix-blend-screen pointer-events-none" style={{ animationDelay: "2s" }}></div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-15 [background-image:radial-gradient(circle_at_50%_50%,#ff0044_0,transparent_50%)]"
          />

          {/* Grain Overlay */}
          <div 
            className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay"
            style={{ 
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              backgroundSize: "150px 150px"
            }}
          />
          <MouseGlow />
        </>
      )}
      <div className="text-center max-w-2xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">{headline}</h2>
        {subtitle && (
          <p className={`mt-4 text-lg ${dark ? "text-white/70" : "text-text-secondary"}`}>
            {subtitle}
          </p>
        )}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button href={primaryHref} variant={dark ? "onDark" : "primary"} size="lg">
            {primaryLabel}
          </Button>
          {secondaryLabel && secondaryHref && (
            <Button href={secondaryHref} variant="ghost" className={dark ? "text-white" : ""}>
              {secondaryLabel} →
            </Button>
          )}
        </div>
      </div>
    </Section>
  );
}
