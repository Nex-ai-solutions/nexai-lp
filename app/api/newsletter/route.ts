import { validateNewsletter } from "@/lib/contact";
import { handleFormPost } from "@/lib/contact-server";

export async function POST(request: Request) {
  return handleFormPost(request, validateNewsletter, (data) => ({
    subject: "Newsletter subscription request",
    replyTo: data.email,
    text: [
      "Someone asked to receive the newsletter through the website.",
      "",
      `Email: ${data.email}`,
      "",
      "This address has not been confirmed or added to any mailing list.",
    ].join("\n"),
  }));
}
