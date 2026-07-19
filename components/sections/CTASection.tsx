import { Button } from "../ui/Button";
import { Section } from "../ui/Section";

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
    <Section variant={dark ? "dark" : "surface"}>
      <div className="text-center max-w-2xl mx-auto">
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
