import { ReactNode } from "react";
import { Breadcrumb } from "../ui/Breadcrumb";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";

export function PageHero({
  breadcrumb,
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  visual,
}: {
  breadcrumb?: { label: string; href?: string }[];
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  visual?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 py-16 md:py-24">
        {breadcrumb && <Breadcrumb items={breadcrumb} />}
        <div className={`grid gap-12 ${visual ? "lg:grid-cols-2 items-center" : ""}`}>
          <div className="animate-fade-up">
            {eyebrow && (
              <div className="mb-4">
                <Badge tone="primary">{eyebrow}</Badge>
              </div>
            )}
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-dark leading-tight">
              {title}
            </h1>
            <p className="mt-5 text-lg text-text-secondary max-w-xl leading-relaxed">
              {subtitle}
            </p>
            {(primaryCta || secondaryCta) && (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {primaryCta && <Button href={primaryCta.href}>{primaryCta.label}</Button>}
                {secondaryCta && (
                  <Button href={secondaryCta.href} variant="ghost">
                    {secondaryCta.label} →
                  </Button>
                )}
              </div>
            )}
          </div>
          {visual && <div className="animate-fade-up" style={{ animationDelay: "150ms" }}>{visual}</div>}
        </div>
      </div>
    </section>
  );
}
