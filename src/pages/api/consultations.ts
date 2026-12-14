import type { APIRoute } from "astro";
import { createTransport } from "nodemailer";
import { email } from "../../data/firm";
import { readInquiry, createThrottle } from "../../lib/consultation";
import { saveInquiry } from "../../lib/inquiries.mjs";

export const prerender = false;
const allow = createThrottle();

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const fail = (status: number) => new Response(null, { status });
  if (request.headers.get("sec-fetch-site") === "cross-site") return fail(403);
  if (!allow(clientAddress)) return fail(429);
  const inquiry = await readInquiry(request).catch(() => null);
  if (!inquiry) return fail(400);

  let reference: string;
  try {
    reference = saveInquiry(inquiry);
  } catch {
    console.error("Could not save consultation. Check private storage permissions.");
    return fail(503);
  }

  // Storage is authoritative. A mail outage should never prompt a duplicate request.
  const { SMTP_URL, SMTP_FROM } = process.env;
  if (SMTP_URL && SMTP_FROM) {
    try {
      const transport = createTransport({
        url: SMTP_URL,
        requireTLS: true,
        connectionTimeout: 5000,
        greetingTimeout: 5000,
        socketTimeout: 10000,
      });
      await transport.sendMail({
        from: SMTP_FROM,
        to: email,
        replyTo: { name: inquiry.name, address: inquiry.email },
        subject: `Consultation request ${reference} | ${inquiry.service}`,
        text: [inquiry.name, inquiry.email, inquiry.service, "", inquiry.message].join("\n"),
        disableFileAccess: true,
        disableUrlAccess: true,
      });
    } catch {
      console.error(`Notification failed for ${reference}. The request is saved.`);
    }
  }
  return Response.json({ reference }, { status: 201, headers: { "Cache-Control": "no-store" } });
};
