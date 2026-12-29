"use client";

import { useMemo, useState } from "react";
import { Project } from "@/lib/data/projects";
import { ProjectCard } from "./ProjectCard";

const ALL = "All";

function FilterRow({
  label,
  options,
  active,
  onChange,
}: {
  label: string;
  options: string[];
  active: string;
  onChange: (value: string) => void;
}) {
  return (
    <div role="group" aria-label={`Filter by ${label.toLowerCase()}`}>
      <span aria-hidden="true" className="block text-xs font-medium uppercase tracking-wide text-text-secondary mb-3">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {[ALL, ...options].map((option) => {
          const isActive = option === active;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(option)}
              className={`inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 border ${
                isActive
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-text-secondary border-border hover:border-dark hover:text-dark"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [solution, setSolution] = useState(ALL);
  const [industry, setIndustry] = useState(ALL);

  const solutionOptions = useMemo(
    () => Array.from(new Set(projects.map((p) => p.solutionName))),
    [projects]
  );
  const industryOptions = useMemo(
    () => Array.from(new Set(projects.map((p) => p.industry))),
    [projects]
  );

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (solution === ALL || p.solutionName === solution) &&
          (industry === ALL || p.industry === industry)
      ),
    [projects, solution, industry]
  );

  return (
    <div>
      <div className="grid gap-8 sm:grid-cols-2 mb-12">
        <FilterRow
          label="Solution"
          options={solutionOptions}
          active={solution}
          onChange={setSolution}
        />
        <FilterRow
          label="Industry"
          options={industryOptions}
          active={industry}
          onChange={setIndustry}
        />
      </div>

      <h2 className="sr-only">Project list</h2>
      <p role="status" className="sr-only">
        {`${filtered.length} of ${projects.length} projects shown`}
      </p>

      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <p className="text-text-secondary">No projects match those filters yet.</p>
      )}
    </div>
  );
}
