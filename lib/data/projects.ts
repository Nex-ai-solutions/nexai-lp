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
  },
  {
    slug: "brightpath-school-erp",
    name: "School ERP for Brightpath Academy",
    client: "Brightpath Academy",
    industry: "Education",
    industrySlug: "education",
    solutionSlug: "software-development",
    solutionName: "Software Development",
    summary: "Unified admissions, attendance, and fee management system.",
    result: "Eliminated 3 separate spreadsheet-based systems",
    timeline: "12 weeks",
    technologies: ["Next.js", "PostgreSQL", "Node.js"],
    challenge:
      "Brightpath managed admissions, attendance, and fees across three disconnected spreadsheets, causing data mismatches every term.",
    solutionText:
      "We built a single ERP platform covering admissions, attendance, and fee tracking, with role-based access for staff, teachers, and administrators.",
    results: [
      { metric: "3", label: "Systems consolidated into one" },
      { metric: "500+", label: "Students managed on the platform" },
      { metric: "1 term", label: "To full staff adoption" },
    ],
    testimonial: {
      quote: "Administration finally feels like it belongs to one system instead of three.",
      name: "Elena Cruz",
      title: "Principal, Brightpath Academy",
    },
  },
  {
    slug: "summit-construction-iot-monitoring",
    name: "IoT Site Monitoring for Summit Construction",
    client: "Summit Construction",
    industry: "Construction",
    industrySlug: "construction",
    solutionSlug: "ai-automation",
    solutionName: "AI & Automation",
    summary: "Real-time equipment and safety monitoring across active sites.",
    result: "Cut equipment downtime reporting delay from days to minutes",
    timeline: "9 weeks",
    technologies: ["IoT sensors", "MQTT", "Python", "React"],
    challenge:
      "Summit had no real-time visibility into equipment status or site safety conditions across multiple active job sites.",
    solutionText:
      "We deployed an IoT sensor network feeding a live dashboard, with automated alerts for equipment faults and safety threshold breaches.",
    results: [
      { metric: "Minutes", label: "Downtime reporting, down from days" },
      { metric: "4", label: "Active sites monitored" },
      { metric: "60%", label: "Faster incident response time" },
    ],
    testimonial: {
      quote: "We can now see problems on-site before they become expensive ones.",
      name: "Daniel Osei",
      title: "Site Operations Manager, Summit Construction",
    },
  },
  {
    slug: "harbor-small-business-whatsapp-automation",
    name: "WhatsApp Automation for Harbor Goods Co.",
    client: "Harbor Goods Co.",
    industry: "Small Business",
    industrySlug: "small-business",
    solutionSlug: "ai-automation",
    solutionName: "AI & Automation",
    summary: "Automated customer ordering and support over WhatsApp.",
    result: "Handled 70% of customer queries without staff involvement",
    timeline: "5 weeks",
    technologies: ["WhatsApp Business API", "Python", "OpenAI API"],
    challenge:
      "Harbor Goods, a two-person team, couldn't keep up with customer messages during peak hours, losing orders to slow response times.",
    solutionText:
      "We built a WhatsApp automation handling order status, FAQs, and catalog browsing, escalating only complex queries to the owners.",
    results: [
      { metric: "70%", label: "Queries resolved without staff" },
      { metric: "24/7", label: "Response availability" },
      { metric: "5 weeks", label: "From kickoff to launch" },
    ],
    testimonial: {
      quote: "It's like hiring a third team member who never sleeps.",
      name: "Priya Nair",
      title: "Co-founder, Harbor Goods Co.",
    },
  },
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
