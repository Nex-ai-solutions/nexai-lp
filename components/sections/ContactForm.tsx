"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";

const interests = [
  "Software Development",
  "AI & Automation",
  "Digital Growth",
  "STEM Education",
  "Other",
];

export function ContactForm({ dark = false }: { dark?: boolean }) {
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  const inputClasses = dark
    ? "w-full rounded-btn px-4 h-11 text-sm outline-none border bg-white/5 border-white/10 text-white placeholder:text-white/40 focus-visible:border-primary focus-visible:bg-white/10 transition-colors"
    : "w-full rounded-btn px-4 h-11 text-sm outline-none border bg-white border-border text-dark placeholder:text-text-secondary focus-visible:border-primary transition-colors";

  const labelClasses = dark
    ? "block text-sm font-medium text-white/90 mb-1.5"
    : "block text-sm font-medium text-dark mb-1.5";

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitted");
  }

  if (status === "submitted") {
    return (
      <div
        role="status"
        aria-live="polite"
        className={
          dark
            ? "glass-panel-dark p-8 rounded-card text-center"
            : "rounded-card border border-border bg-white p-8 shadow-card text-center"
        }
      >
        <h3 className={`text-xl font-semibold ${dark ? "text-white" : "text-dark"}`}>Message sent</h3>
        <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-white/70" : "text-text-secondary"}`}>
          Thanks for reaching out — a member of our team will get back to you
          within one business day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={
        dark
          ? "glass-panel-dark p-8 rounded-card flex flex-col gap-5"
          : "rounded-card border border-border bg-white p-8 shadow-card flex flex-col gap-5"
      }
    >
      {/* Honeypot field for basic spam protection — hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company-website">Leave this field blank</label>
        <input
          id="company-website"
          name="company-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClasses}>
            Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Full Name"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClasses}>
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="email"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClasses}>
            Phone (optional)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Whatsapp number"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="company" className={labelClasses}>
            Company (optional)
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company name"
            className={inputClasses}
          />
        </div>
      </div>

      <div>
        <label htmlFor="interest" className={labelClasses}>
          What are you interested in? *
        </label>
        <select
          id="interest"
          name="interest"
          required
          defaultValue=""
          className={`${inputClasses} appearance-none`}
        >
          <option value="" disabled className={dark ? "bg-[#0a0a0c] text-white" : ""}>
            Select an area
          </option>
          {interests.map((interest) => (
            <option key={interest} value={interest} className={dark ? "bg-[#0a0a0c] text-white" : ""}>
              {interest}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClasses}>
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us a bit about what you're trying to solve..."
          className={`${inputClasses} h-auto py-3 resize-none`}
        />
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto self-start">
        Send Message
      </Button>
    </form>
  );
}
