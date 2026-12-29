const postalAddress = {
  streetAddress: "Paravath Arcade, Varangode",
  addressLocality: "Malappuram",
  addressRegion: "Kerala",
  postalCode: "676519",
  addressCountry: "IN",
};

export const site = {
  name: "Nex.ai",
  legalName: "Nex.ai Solutions LLP",
  tagline: "AI, Automation, and Software That Move Your Business Forward",
  description:
    "Nex.ai builds the AI, automation, and software systems that move businesses forward — and makes advanced technology accessible for the next generation through STEM education.",
  url: "https://thenex.ai",
  email: "info@thenex.ai",
  phone: "+919605900073",
  phoneDisplay: "+91 96059 00073",
  /** Number in wa.me format: country code, digits only. */
  whatsapp: "919605900073",
  workingHours: "Monday–Friday, 9:00 AM–5:00 PM",
  address: `${postalAddress.streetAddress}, ${postalAddress.addressLocality}, ${postalAddress.addressRegion} ${postalAddress.postalCode}, India · Clients also served remotely`,
  postalAddress,
  /** Pin of the Google Maps listing that mapUrl opens. */
  geo: { latitude: 11.0554344, longitude: 76.0817197 },
  mapUrl: "https://maps.app.goo.gl/Sjugj16tYzDNCSfk6",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/nexaisolutionsllp" },
    { label: "Instagram", href: "https://www.instagram.com/thenex.ai" },
  ],
};

export const stats = [
  { value: 10, suffix: "+", label: "Projects Delivered" },
  { value: 3, suffix: "", label: "Industries Served" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 8, suffix: "+", label: "Months Combined Experience" },
];

export const differentiators = [
  {
    title: "Practical & Affordable",
    description:
      "We scope solutions to real budgets and real timelines — no over-engineering, no inflated retainers.",
  },
  {
    title: "End-to-End Delivery",
    description:
      "From strategy to build to long-term support, one team owns the outcome — not just the handoff.",
  },
  {
    title: "Cross-Domain Expertise",
    description:
      "Software, AI, and hardware/robotics under one roof, so integrated projects don't need three vendors.",
  },
  {
    title: "Education-Backed Talent",
    description:
      "Our STEM programs feed a pipeline of practical, hands-on technologists into every project we deliver.",
  },
];

export const testimonials = [
  {
    quote:
      "Nex.ai rebuilt our operations around a single automation layer. What used to take our team a full day now runs itself before lunch.",
    name: "Ravi Menon",
    title: "Operations Director",
    company: "Meridian Retail Group",
  },
  {
    quote:
      "They understood our compliance constraints from day one and never treated them as an afterthought. Rare in a technology partner.",
    name: "Dr. Aisha Kader",
    title: "Clinic Administrator",
    company: "Northgate Health Partners",
  },
  {
    quote:
      "We came in wanting an MVP in eight weeks. They shipped it in seven and it hasn't needed a rewrite since.",
    name: "Marcus Webb",
    title: "Founder & CEO",
    company: "Lattice Works",
  },
  {
    quote:
      "We came in wanting an MVP in eight weeks. They shipped it in seven and it hasn't needed a rewrite since.",
    name: "Marcus",
    title: "Founder & CEO",
    company: "Lattice Works",
  },
];

export const heroStats = [
  { value: "10+", label: "Projects delivered" },
  { value: "3+", label: "Industries served" },
  { value: "AI-First", label: "Approach" }
];
