import { Metadata } from "next";
import { site } from "@/lib/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Nex.ai Solutions LLP collects, uses, shares, and protects your personal information, including cookies, Meta platforms, and your rights.",
  path: "/privacy-policy",
});

interface Subsection {
  subtitle?: string;
  content?: string[];
  bullets?: string[];
}

interface SectionItem {
  id: string;
  title: string;
  content?: string[];
  bullets?: string[];
  subsections?: Subsection[];
}

const effectiveDate = "14/01/2026";
const lastUpdated = "23/06/2026";

const sections: SectionItem[] = [
  {
    id: "introduction",
    title: "1. Introduction",
    content: [
      `${site.legalName} is committed to protecting the privacy of our customers, website visitors, and users of our services. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, interact with our digital platforms, or use our services.`,
      "By accessing our website or using our services, you agree to the terms outlined in this Privacy Policy.",
    ],
  },
  {
    id: "information-we-collect",
    title: "2. Information We Collect",
    subsections: [
      {
        subtitle: "Personal Information",
        bullets: [
          "Full Name",
          "Email Address",
          "Phone Number",
          "Company Name",
          "Billing Information",
          "Mailing Address",
          "Information submitted through forms, WhatsApp, Messenger, email, or other communication channels",
        ],
      },
      {
        subtitle: "Automatically Collected Information",
        bullets: [
          "IP Address",
          "Browser Type",
          "Device Information",
          "Operating System",
          "Website Usage Data",
          "Cookies and Similar Tracking Technologies",
        ],
      },
    ],
  },
  {
    id: "how-we-use-your-information",
    title: "3. How We Use Your Information",
    content: ["We use the information collected to:"],
    bullets: [
      "Provide and manage our services",
      "Respond to inquiries and support requests",
      "Process transactions and service requests",
      "Improve our website and customer experience",
      "Send service-related communications",
      "Deliver marketing and promotional content (with consent where required)",
      "Comply with legal and regulatory requirements",
      "Prevent fraud, abuse, and unauthorised activities",
    ],
  },
  {
    id: "cookies-and-tracking",
    title: "4. Cookies and Tracking Technologies",
    content: [
      "Our website may use cookies, pixels, and similar technologies, including technologies provided by third-party services such as Meta (Facebook), Google, and analytics providers.",
      "These technologies help us:",
    ],
    bullets: [
      "Analyse website traffic",
      "Measure advertising performance",
      "Improve user experience",
      "Deliver relevant advertisements",
    ],
    subsections: [
      {
        content: [
          "Users can manage cookie preferences through their browser settings.",
        ],
      },
    ],
  },
  {
    id: "meta-compliance",
    title: "5. Meta (Facebook & Instagram) Compliance",
    content: [
      "When you interact with our advertisements, Facebook Pages, Instagram accounts, Messenger, WhatsApp Business, or lead generation forms, certain information may be collected and processed by Meta Platforms Technologies.",
      "Information collected through Meta platforms may be used for:",
    ],
    bullets: [
      "Customer support",
      "Marketing communications",
      "Lead management",
      "Advertising optimization",
      "Business analytics",
    ],
    subsections: [
      {
        content: [
          "Your use of Meta services is also subject to Meta's own privacy policies and terms.",
        ],
      },
    ],
  },
  {
    id: "information-sharing",
    title: "6. Information Sharing",
    content: [
      "We do not sell, rent, or trade personal information.",
      "We may share information with:",
    ],
    subsections: [
      {
        subtitle: "Service Providers",
        bullets: [
          "Website hosting providers",
          "Payment processors",
          "Email service providers",
          "CRM platforms",
          "Marketing and analytics providers",
        ],
      },
      {
        subtitle: "Legal Requirements",
        content: [
          "We may disclose information when required by law, regulation, court order, or governmental authority.",
        ],
      },
    ],
  },
  {
    id: "data-retention",
    title: "7. Data Retention",
    content: ["We retain personal information only as long as necessary to:"],
    bullets: [
      "Provide services",
      "Maintain business records",
      "Meet legal obligations",
      "Resolve disputes",
      "Enforce agreements",
    ],
  },
  {
    id: "data-security",
    title: "8. Data Security",
    content: [
      "We implement appropriate technical and organisational security measures to protect personal information from unauthorised access, disclosure, alteration, or destruction.",
      "However, no online system can guarantee absolute security.",
    ],
  },
  {
    id: "your-rights",
    title: "9. Your Rights",
    content: ["Subject to applicable laws, users may have the right to:"],
    bullets: [
      "Access their personal information",
      "Request correction of inaccurate information",
      "Request deletion of personal data",
      "Withdraw consent where applicable",
      "Object to certain processing activities",
    ],
    subsections: [
      {
        content: [
          "Requests may be submitted using the contact information provided below.",
        ],
      },
    ],
  },
  {
    id: "third-party-links",
    title: "10. Third-Party Links",
    content: [
      "Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of external websites.",
      "Users are encouraged to review the privacy policies of any third-party sites they visit.",
    ],
  },
  {
    id: "childrens-privacy",
    title: "11. Children's Privacy",
    content: [
      "Our services are not directed to children under the age of 13. We do not knowingly collect personal information from children.",
    ],
  },
  {
    id: "changes-to-policy",
    title: "12. Changes to This Privacy Policy",
    content: [
      "We may update this Privacy Policy periodically. Any updates will be posted on this page with a revised effective date.",
    ],
  },
  {
    id: "contact-information",
    title: "13. Contact Information",
    content: [
      `${site.legalName}`,
      `Email: ${site.email}`,
      `Website: https://thenex.ai`,
      "For privacy-related inquiries, requests, or concerns, please contact us at the email address listed above.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />
      <div className="border-b border-border pb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-dark">
          Privacy Policy
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-text-secondary">
          <span>Entity: <strong className="text-dark font-medium">{site.legalName}</strong></span>
          <span>•</span>
          <span>Effective Date: <strong className="text-dark font-medium">{effectiveDate}</strong></span>
          <span>•</span>
          <span>Last Updated: <strong className="text-dark font-medium">{lastUpdated}</strong></span>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-12">
        {sections.map((section) => (
          <section key={section.id} id={section.id}>
            <h2 className="text-2xl font-semibold tracking-tight text-dark">
              {section.title}
            </h2>

            {section.content && section.content.length > 0 && (
              <div className="mt-4 flex flex-col gap-3">
                {section.content.map((paragraph, i) => (
                  <p key={i} className="text-base text-text-secondary leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            {section.bullets && section.bullets.length > 0 && (
              <ul className="mt-4 list-disc list-inside space-y-2 text-base text-text-secondary pl-2">
                {section.bullets.map((bullet, i) => (
                  <li key={i} className="leading-relaxed">
                    <span className="text-dark font-medium">{bullet}</span>
                  </li>
                ))}
              </ul>
            )}

            {section.subsections && section.subsections.length > 0 && (
              <div className="mt-6 flex flex-col gap-6">
                {section.subsections.map((sub, i) => (
                  <div key={i} className="bg-surface/50 p-5 rounded-xl border border-border/50">
                    {sub.subtitle && (
                      <h3 className="text-lg font-medium text-dark mb-3">
                        {sub.subtitle}
                      </h3>
                    )}
                    {sub.content && (
                      <div className="flex flex-col gap-2 mb-3">
                        {sub.content.map((p, j) => (
                          <p key={j} className="text-base text-text-secondary leading-relaxed">
                            {p}
                          </p>
                        ))}
                      </div>
                    )}
                    {sub.bullets && (
                      <ul className="list-disc list-inside space-y-1.5 text-base text-text-secondary pl-2">
                        {sub.bullets.map((bullet, j) => (
                          <li key={j} className="leading-relaxed">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-secondary">
        <p>Nex.ai Solutions LLP — All Rights Reserved.</p>
        <p>Last Updated: {lastUpdated}</p>
      </div>
    </div>
  );
}

