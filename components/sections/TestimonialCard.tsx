import { Quote } from "lucide-react";

export function TestimonialCard({
  quote,
  name,
  title,
  company,
}: {
  quote: string;
  name: string;
  title: string;
  company?: string;
}) {
  return (
    <figure className="rounded-card border border-border bg-white p-8 shadow-card h-full flex flex-col">
      <Quote size={28} strokeWidth={1.5} className="text-primary" />
      <blockquote className="mt-4 text-base leading-relaxed text-dark flex-1">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 text-sm">
        <div className="font-semibold text-dark">{name}</div>
        <div className="text-text-secondary">
          {title}
          {company ? `, ${company}` : ""}
        </div>
      </figcaption>
    </figure>
  );
}
