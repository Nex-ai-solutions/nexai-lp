"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitted");
  }

  if (status === "submitted") {
    return (
      <p className={`text-sm ${dark ? "text-white/80" : "text-text-secondary"}`}>
        Thanks — you&apos;re subscribed.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 max-w-sm">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="you@company.com"
        className={`flex-1 rounded-btn px-4 h-11 text-sm outline-none border ${
          dark
            ? "bg-white/5 border-white/15 text-white placeholder:text-white/40 focus-visible:border-primary"
            : "bg-white border-border text-dark placeholder:text-text-secondary focus-visible:border-primary"
        }`}
      />
      <button
        type="submit"
        className="h-11 px-5 rounded-btn bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors"
      >
        Subscribe
      </button>
    </form>
  );
}
