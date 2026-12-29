import { site } from "@/lib/data/site";

/** Validation and fallback links shared by the browser forms and the API routes. */

export const interests = [
  "Software Development",
  "AI & Automation",
  "Digital Growth",
  "STEM Education",
  "Other",
];

/** Hidden field that people never see; anything in it means the sender is a bot. */
export const HONEYPOT_FIELD = "hp_leave_blank";

export const limits = { name: 100, email: 254, phone: 30, company: 120, message: 5000 };

export type ContactData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  message: string;
};
export type NewsletterData = { email: string };

export type FieldErrors<T> = Partial<Record<keyof T, string>>;
export type Validation<T> = { ok: true; data: T } | { ok: false; errors: FieldErrors<T> };

// Excludes whitespace, control characters and list/display-name syntax, so a value
// can never carry a second recipient or an extra header.
const EMAIL =
  /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,61}[a-z0-9]$/i;
const LINE_BREAK_OR_CONTROL = /[\p{Cc}\p{Zl}\p{Zp}]/u;
const PHONE = /^\+?[\d\s().-]+$/;

function read(input: unknown, key: string): unknown {
  return typeof input === "object" && input !== null
    ? (input as Record<string, unknown>)[key]
    : undefined;
}

/** Returns the trimmed value, or an error. `undefined` counts as empty. */
function singleLine(
  raw: unknown,
  label: string,
  max: number,
): { value: string; error?: string } {
  if (raw === undefined) return { value: "" };
  if (typeof raw !== "string") return { value: "", error: `${label} is not valid.` };
  const value = raw.trim();
  if (LINE_BREAK_OR_CONTROL.test(value)) {
    return { value, error: `${label} contains characters that are not allowed.` };
  }
  if (value.length > max) return { value, error: `${label} must be ${max} characters or fewer.` };
  return { value };
}

function checkEmail(raw: unknown): { value: string; error?: string } {
  const email = singleLine(raw, "Email", limits.email);
  if (email.error) return email;
  if (!email.value) return { value: "", error: "Enter your email address." };
  if (!EMAIL.test(email.value) || email.value.lastIndexOf("@") > 64) {
    return { value: email.value, error: "Enter a valid email address, like name@example.com." };
  }
  return email;
}

export function validateContact(input: unknown): Validation<ContactData> {
  const errors: FieldErrors<ContactData> = {};

  const name = singleLine(read(input, "name"), "Name", limits.name);
  if (name.error) errors.name = name.error;
  else if (!name.value) errors.name = "Enter your name.";

  const email = checkEmail(read(input, "email"));
  if (email.error) errors.email = email.error;

  const phone = singleLine(read(input, "phone"), "Phone", limits.phone);
  if (phone.error) errors.phone = phone.error;
  else if (phone.value) {
    const digits = phone.value.replace(/\D/g, "").length;
    if (!PHONE.test(phone.value) || digits < 7 || digits > 15) {
      errors.phone = "Enter a valid phone number, or leave this blank.";
    }
  }

  const company = singleLine(read(input, "company"), "Company", limits.company);
  if (company.error) errors.company = company.error;

  const interest = read(input, "interest");
  if (typeof interest !== "string" || !interests.includes(interest)) {
    errors.interest = "Select the area you are interested in.";
  }

  const rawMessage = read(input, "message");
  let message = "";
  if (rawMessage !== undefined && typeof rawMessage !== "string") {
    errors.message = "Message is not valid.";
  } else {
    message = (rawMessage ?? "")
      .replace(/\r\n?/g, "\n")
      .replace(/(?![\n\t])\p{Cc}/gu, "")
      .trim();
    if (!message) errors.message = "Tell us a little about your project.";
    else if (message.length > limits.message) {
      errors.message = `Message must be ${limits.message} characters or fewer.`;
    }
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    data: {
      name: name.value,
      email: email.value,
      phone: phone.value,
      company: company.value,
      interest: interest as string,
      message,
    },
  };
}

export function validateNewsletter(input: unknown): Validation<NewsletterData> {
  const email = checkEmail(read(input, "email"));
  return email.error
    ? { ok: false, errors: { email: email.error } }
    : { ok: true, data: { email: email.value } };
}

export function whatsappUrl(text?: string) {
  const base = `https://wa.me/${site.phone.replace(/\D/g, "")}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function mailtoUrl(subject?: string, body?: string) {
  const query = [
    subject && `subject=${encodeURIComponent(subject)}`,
    body && `body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`,
  ].filter(Boolean);
  return `mailto:${site.email}${query.length ? `?${query.join("&")}` : ""}`;
}

/** Prefilled text for the WhatsApp and email fallbacks, kept short enough for a URL. */
export function enquiryText(data: ContactData) {
  const characters = Array.from(data.message);
  const message =
    characters.length > 1000 ? `${characters.slice(0, 1000).join("")}...` : data.message;
  return [
    `Hi ${site.name}, I'm ${data.name}${data.company ? ` from ${data.company}` : ""}.`,
    `I'm interested in: ${data.interest}`,
    "",
    message,
  ].join("\n");
}
