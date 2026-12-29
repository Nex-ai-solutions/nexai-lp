import { industries } from "@/lib/data/industries";
import { projects } from "@/lib/data/projects";
import { solutions } from "@/lib/data/solutions";
import { HeaderNav } from "./HeaderNav";

// Pages that open with a dark hero. Everything else, 404 pages included, opens on a light background.
const darkPaths = [
  "/",
  "/about",
  "/contact",
  "/solutions",
  "/industries",
  "/projects",
  ...solutions.map((s) => `/solutions/${s.slug}`),
  ...industries.map((i) => `/industries/${i.slug}`),
  ...projects.map((p) => `/projects/${p.slug}`),
];

export function Header() {
  return <HeaderNav darkPaths={darkPaths} />;
}
