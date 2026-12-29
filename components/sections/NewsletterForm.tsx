"use client";

import { SyntheticEvent, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { HONEYPOT_FIELD, mailtoUrl, validateNewsletter, whatsappUrl } from "@/lib/contact";
import { submitForm } from "@/lib/contact-client";

export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const [status, setStatus] = useState<"idle" | "pending" | "sent" | "failed">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (status === "sent" || status === "failed") statusRef.current?.focus();
  }, [status]);

  function showError(message: string) {
    setStatus("idle");
    setError(message);
    inputRef.current?.focus();
  }

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "pending") return;
    const values = Object.fromEntries(new FormData(e.currentTarget));
    const check = validateNewsletter(values);
    if (!check.ok) return showError(check.errors.email ?? "Enter a valid email address.");

    setError("");
    setStatus("pending");
    const result = await submitForm("/api/newsletter", values);
    if (result.status === "invalid") {
      showError(result.errors.email ?? "Enter a valid email address.");
    } else {
      setStatus(result.status);
    }
  }

  const mutedText = dark ? "text-white/70" : "text-text-secondary";
  const errorText = dark ? "text-rose-300" : "text-primary-dark";
  const request = "Hi, please add me to the Nex.ai newsletter.";

  if (status === "sent") {
    return (
      <p
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className={`text-sm ${dark ? "text-white/80" : "text-text-secondary"}`}
      >
        Thanks. Your subscription request has been sent to our team.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      method="post"
      action="/api/newsletter"
      noValidate
      className="w-full max-w-sm text-left"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${id}-hp`}>Leave this field blank</label>
        <input id={`${id}-hp`} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-2 min-[400px]:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          ref={inputRef}
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          placeholder="you@company.com"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error ${id}-consent` : `${id}-consent`}
          onChange={() => setError("")}
          className={`h-11 w-full min-w-0 min-[400px]:w-auto min-[400px]:flex-1 rounded-btn px-4 text-base md:text-sm border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
            dark
              ? "bg-white/5 text-white placeholder:text-white/60"
              : "bg-white text-dark placeholder:text-text-secondary"
          } ${error ? "border-primary" : dark ? "border-white/15" : "border-border"}`}
        />
        <button
          type="submit"
          disabled={status === "pending"}
          className="h-11 shrink-0 px-5 rounded-btn bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "pending" ? "Sending…" : "Subscribe"}
        </button>
      </div>

      {error && (
        <p id={`${id}-error`} className={`mt-2 text-sm ${errorText}`}>
          {error}
        </p>
      )}

      {status === "failed" && (
        <p ref={statusRef} tabIndex={-1} role="alert" className={`mt-2 text-sm ${errorText}`}>
          We couldn&apos;t confirm your request was sent. Please try again, or ask us on{" "}
          <a href={whatsappUrl(request)} target="_blank" rel="noopener noreferrer" className="underline">
            WhatsApp
          </a>{" "}
          or by{" "}
          <a href={mailtoUrl("Newsletter subscription request", request)} className="underline">
            email
          </a>
          .
        </p>
      )}

      <p id={`${id}-consent`} className={`mt-2 text-xs leading-relaxed ${mutedText}`}>
        By subscribing, you agree to our{" "}
        <Link href="/privacy-policy" className="underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
