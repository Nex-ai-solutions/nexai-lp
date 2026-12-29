import Link from "next/link";
import { ArrowRight, Cpu, Code2, TrendingUp, GraduationCap } from "lucide-react";
import { Solution } from "@/lib/data/solutions";

const icons: Record<string, typeof Cpu> = {
  "software-development": Code2,
  "ai-automation": Cpu,
  "digital-growth": TrendingUp,
  "stem-education": GraduationCap,
};

export function SolutionCard({
  solution,
  headingLevel: Heading = "h3",
}: {
  solution: Solution;
  headingLevel?: "h2" | "h3";
}) {
  const Icon = icons[solution.slug] ?? Code2;

  return (
    <Link
      href={`/solutions/${solution.slug}`}
      className="group flex h-full flex-col rounded-card border border-border bg-white tone-light p-8 shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover hover:border-primary/30"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/8 text-primary">
        <Icon size={24} strokeWidth={1.75} />
      </div>
      <Heading className="mt-5 text-lg font-semibold text-dark">{solution.shortName}</Heading>
      <p className="mt-2 text-sm text-text-secondary leading-relaxed">
        {solution.heroSubhead}
      </p>
      <ul className="mt-4 flex flex-col gap-1.5">
        {solution.services.slice(0, 3).map((s) => (
          <li key={s.name} className="text-sm text-dark/80">
            <span aria-hidden="true">· </span>
            {s.name}
          </li>
        ))}
      </ul>
      <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
        Explore
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
