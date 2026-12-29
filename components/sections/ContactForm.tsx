"use client";

import { ReactNode, SyntheticEvent, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  type ContactData,
  type FieldErrors,
  HONEYPOT_FIELD,
  enquiryText,
  interests,
  limits,
  mailtoUrl,
  validateContact,
  whatsappUrl,
} from "@/lib/contact";
import { submitForm } from "@/lib/contact-client";

// In display order: the first one with an error receives focus.
const fieldOrder: (keyof ContactData)[] = [
  "name",
  "email",
  "phone",
  "company",
  "interest",
  "message",
];

export function ContactForm({ dark = false }: { dark?: boolean }) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "pending" | "sent" | "failed">("idle");
  const [errors, setErrors] = useState<FieldErrors<ContactData>>({});
  // What the visitor tried to send, for the prefilled WhatsApp and email links.
  const [unsent, setUnsent] = useState("");

  useEffect(() => {
    if (status === "sent" || status === "failed") statusRef.current?.focus();
  }, [status]);

  function showErrors(next: FieldErrors<ContactData>) {
    setStatus("idle");
    setErrors(next);
    const first = fieldOrder.find((field) => next[field]);
    const element = first && formRef.current?.elements.namedItem(first);
    if (element instanceof HTMLElement) element.focus();
  }

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "pending") return;
    const values = Object.fromEntries(new FormData(e.currentTarget));
    const check = validateContact(values);
    if (!check.ok) return showErrors(check.errors);

    setErrors({});
    setUnsent(enquiryText(check.data));
    setStatus("pending");
    const result = await submitForm("/api/contact", values);
    if (result.status === "invalid") showErrors(result.errors);
    else setStatus(result.status);
  }

  function clearError(e: SyntheticEvent<HTMLFormElement>) {
    const field = (e.target as HTMLInputElement).name as keyof ContactData;
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  }

  const panel = dark
    ? "glass-panel-dark p-6 sm:p-8 rounded-card"
    : "rounded-card border border-border bg-white p-6 sm:p-8 shadow-card";
  const mutedText = dark ? "text-white/70" : "text-text-secondary";
  const errorText = dark ? "text-rose-300" : "text-primary-dark";

  /** Attributes shared by every control, including its link to its error message. */
  function control(field: keyof ContactData, shape: string) {
    const invalid = Boolean(errors[field]);
    const border = invalid ? "border-primary" : dark ? "border-white/10" : "border-border";
    return {
      id: `${id}-${field}`,
      name: field,
      "aria-invalid": invalid || undefined,
      "aria-describedby": invalid ? `${id}-${field}-error` : undefined,
      className: `${shape} w-full rounded-btn text-base md:text-sm border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${border} ${
        dark
          ? "bg-white/5 text-white placeholder:text-white/60 focus-visible:bg-white/10"
          : "bg-white text-dark placeholder:text-text-secondary"
      }`,
    };
  }

  function field(name: keyof ContactData, label: string, input: ReactNode) {
    return (
      <div>
        <label
          htmlFor={`${id}-${name}`}
          className={`block text-sm font-medium mb-1.5 ${dark ? "text-white/90" : "text-dark"}`}
        >
          {label}
        </label>
        {input}
        {errors[name] && (
          <p id={`${id}-${name}-error`} className={`mt-1.5 text-sm ${errorText}`}>
            {errors[name]}
          </p>
        )}
      </div>
    );
  }

  if (status === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className={`${panel} text-center`}>
        <h3 className={`text-xl font-semibold ${dark ? "text-white" : "text-dark"}`}>Message sent</h3>
        <p className={`mt-2 text-sm leading-relaxed ${mutedText}`}>
          Thanks for reaching out — a member of our team will get back to you
          within one business day.
        </p>
      </div>
    );
  }

  const optionClasses = dark ? "bg-[#0a0a0c] text-white" : "";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onChange={clearError}
      method="post"
      action="/api/contact"
      noValidate
      className={`${panel} flex flex-col gap-5`}
    >
      {/* Honeypot field for basic spam protection — hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${id}-hp`}>Leave this field blank</label>
        <input id={`${id}-hp`} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {field(
          "name",
          "Name *",
          <input {...control("name", "h-11 px-4")} type="text" required maxLength={limits.name} autoComplete="name" />,
        )}
        {field(
          "email",
          "Email *",
          <input {...control("email", "h-11 px-4")} type="email" inputMode="email" required maxLength={limits.email} autoComplete="email" placeholder="you@company.com" />,
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {field(
          "phone",
          "Phone (optional)",
          <input {...control("phone", "h-11 px-4")} type="tel" inputMode="tel" maxLength={limits.phone} autoComplete="tel" placeholder="WhatsApp number" />,
        )}
        {field(
          "company",
          "Company (optional)",
          <input {...control("company", "h-11 px-4")} type="text" maxLength={limits.company} autoComplete="organization" />,
        )}
      </div>

      {field(
        "interest",
        "What are you interested in? *",
        <div className="relative">
          <select {...control("interest", "h-11 appearance-none pl-4 pr-10")} required defaultValue="">
            <option value="" disabled className={optionClasses}>
              Select an area
            </option>
            {interests.map((interest) => (
              <option key={interest} value={interest} className={optionClasses}>
                {interest}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={`pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 ${mutedText}`}
          />
        </div>,
      )}

      {field(
        "message",
        "Message *",
        <textarea {...control("message", "resize-y px-4 py-3")} required rows={5} maxLength={limits.message} placeholder="Tell us a bit about what you're trying to solve..." />,
      )}

      {status === "failed" && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className={`rounded-btn border border-primary p-4 text-sm leading-relaxed ${dark ? "text-white" : "text-dark"}`}
        >
          <p className="font-semibold">We couldn&apos;t confirm your message was sent.</p>
          <p className="mt-1">
            Your details are still in the form. Please try again, or send them to us directly:
          </p>
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-2 font-medium">
            <a href={whatsappUrl(unsent)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              Send on WhatsApp
            </a>
            <a href={mailtoUrl("Website enquiry", unsent)} className="underline underline-offset-4">
              Send by email
            </a>
          </p>
        </div>
      )}

      <p className={`text-xs leading-relaxed ${mutedText}`}>
        By sending this form, you agree that we may use these details to respond to you, as
        described in our{" "}
        <Link href="/privacy-policy" className="underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>

      <Button type="submit" size="lg" disabled={status === "pending"} className="w-full sm:w-auto self-start">
        {status === "pending" ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
