import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Project } from "@/lib/data/projects";
import { Badge } from "../ui/Badge";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-card border border-border bg-white tone-light shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <div className="h-44 shrink-0 bg-white flex items-center justify-center relative overflow-hidden border-b border-border">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.client} logo`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 384px"
            className="object-contain p-6"
          />
        ) : (
          <>
            <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_30%,#000,transparent_35%)]" />
            <span className="text-dark/90 text-sm font-semibold tracking-wide relative">{project.client}</span>
          </>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge>{project.industry}</Badge>
          <Badge tone="primary">{project.solutionName}</Badge>
        </div>
        <h3 className="text-lg font-semibold text-dark leading-snug">{project.name}</h3>
        <p className="mt-2 text-sm text-text-secondary">{project.result}</p>
        <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          View Case Study
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
