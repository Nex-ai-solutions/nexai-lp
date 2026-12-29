import type { Metadata } from "next";
import { site } from "@/lib/data/site";

export const ORGANIZATION_ID = `${site.url}/#organization`;
export const WEBSITE_ID = `${site.url}/#website`;

export function absoluteUrl(path: string) {
  return new URL(path, site.url).toString();
}

/**
 * Page metadata with matching canonical, Open Graph and Twitter values.
 * Next.js replaces (does not merge) a parent's openGraph object, so images are repeated here.
 * `title` goes through the root layout's "%s | Nex.ai" template unless `absoluteTitle` is set.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = "/assets/brand/og-preview.jpg",
  absoluteTitle = false,
  article,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  absoluteTitle?: boolean;
  article?: { publishedTime: string; authors?: string[] };
}): Metadata {
  const shared = { title, description };
  const images = [{ url: image, alt: title }];
  const base = { ...shared, url: path, siteName: site.name, locale: "en_IN", images };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: article ? { ...base, type: "article", ...article } : { ...base, type: "website" },
    twitter: { card: "summary_large_image", ...shared, images },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
