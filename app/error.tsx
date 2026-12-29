"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/data/site";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="py-20 md:py-28">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-dark">This page failed to load</h1>
      <p className="mt-4 max-w-xl text-lg text-text-secondary">
        Try again. If it keeps failing, email{" "}
        <a href={`mailto:${site.email}`} className="font-medium text-primary underline underline-offset-4">
          {site.email}
        </a>
        {error.digest ? ` and quote reference ${error.digest}` : ""}.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Button onClick={retry}>Try again</Button>
        <Button href="/" variant="secondary">
          Go to homepage
        </Button>
        <Button href="/contact" variant="secondary">
          Contact us
        </Button>
      </div>
    </Container>
  );
}
