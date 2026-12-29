export type SubmitResult =
  | { status: "sent" }
  | { status: "invalid"; errors: Record<string, string> }
  | { status: "failed" };

/** Posts form values as JSON. Only an explicit `{ ok: true }` from the server counts as sent. */
export async function submitForm(
  url: string,
  values: Record<string, unknown>,
): Promise<SubmitResult> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(20_000),
    });
    const body = await response.json();
    if (response.ok && body?.ok === true) return { status: "sent" };
    if (response.status === 422 && body?.errors) return { status: "invalid", errors: body.errors };
  } catch {
    // Offline, timed out, or a non-JSON response: all reported as a failed send.
  }
  return { status: "failed" };
}
