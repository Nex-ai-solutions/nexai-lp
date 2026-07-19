export const solutionsNav = [
  {
    label: "Software & App Development",
    href: "/solutions/software-development",
    description: "Custom software, ERP, mobile apps, and e-commerce.",
  },
  {
    label: "AI & Automation",
    href: "/solutions/ai-automation",
    description: "Chatbots, workflow automation, computer vision, IoT.",
  },
  {
    label: "Digital Growth",
    href: "/solutions/digital-growth",
    description: "Branding, marketing, and portfolio websites.",
  },
  {
    label: "STEM Education",
    href: "/solutions/stem-education",
    description: "Robotics labs, AI learning, project-based programs.",
  },
];

export const industriesNav = [
  { label: "Education", href: "/industries/education" },
  { label: "Startups", href: "/industries/startups" },
  { label: "Small Business", href: "/industries/small-business" },
  { label: "Healthcare", href: "/industries/healthcare" },
  { label: "Retail", href: "/industries/retail" },
  { label: "Construction", href: "/industries/construction" },
];

export const resourcesNav = [
  { label: "Blog", href: "/resources/blog" },
  { label: "Guides", href: "/resources/guides" },
  { label: "Case Studies", href: "/resources/case-studies" },
  { label: "News", href: "/resources/news" },
];

export const footerNav = {
  solutions: solutionsNav.map(({ label, href }) => ({ label, href })),
  industries: industriesNav,
  company: [
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Careers", href: "/about#careers" },
    { label: "Contact", href: "/contact" },
  ],
  resources: resourcesNav,
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms", href: "/terms" },
  ],
};
