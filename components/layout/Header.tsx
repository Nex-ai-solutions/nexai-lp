"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { solutionsNav, industriesNav, resourcesNav } from "@/lib/data/nav";
import { site } from "@/lib/data/site";

type MenuKey = "solutions" | "industries" | "resources" | null;

export function Header() {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Define which pages use the dark theme navbar
  const isDarkPage = pathname === "/";

  // Dynamic classes based on theme
  const headerBg = isDarkPage ? "bg-[#0a0a0c]/80 border-white/5" : "bg-white/90 border-border shadow-sm";
  const logoSrc = isDarkPage ? "/assets/brand/logo1.svg" : "/assets/brand/logo0.svg";
  const navItemClass = isDarkPage ? "text-white/80 hover:text-white" : "text-text-secondary hover:text-dark";
  
  // Mobile classes
  const mobileBg = isDarkPage ? "bg-[#0a0a0c] border-white/5" : "bg-white border-border shadow-elevated";
  const mobileMenuBtn = isDarkPage ? "text-white/80 hover:text-white" : "text-dark/80 hover:text-dark";

  return (
    <header className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${headerBg}`}>
      <Container className="flex items-center justify-between py-3">
        <Link href="/" className="inline-block py-1">
          <Image
            src={logoSrc}
            alt={site.name}
            width={161}
            height={55}
            priority
            className="h-8 md:h-9 w-auto transition-all"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-1" onMouseLeave={() => setOpenMenu(null)}>
          <NavDropdown
            label="Solutions"
            href="/solutions"
            open={openMenu === "solutions"}
            onEnter={() => setOpenMenu("solutions")}
            isDark={isDarkPage}
          >
            <div className="grid grid-cols-1 gap-1 p-3 w-80">
              {solutionsNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg p-3 transition-colors ${isDarkPage ? "hover:bg-white/5" : "hover:bg-surface"}`}
                  onClick={() => setOpenMenu(null)}
                >
                  <div className={`text-sm font-medium ${isDarkPage ? "text-white/90" : "text-dark"}`}>{item.label}</div>
                  <div className={`text-sm mt-0.5 ${isDarkPage ? "text-white/50" : "text-text-secondary"}`}>{item.description}</div>
                </Link>
              ))}
              <Link
                href="/solutions"
                className={`rounded-lg p-3 border-t mt-1 pt-3 text-sm font-medium text-primary transition-colors ${isDarkPage ? "border-white/10 hover:bg-white/5" : "border-border hover:bg-surface"}`}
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
            isDark={isDarkPage}
          >
            <div className="grid grid-cols-2 gap-1 p-3 w-72">
              {industriesNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-2 text-sm transition-colors ${isDarkPage ? "text-white/80 hover:text-white hover:bg-white/5" : "text-text-secondary hover:text-dark hover:bg-surface"}`}
                  onClick={() => setOpenMenu(null)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/industries"
                className={`col-span-2 rounded-lg px-3 py-2 border-t mt-1 pt-3 text-sm font-medium text-primary transition-colors ${isDarkPage ? "border-white/10 hover:bg-white/5" : "border-border hover:bg-surface"}`}
                onClick={() => setOpenMenu(null)}
              >
                View all Industries →
              </Link>
            </div>
          </NavDropdown>

          <Link
            href="/projects"
            className={`px-4 py-2 text-sm font-medium transition-colors ${navItemClass}`}
          >
            Projects
          </Link>

          <NavDropdown
            label="Resources"
            href="/resources"
            open={openMenu === "resources"}
            onEnter={() => setOpenMenu("resources")}
            isDark={isDarkPage}
          >
            <div className="grid grid-cols-1 gap-1 p-3 w-56">
              {resourcesNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-2 text-sm transition-colors ${isDarkPage ? "text-white/80 hover:text-white hover:bg-white/5" : "text-text-secondary hover:text-dark hover:bg-surface"}`}
                  onClick={() => setOpenMenu(null)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/resources"
                className={`rounded-lg px-3 py-2 border-t mt-1 pt-3 text-sm font-medium text-primary transition-colors ${isDarkPage ? "border-white/10 hover:bg-white/5" : "border-border hover:bg-surface"}`}
                onClick={() => setOpenMenu(null)}
              >
                View all Resources →
              </Link>
            </div>
          </NavDropdown>

          <Link
            href="/about"
            className={`px-4 py-2 text-sm font-medium transition-colors ${navItemClass}`}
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
          className={`lg:hidden p-2 transition-colors ${mobileMenuBtn}`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {mobileOpen && (
        <div className={`lg:hidden border-t ${mobileBg}`}>
          <Container className="py-4 flex flex-col gap-1">
            <MobileSection title="Solutions" href="/solutions" items={solutionsNav} close={() => setMobileOpen(false)} isDark={isDarkPage} />
            <MobileSection title="Industries" href="/industries" items={industriesNav} close={() => setMobileOpen(false)} isDark={isDarkPage} />
            <Link
              href="/projects"
              className={`px-3 py-3 text-sm font-medium border-t transition-colors ${isDarkPage ? "text-white/80 hover:text-white border-white/5" : "text-text-secondary hover:text-dark border-border"}`}
              onClick={() => setMobileOpen(false)}
            >
              Projects
            </Link>
            <MobileSection title="Resources" href="/resources" items={resourcesNav} close={() => setMobileOpen(false)} isDark={isDarkPage} />
            <Link
              href="/about"
              className={`px-3 py-3 text-sm font-medium border-t transition-colors ${isDarkPage ? "text-white/80 hover:text-white border-white/5" : "text-text-secondary hover:text-dark border-border"}`}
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
  isDark,
}: {
  label: string;
  href: string;
  open: boolean;
  onEnter: () => void;
  children: React.ReactNode;
  isDark: boolean;
}) {
  const navItemClass = isDark ? "text-white/80 hover:text-white" : "text-text-secondary hover:text-dark";
  const dropdownBgClass = isDark ? "border-white/10 bg-[#0a0a0c]" : "border-border bg-white";

  return (
    <div className="relative" onMouseEnter={onEnter}>
      <Link
        href={href}
        className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors ${navItemClass}`}
        aria-expanded={open}
      >
        {label}
        <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </Link>
      {open && (
        <div className="absolute left-0 top-full pt-2">
          <div className={`rounded-card border shadow-elevated ${dropdownBgClass}`}>{children}</div>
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
  isDark,
}: {
  title: string;
  href: string;
  items: { label: string; href: string }[];
  close: () => void;
  isDark: boolean;
}) {
  const itemClass = isDark ? "text-white/80 hover:text-white hover:bg-white/5" : "text-text-secondary hover:text-dark hover:bg-surface";
  
  return (
    <div className={`border-t pt-3 mt-2 first:border-t-0 first:mt-0 first:pt-0 ${isDark ? "border-white/5" : "border-border"}`}>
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
          className={`block px-3 py-2 text-sm rounded-lg transition-colors ${itemClass}`}
          onClick={close}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
