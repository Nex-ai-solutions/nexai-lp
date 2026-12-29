import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/data/site";
import { solutions } from "@/lib/data/solutions";
import { ORGANIZATION_ID, WEBSITE_ID, absoluteUrl } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = `AI, Software & STEM Robotics in Malappuram, Kerala | ${site.name}`;
const description =
  "Nex.ai Solutions LLP builds AI automation, custom software, and digital growth systems for businesses, and robotics and STEM labs for schools. Based in Malappuram, Kerala.";
const ogImage = {
  url: "/assets/brand/og-preview.jpg",
  width: 1200,
  height: 630,
  alt: `${site.legalName}: AI, automation, software and STEM education`,
};

// No canonical here: child pages would inherit it. Icons come from the app/ icon files.
export const metadata: Metadata = {
  title: { default: title, template: `%s | ${site.name}` },
  description,
  metadataBase: new URL(site.url),
  applicationName: site.name,
  openGraph: {
    title,
    description,
    siteName: site.name,
    type: "website",
    locale: "en_IN",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORGANIZATION_ID,
      name: site.name,
      legalName: site.legalName,
      description,
      url: site.url,
      logo: absoluteUrl("/assets/brand/icon-512.png"),
      image: absoluteUrl(ogImage.url),
      telephone: site.phone,
      email: site.email,
      address: { "@type": "PostalAddress", ...site.postalAddress },
      geo: { "@type": "GeoCoordinates", ...site.geo },
      hasMap: site.mapUrl,
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "State", name: "Kerala" },
        ...["Malappuram", "Kozhikode", "Thrissur", "Kochi"].map((name) => ({ "@type": "City", name })),
      ],
      // Keep in step with site.workingHours.
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:00",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: site.phone,
        email: site.email,
        availableLanguage: ["English", "Malayalam"],
      },
      knowsAbout: solutions.map((solution) => solution.name),
      sameAs: site.social.map((profile) => profile.href),
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: site.name,
      alternateName: site.legalName,
      url: site.url,
      inLanguage: "en-IN",
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={siteJsonLd} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-btn focus:bg-white focus:px-4 focus:py-3 focus:font-medium focus:text-dark focus:shadow-elevated"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none!">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
