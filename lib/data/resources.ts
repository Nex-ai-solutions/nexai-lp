import type { Metadata } from "next";
import { site } from "./site";
import { ORGANIZATION_ID, absoluteUrl, pageMetadata } from "@/lib/seo";

export type ArticleType = "blog" | "guide" | "case-study" | "news";

export type Author = {
  slug: string;
  name: string;
  role: string;
  bio: string;
};

export const authors: Author[] = [
  {
    slug: "sana-farooqi",
    name: "Sana Farooqi",
    role: "Head of AI Engineering",
    bio: "Sana leads Nex.ai's AI & Automation practice, focused on production-grade automation for operations-heavy businesses.",
  },
  {
    slug: "daniel-osei",
    name: "Daniel Reyes",
    role: "Principal Software Engineer",
    bio: "Daniel builds custom software and platform architecture across Nex.ai's client engagements.",
  },
  {
    slug: "meera-iyer",
    name: "Meera Iyer",
    role: "STEM Programs Director",
    bio: "Meera designs and runs Nex.ai's robotics and STEM education programs for partner schools.",
  },
];

export type Article = {
  slug: string;
  type: ArticleType;
  title: string;
  /** Search title and description; fall back to `title` and `excerpt`. The layout appends "| Nex.ai". */
  seoTitle?: string;
  seoDescription?: string;
  excerpt: string;
  category: "AI & Automation" | "Software Development" | "Digital Growth" | "STEM Education" | "Company News";
  tags: string[];
  authorSlug: string;
  date: string;
  readTime: string;
  content: string[];
  relatedProjectSlug?: string;
};

export const articles: Article[] = [
  {
    slug: "ai-automation-101-for-business-owners",
    type: "guide",
    title: "AI Automation 101 for Business Owners",
    seoDescription:
      "What AI automation actually does for a business, how to spot the repetitive tasks worth automating first, and how to expand from there. No jargon.",
    excerpt: "A practical, jargon-free introduction to what AI automation actually does for a business — and where to start.",
    category: "AI & Automation",
    tags: ["automation", "ai", "getting-started"],
    authorSlug: "sana-farooqi",
    date: "2026-05-12",
    readTime: "9 min read",
    content: [
      "AI automation gets talked about as a single thing, but in practice it's a set of narrow tools applied to specific repetitive tasks: answering common customer questions, moving data between systems, or flagging anomalies a human would otherwise have to catch manually.",
      "The businesses that get the most value don't start with the most advanced tool available — they start by identifying the single most repetitive, time-consuming task in their operation and automating that first.",
      "A useful way to audit your own business: list every task your team does more than once a day that follows the same steps each time. Those are your automation candidates.",
      "Once you've automated the obvious candidates, the second wave of value comes from connecting systems that don't currently talk to each other — CRM to invoicing, support inbox to order status, and so on.",
      "Start narrow, measure the time saved, and expand from there. Automation projects that try to solve everything at once are the ones that stall.",
    ],
  },
  {
    slug: "how-to-choose-a-software-development-partner",
    type: "guide",
    title: "How to Choose a Software Development Partner",
    seoDescription:
      "How to evaluate a custom software vendor beyond portfolio and price: post-launch support, source code ownership, scope pushback, and client references.",
    excerpt: "What to actually look for when evaluating a custom software vendor — beyond the portfolio and the pitch deck.",
    category: "Software Development",
    tags: ["software-development", "vendor-selection"],
    authorSlug: "daniel-osei",
    date: "2026-04-02",
    readTime: "8 min read",
    content: [
      "Most vendor evaluations focus on past work and price. Both matter, but neither predicts whether a partner will still be reachable six months after launch.",
      "Ask specifically what happens after go-live: is there a support plan, who owns bug fixes, and what does an hour of post-launch work cost compared to the build itself.",
      "Ownership matters more than most founders realize going in. Confirm in writing that you receive full source code and infrastructure access — not just a hosted instance you can't move.",
      "A good technical partner will push back on scope, not just take the brief at face value. If nobody on the other side is asking why you need a feature, that's a signal.",
      "Finally, talk to a past client who's 12+ months post-launch, not just one who recently shipped. That's where support quality actually shows.",
    ],
  },
  {
    slug: "chatbot-use-cases-that-actually-save-time",
    type: "blog",
    title: "Chatbot Use Cases That Actually Save Time",
    seoDescription:
      "Why most business chatbots fail, and what works: narrow scopes such as order status, bookings, and FAQs, with a clean handoff to a human.",
    excerpt: "Most chatbot deployments fail to save anyone time. Here's what separates the ones that work.",
    category: "AI & Automation",
    tags: ["chatbots", "customer-support"],
    authorSlug: "sana-farooqi",
    date: "2026-03-18",
    readTime: "6 min read",
    content: [
      "The failure mode for most chatbots isn't bad AI — it's scope. Deployed to handle everything, they handle nothing well and frustrate customers who just wanted a fast answer.",
      "The chatbots that save real time are scoped narrowly: order status, business hours, appointment booking, common FAQ — clearly bounded tasks with a clean escalation path to a human for anything else.",
      "Escalation design matters as much as the AI itself. A chatbot that can recognize when it's out of its depth and hand off cleanly builds trust; one that loops a frustrated customer builds resentment.",
    ],
  },
  {
    slug: "setting-up-a-school-robotics-lab",
    type: "guide",
    title: "Setting Up a School Robotics Lab: A Practical Checklist",
    seoTitle: "How to Set Up a School Robotics Lab: Checklist",
    seoDescription:
      "A practical checklist for schools planning a robotics lab: curriculum before equipment, a phased Arduino to ROS2 path, instructor training, and demo days.",
    excerpt: "What schools actually need to budget, plan, and staff for before launching a robotics program.",
    category: "STEM Education",
    tags: ["robotics", "stem", "schools"],
    authorSlug: "meera-iyer",
    date: "2026-02-20",
    readTime: "10 min read",
    content: [
      "The most common mistake schools make when launching a robotics program is buying equipment before deciding on curriculum. Equipment should follow the learning path, not precede it.",
      "A phased approach works best: start with a small cohort and a modest hardware set (Arduino-based kits are typically the right starting point), prove engagement, then expand into more advanced platforms like Raspberry Pi and ROS2 for older students.",
      "Staffing is the second common gap — a lab without a trained instructor becomes an expensive storage closet within a year. Budget for instructor training alongside equipment from day one.",
      "Finally, plan a visible showcase moment each term (a demo day, a competition entry) — programs with a public milestone sustain engagement far better than open-ended ones.",
    ],
  },
  {
    slug: "meridian-retail-case-study",
    type: "case-study",
    title: "How Meridian Retail Cut Inventory Reconciliation Time by 85%",
    seoTitle: "Meridian Retail: Inventory Automation Case Study",
    excerpt: "An inside look at the automation system that replaced Meridian's nightly manual stock counts across 12 locations.",
    category: "AI & Automation",
    tags: ["retail", "computer-vision", "case-study"],
    authorSlug: "sana-farooqi",
    date: "2026-06-01",
    readTime: "7 min read",
    content: [
      "Meridian Retail Group ran nightly manual inventory reconciliation across 12 store locations — a process that consumed hours of staff time and produced frequent count errors that took days to trace back.",
      "We built a computer-vision-assisted stock count system integrated directly with their point-of-sale data, automatically flagging discrepancies as they occurred rather than at the end of each night.",
      "The rollout was phased: a single pilot location for three weeks, followed by a staged expansion across the remaining 11 stores over the following month.",
      "The result was an 85% reduction in reconciliation time and, more importantly, a shift from reactive error-chasing to proactive discrepancy alerts.",
    ],
  },
  {
    slug: "lattice-works-mvp-case-study",
    type: "case-study",
    title: "Shipping a Seed-Stage MVP in 7 Weeks",
    seoTitle: "Lattice Works Case Study: An MVP in 7 Weeks",
    excerpt: "How Lattice Works closed a $1.2M seed round on the back of a product built in under two months.",
    category: "Software Development",
    tags: ["startups", "mvp", "case-study"],
    authorSlug: "daniel-osei",
    date: "2026-05-25",
    readTime: "6 min read",
    content: [
      "Lattice Works came to us with eight weeks before a scheduled investor close and no in-house engineering team.",
      "We embedded as their full engineering function, cutting scope ruthlessly to the single workflow investors needed to see working — logistics matching between shippers and carriers — and deferring everything else.",
      "The product shipped in seven weeks, a week ahead of schedule, and Lattice Works closed a $1.2M seed round shortly after. The architecture has needed no rewrite since.",
    ],
  },
  {
    slug: "nexai-launches-stem-partnership-program",
    type: "news",
    title: "Nex.ai Launches Expanded STEM Partnership Program for Schools",
    seoTitle: "Expanded STEM Partnership Program for Schools",
    seoDescription:
      "The STEM Partnership Program has three tiers, Starter, Lab, and Advanced, so schools of any size can launch a robotics or AI learning track.",
    excerpt: "A new tiered program makes it easier for schools of any size to launch a robotics or AI learning track.",
    category: "Company News",
    tags: ["stem", "announcement"],
    authorSlug: "meera-iyer",
    date: "2026-06-15",
    readTime: "3 min read",
    content: [
      "Nex.ai today announced an expanded STEM Partnership Program, offering three tiers of engagement — Starter, Lab, and Advanced — so schools of any size and budget can launch a robotics or AI learning track.",
      "The Starter tier is designed for schools with no prior robotics program, providing a scoped curriculum and equipment set for a single classroom cohort.",
      "Schools interested in the program can reach out through the STEM Education solution page to schedule an assessment call.",
    ],
  },
  {
    slug: "nexai-expands-healthcare-practice",
    type: "news",
    title: "Nex.ai Expands Healthcare Technology Practice",
    seoTitle: "A Dedicated Healthcare Technology Practice",
    excerpt: "Following the Northgate Health Partners engagement, Nex.ai is formalizing a dedicated healthcare technology practice.",
    category: "Company News",
    tags: ["healthcare", "announcement"],
    authorSlug: "daniel-osei",
    date: "2026-06-20",
    readTime: "3 min read",
    content: [
      "Building on the successful rollout of a patient management platform for Northgate Health Partners, Nex.ai is formalizing a dedicated healthcare technology practice.",
      "The practice will focus on patient management systems, administrative automation, and compliance-conscious software for clinics and healthcare networks.",
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByType(type: ArticleType) {
  return articles.filter((a) => a.type === type);
}

export function getAuthor(slug: string) {
  return authors.find((a) => a.slug === slug);
}

export function getArticlesByAuthor(slug: string) {
  return articles.filter((a) => a.authorSlug === slug);
}

export function getRelatedArticles(article: Article, count = 3) {
  return articles
    .filter((a) => a.slug !== article.slug && a.category === article.category)
    .slice(0, count);
}

/** Guides and blog posts for a set of solutions. Article categories match `Solution.shortName`. */
export function getGuidesForSolutions(solutionShortNames: string[], count = 3) {
  return articles
    .filter(
      (a) => (a.type === "guide" || a.type === "blog") && solutionShortNames.includes(a.category)
    )
    .slice(0, count);
}

export function articleMetadata(article: Article, path: string): Metadata {
  return pageMetadata({
    title: article.seoTitle ?? article.title,
    description: article.seoDescription ?? article.excerpt,
    path,
    article: {
      publishedTime: article.date,
      authors: [absoluteUrl(`/resources/authors/${article.authorSlug}`)],
    },
  });
}

export function articleJsonLd(article: Article, path: string) {
  const author = getAuthor(article.authorSlug);
  return {
    "@context": "https://schema.org",
    "@type": article.type === "blog" ? "BlogPosting" : "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    articleSection: article.category,
    image: absoluteUrl("/assets/brand/og-preview.jpg"),
    mainEntityOfPage: absoluteUrl(path),
    author: author && {
      "@type": "Person",
      name: author.name,
      url: absoluteUrl(`/resources/authors/${author.slug}`),
    },
    publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: site.legalName },
  };
}
