"use client";

import Image from "next/image";
import Link from "next/link";
import { type FocusEvent, type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { solutionsNav, industriesNav, resourcesNav } from "@/lib/data/nav";
import { site } from "@/lib/data/site";

type MenuKey = "solutions" | "industries" | "resources";

const MOBILE_MENU_ID = "mobile-menu";

/** "page" for the current page, "true" for the section that contains it. */
function ariaCurrent(pathname: string, href: string) {
  if (pathname === href) return "page" as const;
  return pathname.startsWith(`${href}/`) ? ("true" as const) : undefined;
}

/** True when focus moved to an element outside the one that handles the blur event. */
function focusLeft(e: FocusEvent<HTMLElement>) {
  return e.relatedTarget !== null && !e.currentTarget.contains(e.relatedTarget);
}

export function HeaderNav({ darkPaths }: { darkPaths: string[] }) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  // Close every menu on navigation, browser back and forward included.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!openMenu && !mobileOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      const active = document.activeElement;
      if (mobileOpen) {
        mobileToggleRef.current?.focus();
      } else {
        // Focus must not stay inside a panel that is about to be hidden.
        active
          ?.closest("[data-nav-dropdown]")
          ?.querySelector<HTMLButtonElement>("button[aria-controls]")
          ?.focus();
      }
      setOpenMenu(null);
      setMobileOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [openMenu, mobileOpen]);

  const isDark = darkPaths.includes(pathname);
  const closeMenu = () => setOpenMenu(null);
  const closeMobile = () => setMobileOpen(false);

  const headerBg = isDark ? "bg-[#0a0a0c] border-white/5" : "bg-white/95 border-border shadow-sm";
  const navItemClass = isDark
    ? "text-white/80 hover:text-white aria-[current]:text-white"
    : "text-text-secondary hover:text-dark aria-[current]:text-dark";
  const panelItemClass = isDark
    ? "text-white/80 hover:text-white hover:bg-white/5 aria-[current]:text-white"
    : "text-text-secondary hover:text-dark hover:bg-surface aria-[current]:text-dark";
  const viewAllClass = isDark
    ? "text-primary-light border-white/10 hover:bg-white/5"
    : "text-primary border-border hover:bg-surface";
  const mobileLinkClass = `px-3 py-3 text-sm font-medium border-t transition-colors ${navItemClass} ${
    isDark ? "border-white/5" : "border-border"
  }`;

  const dropdown = (key: MenuKey) => ({
    id: `nav-${key}`,
    href: `/${key}`,
    current: ariaCurrent(pathname, `/${key}`),
    open: openMenu === key,
    onOpen: () => setOpenMenu(key),
    onClose: () => setOpenMenu((menu) => (menu === key ? null : menu)),
    linkClass: navItemClass,
    isDark,
  });

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${headerBg}`}
      onBlur={(e) => {
        if (focusLeft(e)) closeMobile();
      }}
    >
      <Container className="flex items-center justify-between py-3">
        <Link href="/" className="inline-block py-1">
          <Image
            src={isDark ? "/assets/brand/logo1.svg" : "/assets/brand/logo0.svg"}
            alt={`${site.name} home`}
            width={161}
            height={55}
            loading="eager"
            className="h-8 md:h-9 w-auto"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
          <NavDropdown label="Solutions" {...dropdown("solutions")}>
            <div className="grid grid-cols-1 gap-1 p-3 w-80">
              {solutionsNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={ariaCurrent(pathname, item.href)}
                  className={`rounded-lg p-3 transition-colors ${isDark ? "hover:bg-white/5" : "hover:bg-surface"}`}
                  onClick={closeMenu}
                >
                  <div className={`text-sm font-medium ${isDark ? "text-white/90" : "text-dark"}`}>{item.label}</div>
                  <div className={`text-sm mt-0.5 ${isDark ? "text-white/60" : "text-text-secondary"}`}>
                    {item.description}
                  </div>
                </Link>
              ))}
              <Link
                href="/solutions"
                className={`rounded-lg p-3 border-t mt-1 text-sm font-medium transition-colors ${viewAllClass}`}
                onClick={closeMenu}
              >
                View all Solutions →
              </Link>
            </div>
          </NavDropdown>

          <NavDropdown label="Industries" {...dropdown("industries")}>
            <PanelGrid
              items={industriesNav}
              viewAll={{ label: "View all Industries", href: "/industries" }}
              pathname={pathname}
              itemClass={panelItemClass}
              viewAllClass={viewAllClass}
              onNavigate={closeMenu}
            />
          </NavDropdown>

          <Link
            href="/projects"
            aria-current={ariaCurrent(pathname, "/projects")}
            className={`px-4 py-2 text-sm font-medium transition-colors ${navItemClass}`}
          >
            Projects
          </Link>

          <NavDropdown label="Resources" {...dropdown("resources")}>
            <PanelGrid
              items={resourcesNav}
              viewAll={{ label: "View all Resources", href: "/resources" }}
              pathname={pathname}
              itemClass={panelItemClass}
              viewAllClass={viewAllClass}
              onNavigate={closeMenu}
            />
          </NavDropdown>

          <Link
            href="/about"
            aria-current={ariaCurrent(pathname, "/about")}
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
          ref={mobileToggleRef}
          type="button"
          className={`lg:hidden p-2 -mr-2 transition-colors ${
            isDark ? "text-white/80 hover:text-white" : "text-dark/80 hover:text-dark"
          }`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls={MOBILE_MENU_ID}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      <div
        id={MOBILE_MENU_ID}
        hidden={!mobileOpen}
        className={`lg:hidden absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-y shadow-elevated ${
          isDark ? "bg-[#0a0a0c] border-white/5" : "bg-white border-border"
        }`}
      >
        <Container className="py-4">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            <MobileSection title="Solutions" href="/solutions" items={solutionsNav} pathname={pathname} close={closeMobile} itemClass={panelItemClass} isDark={isDark} />
            <MobileSection title="Industries" href="/industries" items={industriesNav} pathname={pathname} close={closeMobile} itemClass={panelItemClass} isDark={isDark} />
            <MobileSection title="Resources" href="/resources" items={resourcesNav} pathname={pathname} close={closeMobile} itemClass={panelItemClass} isDark={isDark} />
            <Link href="/projects" aria-current={ariaCurrent(pathname, "/projects")} className={`mt-2 ${mobileLinkClass}`} onClick={closeMobile}>
              Projects
            </Link>
            <Link href="/about" aria-current={ariaCurrent(pathname, "/about")} className={mobileLinkClass} onClick={closeMobile}>
              About
            </Link>
          </nav>
          <div className="pt-3">
            <Button href="/contact" className="w-full" onClick={closeMobile}>
              Book a Consultation
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}

function NavDropdown({
  id,
  label,
  href,
  current,
  open,
  onOpen,
  onClose,
  linkClass,
  isDark,
  children,
}: {
  id: string;
  label: string;
  href: string;
  current: "page" | "true" | undefined;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  linkClass: string;
  isDark: boolean;
  children: ReactNode;
}) {
  function handleToggle(e: MouseEvent<HTMLButtonElement>) {
    // A mouse has already opened the menu by hovering, so its click must not close it again.
    const isMouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
    if (open && !isMouse) onClose();
    else onOpen();
  }

  return (
    <div
      data-nav-dropdown
      className="relative flex items-center"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") onOpen();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") onClose();
      }}
      onBlur={(e) => {
        if (focusLeft(e)) onClose();
      }}
    >
      <Link
        href={href}
        aria-current={current}
        className={`py-2 pl-4 text-sm font-medium transition-colors ${linkClass}`}
        onClick={onClose}
      >
        {label}
      </Link>
      <button
        type="button"
        aria-label={`${label} menu`}
        aria-expanded={open}
        aria-controls={id}
        className={`py-2.5 pl-1 pr-4 transition-colors ${linkClass}`}
        onClick={handleToggle}
      >
        <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div id={id} hidden={!open} className="absolute left-0 top-full pt-2">
        <div
          className={`rounded-card border shadow-elevated ${
            isDark ? "border-white/10 bg-[#0a0a0c]" : "border-border bg-white"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function PanelGrid({
  items,
  viewAll,
  pathname,
  itemClass,
  viewAllClass,
  onNavigate,
}: {
  items: { label: string; href: string }[];
  viewAll: { label: string; href: string };
  pathname: string;
  itemClass: string;
  viewAllClass: string;
  onNavigate: () => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-1 p-3 w-72">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={ariaCurrent(pathname, item.href)}
          className={`rounded-lg px-3 py-2 text-sm transition-colors ${itemClass}`}
          onClick={onNavigate}
        >
          {item.label}
        </Link>
      ))}
      <Link
        href={viewAll.href}
        className={`col-span-2 rounded-lg px-3 pb-2 pt-3 border-t mt-1 text-sm font-medium transition-colors ${viewAllClass}`}
        onClick={onNavigate}
      >
        {viewAll.label} →
      </Link>
    </div>
  );
}

function MobileSection({
  title,
  href,
  items,
  pathname,
  close,
  itemClass,
  isDark,
}: {
  title: string;
  href: string;
  items: { label: string; href: string }[];
  pathname: string;
  close: () => void;
  itemClass: string;
  isDark: boolean;
}) {
  return (
    <div
      className={`border-t pt-3 mt-2 first:border-t-0 first:mt-0 first:pt-0 ${isDark ? "border-white/5" : "border-border"}`}
    >
      <Link
        href={href}
        aria-current={ariaCurrent(pathname, href)}
        onClick={close}
        className={`block px-3 py-1.5 text-xs font-medium uppercase tracking-wide ${
          isDark ? "text-primary-light" : "text-primary"
        }`}
      >
        {title} — view all
      </Link>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={ariaCurrent(pathname, item.href)}
          className={`block px-3 py-2 text-sm rounded-lg transition-colors ${itemClass}`}
          onClick={close}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
