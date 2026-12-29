import type { MetadataRoute } from "next";
import { typePath } from "@/components/sections/ArticleCard";
import { industries } from "@/lib/data/industries";
import { projects } from "@/lib/data/projects";
import { articles, authors } from "@/lib/data/resources";
import { solutions } from "@/lib/data/solutions";
import { absoluteUrl } from "@/lib/seo";

const staticPaths = [
  "/",
  "/about",
  "/contact",
  "/solutions",
  "/industries",
  "/projects",
  "/resources",
  "/resources/blog",
  "/resources/guides",
  "/resources/case-studies",
  "/resources/news",
  "/privacy-policy",
  "/terms",
];

// lastModified is set only where the data holds a real date; Google ignores the field when it is unreliable.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...solutions.map((s) => `/solutions/${s.slug}`),
    ...industries.map((i) => `/industries/${i.slug}`),
    ...projects.map((p) => `/projects/${p.slug}`),
    ...authors.map((a) => `/resources/authors/${a.slug}`),
  ];

  return [
    ...paths.map((path) => ({ url: absoluteUrl(path) })),
    ...articles.map((article) => ({
      url: absoluteUrl(`/resources/${typePath(article.type)}/${article.slug}`),
      lastModified: article.date,
    })),
  ];
}
