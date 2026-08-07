import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Project } from "@/lib/data/projects";
import { Badge } from "../ui/Badge";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block overflow-hidden rounded-card border border-border bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <div className="h-44 bg-white flex items-center justify-center relative overflow-hidden border-b border-border">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.client} logo`}
            className="w-full h-full object-contain p-6"
          />
        ) : (
          <>
            <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_30%,#000,transparent_35%)]" />
            <span className="text-dark/90 text-sm font-semibold tracking-wide relative">{project.client} Logo Here</span>
          </>
        )}
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <Badge>{project.industry}</Badge>
          <Badge tone="primary">{project.solutionName}</Badge>
        </div>
        <h3 className="text-lg font-semibold text-dark leading-snug">{project.name}</h3>
        <p className="mt-2 text-sm text-text-secondary">{project.result}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          View Case Study
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
