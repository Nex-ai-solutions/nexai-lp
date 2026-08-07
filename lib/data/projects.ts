export type Project = {
  slug: string;
  name: string;
  client: string;
  industry: string;
  industrySlug: string;
  solutionSlug: string;
  solutionName: string;
  summary: string;
  result: string;
  timeline: string;
  technologies: string[];
  challenge: string;
  solutionText: string;
  results: { metric: string; label: string }[];
  testimonial: { quote: string; name: string; title: string };
};

export const projects: Project[] = [
  {
    slug: "meridian-retail-inventory-automation",
    name: "Inventory Automation for Meridian Retail Group",
    client: "Meridian Retail Group",
    industry: "Retail",
    industrySlug: "retail",
    solutionSlug: "ai-automation",
    solutionName: "AI & Automation",
    summary: "Automated inventory reconciliation across 12 store locations.",
    result: "Cut manual stock reconciliation time by 85%",
    timeline: "10 weeks",
    technologies: ["Python", "Computer Vision", "n8n", "PostgreSQL"],
    challenge:
      "Meridian's 12 retail locations reconciled inventory manually against POS data every night, consuming hours of staff time and producing frequent count errors.",
    solutionText:
      "We built a computer-vision-assisted stock count system integrated with their POS, automatically flagging discrepancies and syncing counts across locations in real time.",
    results: [
      { metric: "85%", label: "Reduction in reconciliation time" },
      { metric: "12", label: "Store locations automated" },
      { metric: "3 weeks", label: "To full rollout after pilot" },
    ],
    testimonial: {
      quote:
        "Nex.ai rebuilt our operations around a single automation layer. What used to take our team a full day now runs itself before lunch.",
      name: "Ravi Menon",
      title: "Operations Director, Meridian Retail Group",
    },
  },
  {
    slug: "northgate-health-patient-portal",
    name: "Patient Management Platform for Northgate Health Partners",
    client: "Northgate Health Partners",
    industry: "Healthcare",
    industrySlug: "healthcare",
    solutionSlug: "software-development",
    solutionName: "Software Development",
    summary: "Custom patient scheduling and records platform.",
    result: "Reduced appointment no-shows by 32%",
    timeline: "16 weeks",
    technologies: ["Next.js", "PostgreSQL", "Node.js", "AWS"],
    challenge:
      "Northgate's clinics relied on phone-based scheduling and paper records, leading to high no-show rates and administrative overhead.",
    solutionText:
      "We delivered a HIPAA-conscious patient portal with online scheduling, automated reminders, and digitized records accessible to clinical staff in real time.",
    results: [
      { metric: "32%", label: "Fewer appointment no-shows" },
      { metric: "6", label: "Clinics onboarded" },
      { metric: "40%", label: "Less admin time on scheduling" },
    ],
    testimonial: {
      quote:
        "They understood our compliance constraints from day one and never treated them as an afterthought. Rare in a technology partner.",
      name: "Dr. Aisha Kader",
      title: "Clinic Administrator, Northgate Health Partners",
    },
  },
  {
    slug: "lattice-works-mvp",
    name: "MVP Build for Lattice Works",
    client: "Lattice Works",
    industry: "Startups",
    industrySlug: "startups",
    solutionSlug: "software-development",
    solutionName: "Software Development",
    summary: "Zero-to-one product build for a seed-stage logistics startup.",
    result: "Shipped MVP in 7 weeks, ahead of an 8-week deadline",
    timeline: "7 weeks",
    technologies: ["Next.js", "React Native", "Node.js", "PostgreSQL"],
    challenge:
      "Lattice Works needed a working product to close their seed round within an 8-week window, with no in-house engineering team.",
    solutionText:
      "We embedded as their full engineering team, scoping a lean MVP focused on the core workflow investors needed to see validated.",
    results: [
      { metric: "7 weeks", label: "From kickoff to launch" },
      { metric: "$1.2M", label: "Seed round closed post-launch" },
      { metric: "0", label: "Rewrites needed since launch" },
    ],
    testimonial: {
      quote: "We came in wanting an MVP in eight weeks. They shipped it in seven and it hasn't needed a rewrite since.",
      name: "Marcus Webb",
      title: "Founder & CEO, Lattice Works",
    },
  }
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByIndustry(industrySlug: string) {
  return projects.filter((p) => p.industrySlug === industrySlug);
}

export function getProjectsBySolution(solutionSlug: string) {
  return projects.filter((p) => p.solutionSlug === solutionSlug);
}
