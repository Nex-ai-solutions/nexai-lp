export type Industry = {
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  heroHeadline: string;
  heroSubhead: string;
  challenges: string[];
  howWeSolve: string[];
  relevantSolutions: string[];
  faqs: { question: string; answer: string }[];
  ctaLabel: string;
};

export const industries: Industry[] = [
  {
    slug: "education",
    name: "Education",
    seoTitle: "School ERP Software & STEM Programs for Education",
    seoDescription: "School ERP for admissions, attendance, and fees, plus robotics labs and hands-on STEM programs, for single-campus schools and multi-branch institutions.",
    heroHeadline: "Technology Solutions for Education",
    heroSubhead: "ERP systems, digital operations, and hands-on STEM programs built for schools and institutions.",
    challenges: [
      "Admissions, attendance, and fees managed across disconnected spreadsheets",
      "Outdated or purely theoretical STEM curriculum",
      "Limited in-house technical staff to run modern systems",
      "Difficulty demonstrating measurable outcomes to parents and boards",
    ],
    howWeSolve: [
      "Unified ERP platforms replacing spreadsheet-based administration",
      "Robotics labs and STEM programs designed and taught by working engineers",
      "Turnkey setup so schools don't need in-house technical staff",
      "Reporting dashboards that make outcomes visible to stakeholders",
    ],
    relevantSolutions: ["software-development", "stem-education"],
    faqs: [
      {
        question: "Do you work with institutions of any size?",
        answer: "Yes — from single-campus schools to multi-branch institutions.",
      },
      {
        question: "Can existing staff maintain the systems you build?",
        answer: "We include training and documentation so your staff can operate independently after handoff.",
      },
      {
        question: "Do you offer both software and STEM programs together?",
        answer: "Yes — many schools combine an ERP rollout with a STEM program launch under one engagement.",
      },
    ],
    ctaLabel: "Talk to an Education Specialist",
  },
  {
    slug: "startups",
    name: "Startups",
    seoTitle: "MVP Development & Automation for Startups",
    seoDescription: "Scoped MVP builds, embedded engineering, and lean automation for startup founders who need to launch within a fixed runway or funding deadline.",
    heroHeadline: "Technology Solutions for Startups",
    heroSubhead: "MVP builds and lean automation for founders who need to move fast without cutting corners.",
    challenges: [
      "Limited runway to validate a product before the next raise",
      "No in-house engineering team to execute quickly",
      "Manual operations that don't scale past early traction",
      "Needing enterprise-credible software on a startup budget",
    ],
    howWeSolve: [
      "Scoped MVPs focused on the workflow investors and users need to see",
      "Embedded engineering teams that move at startup speed",
      "Automation built in from day one so growth doesn't multiply manual work",
      "Production-grade architecture that doesn't require a rewrite at scale",
    ],
    relevantSolutions: ["software-development", "ai-automation"],
    faqs: [
      {
        question: "Can you work within a fixed runway/deadline?",
        answer: "Yes — most startup engagements are scoped tightly around a funding or launch deadline.",
      },
      {
        question: "Do you take equity instead of fees?",
        answer: "We work primarily on fixed/milestone-based fees; equity arrangements are considered case-by-case.",
      },
      {
        question: "Can you join as our founding technical team?",
        answer: "Yes — several clients have used us as their de facto engineering team through their first 1-2 years.",
      },
    ],
    ctaLabel: "Talk to a Startup Specialist",
  },
  {
    slug: "small-business",
    name: "Small Business",
    seoTitle: "AI Automation & Digital Tools for Small Business",
    seoDescription: "Affordable WhatsApp and chatbot automation, workflow tools, and digital marketing for small businesses without a dedicated technical team.",
    heroHeadline: "Technology Solutions for Small Business",
    heroSubhead: "Affordable automation and digital tools sized for teams without a dedicated tech department.",
    challenges: [
      "Manual processes that consume owner and staff time",
      "No dedicated technical staff to manage software",
      "Customer messages going unanswered outside business hours",
      "Limited budget for enterprise-grade tooling",
    ],
    howWeSolve: [
      "Automation that removes repetitive tasks without adding new tools to manage",
      "WhatsApp and chatbot automation for round-the-clock customer response",
      "Scoped, affordable engagements sized to small business budgets",
      "Systems simple enough to run without dedicated IT staff",
    ],
    relevantSolutions: ["ai-automation", "digital-growth"],
    faqs: [
      {
        question: "Is this too small a project for you?",
        answer: "No — small business automation is one of our most common engagement types.",
      },
      {
        question: "What's the typical budget range?",
        answer: "Most small business automation projects range from a few weeks to a couple months of scoped work; exact figures depend on complexity.",
      },
      {
        question: "Do we need technical staff to maintain this?",
        answer: "No — systems are built to run with minimal ongoing maintenance from your side.",
      },
    ],
    ctaLabel: "Talk to a Small Business Specialist",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    seoTitle: "Healthcare Software & Clinic Automation",
    seoDescription: "Patient portals, appointment reminders, and administrative automation for clinics, designed around encrypted, access-controlled data handling.",
    heroHeadline: "Technology Solutions for Healthcare",
    heroSubhead: "Patient management and administrative automation, built with data security front of mind.",
    challenges: [
      "Sensitive patient data requiring careful handling",
      "High appointment no-show rates",
      "Administrative overhead consuming clinical staff time",
      "Disconnected scheduling, records, and billing systems",
    ],
    howWeSolve: [
      "Patient portals with encrypted, access-controlled data handling",
      "Automated appointment reminders that reduce no-shows",
      "Administrative automation freeing clinical staff for patient care",
      "Unified systems replacing disconnected point tools",
    ],
    relevantSolutions: ["software-development", "ai-automation"],
    faqs: [
      {
        question: "How do you handle patient data security?",
        answer: "We build with encrypted storage, access-scoped credentials, and audit logging as defaults, not add-ons.",
      },
      {
        question: "Can you integrate with our existing records systems?",
        answer: "Yes — we assess your current stack during Discovery and design around it where possible.",
      },
      {
        question: "Do you work with single clinics or multi-location practices?",
        answer: "Both — our systems are designed to scale from a single clinic to a multi-location network.",
      },
    ],
    ctaLabel: "Talk to a Healthcare Specialist",
  },
  {
    slug: "retail",
    name: "Retail",
    seoTitle: "Retail Software, E-Commerce & Inventory Automation",
    seoDescription: "E-commerce platforms, inventory automation, POS integration, and AI chatbots that connect online and in-store operations for growing retailers.",
    heroHeadline: "Technology Solutions for Retail",
    heroSubhead: "E-commerce, inventory automation, and customer engagement systems for growing retail operations.",
    challenges: [
      "Manual inventory reconciliation across locations",
      "Disconnected online and in-store sales channels",
      "Customer engagement limited to in-person interaction",
      "Lack of real-time sales and stock visibility",
    ],
    howWeSolve: [
      "Automated inventory reconciliation with real-time sync across locations",
      "E-commerce platforms unifying online and in-store operations",
      "AI chatbots and automation extending customer engagement beyond store hours",
      "Live dashboards for sales and stock visibility",
    ],
    relevantSolutions: ["software-development", "ai-automation"],
    faqs: [
      {
        question: "Can you integrate with our existing POS system?",
        answer: "Yes — most engagements integrate with, rather than replace, your existing point-of-sale system.",
      },
      {
        question: "Do you support multi-location retailers?",
        answer: "Yes — our inventory and monitoring systems are built to scale across multiple store locations.",
      },
      {
        question: "Can you build our online store as well?",
        answer: "Yes — e-commerce platform development is part of our Software Development offering.",
      },
    ],
    ctaLabel: "Talk to a Retail Specialist",
  },
  {
    slug: "construction",
    name: "Construction",
    seoTitle: "Construction IoT Monitoring & Project Tracking",
    seoDescription: "IoT equipment monitoring, automated safety alerts, and digital project and resource tracking for construction teams running one or more active sites.",
    heroHeadline: "Technology Solutions for Construction",
    heroSubhead: "IoT monitoring, project tracking, and safety systems for active job sites.",
    challenges: [
      "No real-time visibility into equipment status across sites",
      "Manual project and resource tracking",
      "Safety compliance monitoring reliant on manual checks",
      "Delayed reporting on site incidents and downtime",
    ],
    howWeSolve: [
      "IoT sensor networks feeding live equipment and safety dashboards",
      "Automated alerts for equipment faults and safety threshold breaches",
      "Digital project and resource tracking replacing manual logs",
      "Real-time incident reporting instead of delayed paperwork",
    ],
    relevantSolutions: ["ai-automation", "software-development"],
    faqs: [
      {
        question: "Does this work across multiple active sites?",
        answer: "Yes — our monitoring systems are designed to scale across any number of concurrent sites.",
      },
      {
        question: "What hardware is required?",
        answer: "We scope sensor hardware during Discovery based on what you need to monitor — equipment, environment, or safety conditions.",
      },
      {
        question: "How fast are safety alerts delivered?",
        answer: "Threshold breaches trigger alerts in real time, typically within seconds of detection.",
      },
    ],
    ctaLabel: "Talk to a Construction Specialist",
  },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}
