import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { solutions } from "@/lib/data/solutions";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist or has moved.",
};

const links = [
  ...solutions.map((s) => ({ label: s.name, href: `/solutions/${s.slug}` })),
  { label: "Projects", href: "/projects" },
  { label: "Resources", href: "/resources" },
];

export default function NotFound() {
  return (
    <Container className="py-20 md:py-28">
      <p className="text-sm font-semibold text-primary">Error 404</p>
      <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-dark">Page not found</h1>
      <p className="mt-4 max-w-xl text-lg text-text-secondary">
        This page does not exist or has moved. Go back to the homepage, or pick one of the pages below.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Button href="/">Go to homepage</Button>
        <Button href="/contact" variant="secondary">
          Contact us
        </Button>
      </div>
      <nav aria-label="Popular pages" className="mt-14 border-t border-border pt-8">
        <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-block py-2 font-medium text-dark underline-offset-4 hover:text-primary hover:underline"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  );
}
