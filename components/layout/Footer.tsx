import Image from "next/image";
import Link from "next/link";
import { Container } from "../ui/Container";
import { footerNav } from "@/lib/data/nav";
import { site } from "@/lib/data/site";
import { NewsletterForm } from "../sections/NewsletterForm";

const contactLinkClass = "inline-block py-1 hover:text-white transition-colors";

export function Footer() {
  return (
    <footer className="bg-[#0a0a0c] text-white relative overflow-hidden z-20 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.8)]">
      {/* Bottom Glow */}
      <div className="absolute -bottom-[200px] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#ff0044]/20 rounded-full blur-[120px] pointer-events-none"></div>

      <Container className="relative z-10">
        <div className="py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-10">
          <div className="min-w-0 col-span-2 md:col-span-4 lg:col-span-2">
            <Link href="/" className="inline-block">
              <Image
                src="/assets/brand/logo1.svg"
                alt={`${site.name} home`}
                width={452}
                height={154}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-4 text-sm text-white/70 max-w-xs">{site.description}</p>
            <address className="mt-5 not-italic text-sm text-white/70 max-w-xs flex flex-col items-start gap-1">
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className={contactLinkClass}>
                {site.address}
              </a>
              <a href={`tel:${site.phone}`} className={contactLinkClass}>
                {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`} className={contactLinkClass}>
                {site.email}
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className={contactLinkClass}
              >
                Chat on WhatsApp
              </a>
            </address>
            <div className="mt-6">
              <NewsletterForm dark />
            </div>
          </div>

          <nav aria-label="Footer" className="contents">
            <FooterColumn title="Solutions" items={footerNav.solutions} />
            <FooterColumn title="Industries" items={footerNav.industries} />
            <FooterColumn title="Resources" items={footerNav.resources} />
            <FooterColumn title="Company" items={footerNav.company} />
          </nav>
        </div>

        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>
            &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {footerNav.legal.map((item) => (
              <Link key={item.href} href={item.href} className="py-1 hover:text-white transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {site.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 hover:text-white transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div className="min-w-0">
      <h2 className="text-sm font-semibold text-white mb-3">{title}</h2>
      <ul className="flex flex-col gap-1">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="inline-block py-1 text-sm text-white/70 hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
