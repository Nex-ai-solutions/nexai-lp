import { validateContact } from "@/lib/contact";
import { handleFormPost } from "@/lib/contact-server";

export async function POST(request: Request) {
  return handleFormPost(request, validateContact, (data) => ({
    subject: `Website enquiry: ${data.interest} - ${data.name}`,
    replyTo: data.email,
    text: [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "Not given"}`,
      `Company: ${data.company || "Not given"}`,
      `Interest: ${data.interest}`,
      "",
      "Message:",
      data.message,
    ].join("\n"),
  }));
}
