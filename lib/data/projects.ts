export type Project = {
  slug: string;
  image?: string;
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
    slug: "malabar-hotel-automation",
    image: "/assets/images/projects/malabarhotel.png",
    name: "Automation for Hotel Service",
    client: "Malabar Hotel",
    industry: "Hospitality",
    industrySlug: "hospitality",
    solutionSlug: "ai-automation",
    solutionName: "AI & Automation",
    summary: "Ongoing CRM automation handling voice agents for calls and parcel/catering booking.",
    result: "Streamlined voice and digital CRM operations",
    timeline: "Ongoing",
    technologies: ["n8n", "React", "Voice Agents"],
    challenge:
      "Malabar Hotel needed an easier way to handle incoming customer calls and manage their parceling and catering service bookings without overwhelming their staff.",
    solutionText:
      "We are building custom React website dashboards integrated with n8n and AI voice agents to effortlessly handle incoming customer calls and manage catering and parcel bookings directly within the CRM.",
    results: [
      { metric: "Ongoing", label: "Project Status" },
      { metric: "Voice AI", label: "Automated Call Handling" },
      { metric: "Custom", label: "React Dashboard CRM" },
    ],
    testimonial: {
      quote:
        "The custom dashboards and voice agents are making our CRM and booking processes significantly easier to manage.",
      name: "Management Team",
      title: "Malabar Hotel",
    },
  },
  {
    slug: "nex-dvm-digital-voting-machine",
    image: "/assets/images/projects/dvm_logo.png",
    name: "Nex.DVM: Digital Voting Machine",
    client: "Ma'din Public School",
    industry: "Education",
    industrySlug: "education",
    solutionSlug: "software-development",
    solutionName: "Software Development",
    summary: "A SaaS platform enabling schools to conduct offline-capable, booth-style elections.",
    result: "1,500+ votes recorded seamlessly on the first day",
    timeline: "4 days",
    technologies: ["React", "SaaS", "Offline Support"],
    challenge:
      "The school needed a robust, booth-style election system in just 7 days that would function perfectly in offline mode, ensuring no votes were missed or duplicated.",
    solutionText:
      "We built a React SaaS web application designed for seamless offline mode operation, mimicking real election booth panels. We successfully delivered it in 4 days, allowing the school to host and mark over 1,500 votes in a single day. Next year, we plan to expand this platform to other schools.",
    results: [
      { metric: "1,500+", label: "Votes in one day" },
      { metric: "4 days", label: "Delivery time (out of 7)" },
      { metric: "0", label: "Data loss in offline mode" },
    ],
    testimonial: {
      quote:
        "The digital voting machine worked flawlessly. We successfully recorded over 1,500 votes in one day without a single glitch or missed vote.",
      name: "Administrator",
      title: "Ma'din Public School",
    },
  },
  {
    slug: "lionoedu-digital-branding",
    image: "/assets/images/projects/lionoedu.png",
    name: "Digital Branding & Social Media Management",
    client: "Lionoedu",
    industry: "Fashion & Education",
    industrySlug: "fashion-education",
    solutionSlug: "digital-branding",
    solutionName: "Digital Branding",
    summary: "Logo design and seamless social media management for a fashion designing school.",
    result: "Smooth, worry-free social media and brand management",
    timeline: "Ongoing",
    technologies: ["Logo Design", "Social Media", "Digital Strategy"],
    challenge:
      "Lionoedu, a stitching and fashion designing school and company, needed a professional brand identity and ongoing social media management so they could focus on running their business.",
    solutionText:
      "We designed a fresh logo and are actively managing their social media presence, ensuring consistent and seamless digital branding without any worry for the business owners.",
    results: [
      { metric: "Ongoing", label: "Social Media Management" },
      { metric: "Logo", label: "Brand Identity Created" },
      { metric: "100%", label: "Focus returned to the business" },
    ],
    testimonial: {
      quote: "Our social media is handled so seamlessly that we can completely focus on our fashion designing school without worrying about digital branding.",
      name: "Founder",
      title: "Lionoedu",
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
