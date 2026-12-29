import { site } from "@/lib/data/site";
import { HONEYPOT_FIELD, type Validation } from "@/lib/contact";

const MAX_BODY_BYTES = 32 * 1024;

type Email = { subject: string; text: string; replyTo: string };

function json(body: Record<string, unknown>, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function fail(status: number, error: string) {
  return json({ ok: false, error }, status);
}

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const host = request.headers.get("host") ?? new URL(request.url).host;
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Reads at most MAX_BODY_BYTES, whatever Content-Length claims. Returns null when over. */
async function readBody(request: Request): Promise<string | null> {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) return null;
  if (!request.body) return "";
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

/** Sends plain text through Resend and returns the HTTP status to answer with. */
async function sendEmail(email: Email): Promise<200 | 502 | 503> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  if (!apiKey || !from) {
    console.error("Form email is not configured: set RESEND_API_KEY and CONTACT_FROM_EMAIL");
    return 503;
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email.replyTo,
        subject: email.subject,
        text: email.text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    // Log the status only: Resend's error text can repeat the visitor's details.
    if (!response.ok) {
      console.error(`Resend rejected a form email with status ${response.status}`);
      return 502;
    }
    const result = (await response.json()) as { id?: unknown } | null;
    if (typeof result?.id === "string") return 200;
    console.error("Resend answered without an email id");
  } catch {
    console.error("Resend could not be reached or gave an unreadable answer");
  }
  return 502;
}

export async function handleFormPost<T>(
  request: Request,
  validate: (input: unknown) => Validation<T>,
  compose: (data: T) => Email,
): Promise<Response> {
  if (!isSameOrigin(request)) return fail(403, "Cross-origin requests are not allowed.");
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") return fail(415, "Send the form as JSON.");

  let input: unknown;
  try {
    const body = await readBody(request);
    if (body === null) return fail(413, "The request is too large.");
    input = JSON.parse(body);
  } catch {
    return fail(400, "The request could not be read.");
  }
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return fail(400, "The request could not be read.");
  }
  // An error rather than a fake success, in case a browser extension filled the field
  // for a real person: they then see the WhatsApp and email options.
  if ((input as Record<string, unknown>)[HONEYPOT_FIELD]) {
    return fail(400, "The request could not be accepted.");
  }

  const result = validate(input);
  if (!result.ok) return json({ ok: false, errors: result.errors }, 422);

  const status = await sendEmail(compose(result.data));
  if (status === 200) return json({ ok: true }, 200);
  return fail(status, "The message could not be sent.");
}
