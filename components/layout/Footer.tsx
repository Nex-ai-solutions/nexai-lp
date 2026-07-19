import Image from "next/image";
import Link from "next/link";
import { Container } from "../ui/Container";
import { footerNav } from "@/lib/data/nav";
import { site } from "@/lib/data/site";
import { NewsletterForm } from "../sections/NewsletterForm";

export function Footer() {
  return (
    <footer className="bg-[#0a0a0c] text-white relative overflow-hidden z-20 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.8)]">
      {/* Bottom Glow */}
      <div className="absolute -bottom-[200px] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#ff0044]/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <Container className="relative z-10">
        <div className="py-16 grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <Link href="/" className="inline-block">
              <Image
                src="/assets/brand/logo1.svg"
                alt={site.name}
                width={452}
                height={154}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-4 text-sm text-white/60 max-w-xs">{site.description}</p>
            <div className="mt-6">
              <NewsletterForm dark />
            </div>
          </div>

          <FooterColumn title="Solutions" items={footerNav.solutions} />
          <FooterColumn title="Industries" items={footerNav.industries} />
          <FooterColumn title="Company" items={footerNav.company} />
          <FooterColumn title="Resources" items={footerNav.resources} />
        </div>

        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>
            &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {footerNav.legal.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white transition-colors">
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
                className="hover:text-white transition-colors"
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
    <div>
      <div className="text-sm font-semibold text-white mb-4">{title}</div>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-sm text-white/60 hover:text-white transition-colors">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
