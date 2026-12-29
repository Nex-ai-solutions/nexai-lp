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
  // Some clients are quoted by role only, with the company as the title.
  const attribution = company && company !== title ? `${title}, ${company}` : title;

  return (
    <figure className="rounded-card border border-border bg-white tone-light p-8 shadow-card h-full flex flex-col">
      <Quote size={28} strokeWidth={1.5} className="text-primary" aria-hidden="true" />
      <blockquote className="mt-4 text-base leading-relaxed text-dark flex-1">
        <p>&ldquo;{quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-6 text-sm">
        <div className="font-semibold text-dark">{name}</div>
        <div className="text-text-secondary">
          {attribution}
        </div>
      </figcaption>
    </figure>
  );
}
