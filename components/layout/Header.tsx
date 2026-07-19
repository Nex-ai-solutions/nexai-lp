"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { solutionsNav, industriesNav, resourcesNav } from "@/lib/data/nav";
import { site } from "@/lib/data/site";

type MenuKey = "solutions" | "industries" | "resources" | null;

export function Header() {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur">
      <Container className="flex items-center justify-between py-3">
        <Link href="/" className="inline-block py-1">
          <Image
            src="/assets/brand/logo0.svg"
            alt={site.name}
            width={161}
            height={55}
            priority
            className="h-8 md:h-9 w-auto"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-1" onMouseLeave={() => setOpenMenu(null)}>
          <NavDropdown
            label="Solutions"
            href="/solutions"
            open={openMenu === "solutions"}
            onEnter={() => setOpenMenu("solutions")}
          >
            <div className="grid grid-cols-1 gap-1 p-3 w-80">
              {solutionsNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg p-3 hover:bg-surface transition-colors"
                  onClick={() => setOpenMenu(null)}
                >
                  <div className="text-sm font-medium text-dark">{item.label}</div>
                  <div className="text-sm text-text-secondary mt-0.5">{item.description}</div>
                </Link>
              ))}
              <Link
                href="/solutions"
                className="rounded-lg p-3 border-t border-border mt-1 pt-3 text-sm font-medium text-primary hover:bg-surface transition-colors"
                onClick={() => setOpenMenu(null)}
              >
                View all Solutions →
              </Link>
            </div>
          </NavDropdown>

          <NavDropdown
            label="Industries"
            href="/industries"
            open={openMenu === "industries"}
            onEnter={() => setOpenMenu("industries")}
          >
            <div className="grid grid-cols-2 gap-1 p-3 w-72">
              {industriesNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-sm text-dark hover:bg-surface transition-colors"
                  onClick={() => setOpenMenu(null)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/industries"
                className="col-span-2 rounded-lg px-3 py-2 border-t border-border mt-1 pt-3 text-sm font-medium text-primary hover:bg-surface transition-colors"
                onClick={() => setOpenMenu(null)}
              >
                View all Industries →
              </Link>
            </div>
          </NavDropdown>

          <Link
            href="/projects"
            className="px-4 py-2 text-sm font-medium text-dark hover:text-primary transition-colors"
          >
            Projects
          </Link>

          <NavDropdown
            label="Resources"
            href="/resources"
            open={openMenu === "resources"}
            onEnter={() => setOpenMenu("resources")}
          >
            <div className="grid grid-cols-1 gap-1 p-3 w-56">
              {resourcesNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-sm text-dark hover:bg-surface transition-colors"
                  onClick={() => setOpenMenu(null)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/resources"
                className="rounded-lg px-3 py-2 border-t border-border mt-1 pt-3 text-sm font-medium text-primary hover:bg-surface transition-colors"
                onClick={() => setOpenMenu(null)}
              >
                View all Resources →
              </Link>
            </div>
          </NavDropdown>

          <Link
            href="/about"
            className="px-4 py-2 text-sm font-medium text-dark hover:text-primary transition-colors"
          >
            About
          </Link>
        </nav>

        <div className="hidden lg:block">
          <Button href="/contact" size="md">
            Book a Consultation
          </Button>
        </div>

        <button
          className="lg:hidden p-2 text-dark"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-bg">
          <Container className="py-4 flex flex-col gap-1">
            <MobileSection title="Solutions" href="/solutions" items={solutionsNav} close={() => setMobileOpen(false)} />
            <MobileSection title="Industries" href="/industries" items={industriesNav} close={() => setMobileOpen(false)} />
            <Link
              href="/projects"
              className="px-3 py-3 text-sm font-medium text-dark border-t border-border"
              onClick={() => setMobileOpen(false)}
            >
              Projects
            </Link>
            <MobileSection title="Resources" href="/resources" items={resourcesNav} close={() => setMobileOpen(false)} />
            <Link
              href="/about"
              className="px-3 py-3 text-sm font-medium text-dark border-t border-border"
              onClick={() => setMobileOpen(false)}
            >
              About
            </Link>
            <div className="pt-3">
              <Button href="/contact" className="w-full" onClick={() => setMobileOpen(false)}>
                Book a Consultation
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}

function NavDropdown({
  label,
  href,
  open,
  onEnter,
  children,
}: {
  label: string;
  href: string;
  open: boolean;
  onEnter: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="relative" onMouseEnter={onEnter}>
      <Link
        href={href}
        className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-dark hover:text-primary transition-colors"
        aria-expanded={open}
      >
        {label}
        <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </Link>
      {open && (
        <div className="absolute left-0 top-full pt-2">
          <div className="rounded-card border border-border bg-bg shadow-elevated">{children}</div>
        </div>
      )}
    </div>
  );
}

function MobileSection({
  title,
  href,
  items,
  close,
}: {
  title: string;
  href: string;
  items: { label: string; href: string }[];
  close: () => void;
}) {
  return (
    <div className="border-t border-border pt-3 mt-2 first:border-t-0 first:mt-0 first:pt-0">
      <Link
        href={href}
        onClick={close}
        className="block px-3 text-xs font-medium uppercase tracking-wide text-primary mb-1"
      >
        {title} — view all
      </Link>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="block px-3 py-2 text-sm text-dark rounded-lg hover:bg-surface"
          onClick={close}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
