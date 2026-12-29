export type Solution = {
  slug: string;
  name: string;
  shortName: string;
  seoTitle: string;
  seoDescription: string;
  keyword: string;
  heroHeadline: string;
  heroSubhead: string;
  intro: string[];
  problems: { title: string; solution: string }[];
  services: { name: string; description: string }[];
  benefits: string[];
  relatedIndustries: string[];
  technologies: string[];
  faqs: { question: string; answer: string }[];
  ctaHeadline: string;
  ctaLabel: string;
};

export const process = [
  {
    step: "01",
    title: "Discover",
    description: "We map your current workflows, constraints, and goals before proposing anything.",
  },
  {
    step: "02",
    title: "Design",
    description: "Architecture and UX decisions get validated with you before a line of production code is written.",
  },
  {
    step: "03",
    title: "Build",
    description: "Iterative delivery in short cycles, with working software you can review at every stage.",
  },
  {
    step: "04",
    title: "Launch",
    description: "Deployment, QA, and handoff — with documentation your team can actually use.",
  },
  {
    step: "05",
    title: "Support",
    description: "Post-launch monitoring, iteration, and a direct line to the team that built it.",
  },
];

export const solutions: Solution[] = [
  {
    slug: "software-development",
    name: "Software & App Development",
    shortName: "Software Development",
    seoTitle: "Custom Software Development Company in Kerala",
    seoDescription:
      "Custom software, school ERP, mobile apps, and e-commerce platforms for startups, small businesses, and schools, from Nex.ai in Malappuram, Kerala.",
    keyword: "custom software development company",
    heroHeadline: "Software Built Around How Your Business Actually Runs",
    heroSubhead:
      "Custom software, ERP systems, mobile apps, and e-commerce platforms — engineered to fit your operations, not the other way around.",
    intro: [
      "Off-the-shelf tools force compromises. We build software shaped around the way your team already works, so adoption doesn't require retraining your whole organization.",
      "From internal management systems to customer-facing applications, our engineering team delivers production-grade software with the same rigor as enterprise vendors — at a fraction of the overhead.",
    ],
    problems: [
      {
        title: "Generic software doesn't fit your workflow",
        solution: "We design data models and interfaces around your actual processes, not a template.",
      },
      {
        title: "Legacy systems can't scale with growth",
        solution: "We modernize or replace aging systems with maintainable, scalable architecture.",
      },
      {
        title: "In-house teams lack specialized capacity",
        solution: "We embed as an extension of your team for the duration of the build and beyond.",
      },
      {
        title: "Vendors disappear after launch",
        solution: "Every engagement includes a defined support plan — we stay reachable after go-live.",
      },
    ],
    services: [
      { name: "Custom Software", description: "Bespoke internal tools and business systems built to spec." },
      { name: "AI-Powered Web Applications", description: "Web apps with AI features embedded at the core, not bolted on." },
      { name: "Business Management Software", description: "CRM, inventory, HR, and operations platforms tailored to your workflow." },
      { name: "School ERP Systems", description: "Admissions, attendance, fees, and academic management in one platform." },
      { name: "Mobile Applications", description: "Native and cross-platform apps for iOS and Android." },
      { name: "E-Commerce Websites", description: "Storefronts built for conversion, speed, and easy catalog management." },
    ],
    benefits: [
      "Reduce operational overhead with systems built for your exact process",
      "Scale infrastructure without re-platforming every 18 months",
      "Ship faster with a team that owns both product and engineering decisions",
      "Own your codebase outright — no vendor lock-in",
    ],
    relatedIndustries: ["startups", "small-business", "education"],
    technologies: ["Next.js", "React Native", "Node.js", "PostgreSQL", "TypeScript", "AWS / GCP"],
    faqs: [
      {
        question: "How do you price custom software projects?",
        answer: "We scope by milestone after the Discover phase, so you get a fixed estimate before committing to the full build.",
      },
      {
        question: "Do you work with businesses our size?",
        answer: "We work with early-stage startups through established mid-market companies — the process scales to the project, not the other way around.",
      },
      {
        question: "What's a typical timeline?",
        answer: "Simple internal tools ship in 4-6 weeks; full platforms (ERP, e-commerce, multi-role apps) typically run 3-6 months.",
      },
      {
        question: "Will we own the code?",
        answer: "Yes. You receive full source ownership and documentation at handoff — no licensing dependency on us.",
      },
    ],
    ctaHeadline: "Have a system that needs building — or rebuilding?",
    ctaLabel: "Book a Consultation",
  },
  {
    slug: "ai-automation",
    name: "AI & Automation",
    shortName: "AI & Automation",
    seoTitle: "AI Automation & Chatbot Services for Business",
    seoDescription:
      "AI chatbots, WhatsApp and workflow automation, computer vision, and IoT monitoring that cut repetitive work, built around the tools you already use.",
    keyword: "business AI automation services",
    heroHeadline: "AI & Automation That Cuts Manual Work, Not Corners",
    heroSubhead:
      "Chatbots, workflow automation, computer vision, and IoT systems that remove repetitive work from your team's day — without adding new complexity to manage.",
    intro: [
      "Most businesses don't need more software — they need less manual work. We identify the repetitive, error-prone parts of your operations and automate them with AI systems that run quietly in the background.",
      "Every automation we build is scoped to a measurable outcome: hours saved, errors reduced, or response times cut — not automation for its own sake.",
    ],
    problems: [
      {
        title: "Support teams drowning in repetitive queries",
        solution: "AI chatbots handle first-line responses, freeing staff for complex cases.",
      },
      {
        title: "Manual data entry across disconnected tools",
        solution: "Workflow automation connects your systems so data moves without human re-typing.",
      },
      {
        title: "No visibility into physical operations",
        solution: "Computer vision and IoT monitoring turn physical processes into real-time data.",
      },
      {
        title: "Customer messages going unanswered after hours",
        solution: "WhatsApp automation keeps response times consistent around the clock.",
      },
    ],
    services: [
      { name: "AI Chatbots", description: "Conversational agents trained on your business, deployed on your channels." },
      { name: "WhatsApp Automation", description: "Automated customer conversations, order updates, and support on WhatsApp." },
      { name: "Workflow Automation", description: "Connect tools and eliminate manual handoffs between systems." },
      { name: "Business Automation", description: "End-to-end automation of repeatable operational processes." },
      { name: "Computer Vision", description: "Visual inspection, monitoring, and detection systems." },
      { name: "IoT Monitoring", description: "Real-time sensor data for equipment, environments, and assets." },
      { name: "AI Productivity Tools", description: "Internal tools that speed up how your team gets work done." },
    ],
    benefits: [
      "Cut manual, repetitive work out of daily operations",
      "Respond to customers faster, at any hour",
      "Reduce human error in high-volume processes",
      "Get real-time visibility into operations you couldn't measure before",
    ],
    relatedIndustries: ["small-business", "retail", "construction"],
    technologies: ["OpenAI / Claude API", "Python", "n8n", "OpenCV", "MQTT / IoT protocols"],
    faqs: [
      {
        question: "Will automation replace our staff?",
        answer: "No — it removes the repetitive parts of their job so they can focus on higher-value work.",
      },
      {
        question: "How long before we see ROI?",
        answer: "Most automation projects show measurable time savings within the first month post-launch.",
      },
      {
        question: "Do you integrate with our existing tools?",
        answer: "Yes — we build around your current stack (CRM, ERP, messaging platforms) rather than replacing it.",
      },
      {
        question: "Is our data secure?",
        answer: "All automations are built with access-scoped credentials and encrypted data handling by default.",
      },
    ],
    ctaHeadline: "Ready to automate the work that shouldn't need a human?",
    ctaLabel: "Book a Consultation",
  },
  {
    slug: "digital-growth",
    name: "Digital Growth",
    shortName: "Digital Growth",
    seoTitle: "Digital Marketing & Branding Services in Kerala",
    seoDescription:
      "Branding, logo design, social media management, digital marketing, and business websites from the same Nex.ai team that builds your software.",
    keyword: "digital branding and marketing agency",
    heroHeadline: "Digital Growth Built By the Team That Builds Your Product",
    heroSubhead:
      "Branding, marketing, and web presence handled by people who already understand your technology — not a disconnected agency working from a brief.",
    intro: [
      "Marketing disconnected from product often misrepresents what a business actually does. Because we build the software and systems ourselves, our digital growth work stays grounded in what's real.",
      "We handle brand identity, marketing execution, and web presence as a coherent extension of your product — not a separate workstream.",
    ],
    problems: [
      {
        title: "Brand identity doesn't match product reality",
        solution: "We build brand and marketing from direct knowledge of what you actually deliver.",
      },
      {
        title: "No consistent presence across channels",
        solution: "Unified social, web, and content strategy under one system.",
      },
      {
        title: "Portfolio site doesn't convert visitors",
        solution: "Conversion-focused web design, not just a digital brochure.",
      },
      {
        title: "Marketing spend without measurable return",
        solution: "Campaigns tied to specific, trackable business outcomes.",
      },
    ],
    services: [
      { name: "Digital Marketing", description: "Search, social, and content strategy tied to measurable outcomes." },
      { name: "Social Media Management", description: "Consistent, on-brand presence across your key channels." },
      { name: "Branding", description: "Identity systems that hold up across every touchpoint." },
      { name: "Logo Design", description: "Distinct, scalable marks built for digital-first use." },
      { name: "Promotional Videos", description: "Short-form video content for product launches and campaigns." },
      { name: "Business Portfolio Websites", description: "Conversion-focused websites for service businesses." },
      { name: "Online Business Solutions", description: "The digital infrastructure a growing business needs to sell online." },
    ],
    benefits: [
      "Brand and marketing that reflect what you actually build",
      "One team accountable for product and presence",
      "Faster iteration between what you ship and how it's communicated",
      "Growth work measured against business outcomes, not vanity metrics",
    ],
    relatedIndustries: ["startups", "small-business", "retail"],
    technologies: ["Meta & Google Ads", "SEO tooling", "Figma", "Analytics & tag management"],
    faqs: [
      {
        question: "Do you only work with your own software clients?",
        answer: "No — digital growth is available standalone, though it pairs naturally with our development work.",
      },
      {
        question: "Can you manage our existing brand rather than starting over?",
        answer: "Yes — we regularly extend or refine existing brand systems rather than replacing them outright.",
      },
      {
        question: "What does a typical engagement look like?",
        answer: "Most clients start with a brand or web project, then move to ongoing marketing retainer support.",
      },
    ],
    ctaHeadline: "Want your digital presence to match what you actually build?",
    ctaLabel: "Book a Consultation",
  },
  {
    slug: "stem-education",
    name: "STEM Education",
    shortName: "STEM Education",
    seoTitle: "Robotics Labs & STEM Programs for Schools",
    seoDescription:
      "School robotics lab setup, AI learning, and project-based STEM programs with Arduino, Raspberry Pi, Python, and ROS2, including instructor training.",
    keyword: "robotics and STEM education programs for schools",
    heroHeadline: "STEM Education Taught By People Who Build This for a Living",
    heroSubhead:
      "Robotics labs, AI learning, and project-based programs designed and delivered by the same technologists who build production systems.",
    intro: [
      "Most STEM programs are taught from a curriculum written once and never updated. Ours are built and taught by working engineers, so students learn tools and practices that are actually current.",
      "We help schools set up robotics labs, run project-based programs, and give students hands-on experience with the same technologies used in our client work.",
    ],
    problems: [
      {
        title: "STEM curriculum is outdated or purely theoretical",
        solution: "Programs designed and taught by practicing engineers, updated as the field moves.",
      },
      {
        title: "Schools lack in-house technical expertise",
        solution: "We supply both the curriculum and the instructors.",
      },
      {
        title: "Limited budget for lab equipment",
        solution: "Scoped, phased lab setups that fit institutional budgets.",
      },
      {
        title: "Students disengaged by lecture-only formats",
        solution: "Project-based learning built around real builds, not slides.",
      },
    ],
    services: [
      { name: "Robotics Labs", description: "Full lab setup — hardware, curriculum, and instructor training." },
      { name: "STEM Programs", description: "Structured, multi-term programs for schools and institutions." },
      { name: "AI Learning", description: "Age-appropriate introductions to AI concepts and tools." },
      { name: "Arduino", description: "Hands-on microcontroller projects for foundational electronics." },
      { name: "Raspberry Pi", description: "Single-board computing projects bridging hardware and software." },
      { name: "Python", description: "Programming fundamentals through applied, project-based exercises." },
      { name: "ROS2", description: "Robotics middleware for advanced student robotics teams." },
      { name: "Project-Based Learning", description: "Curriculum structured around building real, working systems." },
    ],
    benefits: [
      "Curriculum built and maintained by working technologists",
      "Turnkey lab setup — equipment, curriculum, and instructor support",
      "Programs that scale from introductory to advanced robotics teams",
      "Direct pipeline for standout students into real project work",
    ],
    relatedIndustries: ["education"],
    technologies: ["Arduino", "Raspberry Pi", "Python", "ROS2", "TensorFlow Lite"],
    faqs: [
      {
        question: "What age groups do your programs support?",
        answer: "We design programs spanning primary school introductions through advanced secondary robotics teams.",
      },
      {
        question: "Do you provide the hardware?",
        answer: "Yes — lab setups include equipment sourcing, or we can work with hardware your school already owns.",
      },
      {
        question: "Can teachers run the program after setup?",
        answer: "We include instructor training so your staff can run sessions independently after the initial term.",
      },
      {
        question: "Is this only for large schools?",
        answer: "No — programs are scoped to fit institutions of any size and budget.",
      },
    ],
    ctaHeadline: "Ready to bring hands-on STEM education to your school?",
    ctaLabel: "Bring STEM to Your School",
  },
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}
