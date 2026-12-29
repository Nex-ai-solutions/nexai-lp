import { Metadata } from "next";
import { site } from "@/lib/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "The Terms of Service for using the Nex.ai Solutions LLP website and services, covering payments, intellectual property, liability, and governing law.",
  path: "/terms",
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
    id: "acceptance",
    title: "1. Acceptance of Terms",
    content: [
      `Welcome to ${site.legalName}. By accessing or using our website, products, services, applications, social media pages, or digital platforms, you agree to be bound by these Terms of Service ("Terms").`,
      "If you do not agree with these Terms, please do not use our services.",
    ],
  },
  {
    id: "about-us",
    title: "2. About Nex.ai Solutions LLP",
    content: [`${site.legalName} provides services including, but not limited to:`],
    bullets: [
      "Artificial Intelligence Solutions",
      "Digital Marketing Services",
      "Website Design and Development",
      "Software Development",
      "Automation Services",
      "Branding and Creative Services",
      "Educational Technology Solutions",
      "Business Consulting",
      "Social Media Management",
      "Other technology and digital services",
    ],
  },
  {
    id: "eligibility",
    title: "3. Eligibility",
    content: ["By using our services, you represent that:"],
    bullets: [
      "You are at least 18 years old or have legal parental/guardian consent.",
      "You have the legal authority to enter into this agreement.",
      "All information you provide is accurate and complete.",
    ],
  },
  {
    id: "user-responsibilities",
    title: "4. User Responsibilities",
    content: ["You agree to:"],
    bullets: [
      "Provide accurate information when contacting or registering with us.",
      "Use our services only for lawful purposes.",
      "Not engage in activities that may damage, disrupt, or interfere with our systems.",
      "Not attempt unauthorised access to our platforms or data.",
      "Not use our services for fraudulent, illegal, harmful, or misleading activities.",
    ],
  },
  {
    id: "service-agreements",
    title: "5. Service Agreements",
    content: [
      "Certain services may require separate proposals, contracts, quotations, or service agreements.",
      "In the event of any conflict between these Terms and a signed agreement, the signed agreement shall prevail.",
    ],
  },
  {
    id: "payments-and-fees",
    title: "6. Payments and Fees",
    content: ["Where applicable:"],
    bullets: [
      "Fees for services will be communicated before project commencement.",
      "Payments must be made according to agreed terms.",
      "Delayed payments may result in service suspension or termination.",
      "All fees are non-refundable unless otherwise stated in writing.",
    ],
  },
  {
    id: "intellectual-property",
    title: "7. Intellectual Property",
    content: [
      "Unless otherwise agreed in writing:",
      `Unauthorised use, copying, reproduction, or distribution of our intellectual property is prohibited.`,
    ],
    bullets: [
      `${site.legalName} retains ownership of its trademarks, logos, branding, software, methodologies, templates, and proprietary materials.`,
      "Clients retain ownership of content they provide.",
      "Deliverables may be transferred upon full payment where specified in the service agreement.",
    ],
  },
  {
    id: "third-party-services",
    title: "8. Third-Party Services",
    content: [
      "Our services may integrate with or rely upon third-party platforms, including but not limited to:",
    ],
    bullets: [
      "Meta (Facebook and Instagram)",
      "Google",
      "WhatsApp",
      "LinkedIn",
      "YouTube",
      "Cloud hosting providers",
      "Payment processors",
    ],
    subsections: [
      {
        content: [
          "We are not responsible for the availability, content, policies, or actions of third-party services.",
        ],
      },
    ],
  },
  {
    id: "disclaimer-warranties",
    title: "9. Disclaimer of Warranties",
    content: [
      'Services are provided on an "as is" and "as available" basis.',
      `${site.legalName} makes no warranties regarding:`,
    ],
    bullets: [
      "Continuous availability of services",
      "Error-free operation",
      "Specific business outcomes",
      "Search engine rankings",
      "Advertising performance",
      "Revenue generation",
    ],
    subsections: [
      {
        content: ["Results may vary based on market conditions and user actions."],
      },
    ],
  },
  {
    id: "limitation-of-liability",
    title: "10. Limitation of Liability",
    content: [
      `To the maximum extent permitted by law, ${site.legalName} shall not be liable for:`,
    ],
    bullets: [
      "Indirect damages",
      "Consequential damages",
      "Loss of profits",
      "Loss of business opportunities",
      "Data loss",
      "Service interruptions",
    ],
    subsections: [
      {
        content: [
          "Our total liability shall not exceed the amount paid by the client for the specific service giving rise to the claim.",
        ],
      },
    ],
  },
  {
    id: "indemnification",
    title: "11. Indemnification",
    content: [
      `You agree to indemnify and hold harmless ${site.legalName}, its partners, employees, contractors, and affiliates from claims, liabilities, damages, and expenses arising from:`,
    ],
    bullets: [
      "Your misuse of our services",
      "Violation of these Terms",
      "Violation of any applicable law",
      "Infringement of third-party rights",
    ],
  },
  {
    id: "termination",
    title: "12. Termination",
    content: [
      "We reserve the right to suspend or terminate access to our services at any time if:",
    ],
    bullets: [
      "These Terms are violated.",
      "Fraudulent or illegal activity is suspected.",
      "Required payments are not made.",
      "Continued service poses legal or operational risks.",
    ],
  },
  {
    id: "privacy",
    title: "13. Privacy",
    content: [
      "Our Privacy Policy also governs your use of our services.",
      "By using our services, you acknowledge that you have read and understood our Privacy Policy.",
    ],
  },
  {
    id: "governing-law",
    title: "14. Governing Law",
    content: [
      "These Terms shall be governed by and interpreted in accordance with the laws of India.",
      "Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts located in Kerala, India.",
    ],
  },
  {
    id: "changes-to-terms",
    title: "15. Changes to Terms",
    content: [
      `${site.legalName} may update these Terms from time to time.`,
      "Updated versions will be posted on our website with a revised effective date.",
      "Continued use of our services after changes are published constitutes acceptance of the updated Terms.",
    ],
  },
  {
    id: "contact-information",
    title: "16. Contact Information",
    content: [
      `${site.legalName}`,
      `Email: ${site.email}`,
      `Website: https://thenex.ai`,
      "For questions regarding these Terms of Service, please contact us using the details above.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
        ])}
      />
      <div className="border-b border-border pb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-dark">
          Terms of Service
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

