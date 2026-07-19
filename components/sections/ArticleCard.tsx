import Link from "next/link";
import { Article } from "@/lib/data/resources";
import { Badge } from "../ui/Badge";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/resources/${typePath(article.type)}/${article.slug}`}
      className="group block rounded-card border border-border bg-white overflow-hidden shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <div className="h-36 bg-surface-alt flex items-center justify-center">
        <span className="text-text-secondary text-xs uppercase tracking-wide">{article.category}</span>
      </div>
      <div className="p-6">
        <Badge>{article.type.replace("-", " ")}</Badge>
        <h3 className="mt-3 font-semibold text-dark leading-snug group-hover:text-primary transition-colors">
          {article.title}
        </h3>
        <p className="mt-2 text-sm text-text-secondary line-clamp-2">{article.excerpt}</p>
        <div className="mt-4 text-xs text-text-secondary">{article.readTime}</div>
      </div>
    </Link>
  );
}

export function typePath(type: Article["type"]) {
  if (type === "case-study") return "case-studies";
  if (type === "blog") return "blog";
  if (type === "guide") return "guides";
  return "news";
}
