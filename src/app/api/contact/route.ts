import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { contactApiSchema } from "@/lib/contact-schema";
import { siteConfig } from "@/lib/site";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = contactApiSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const { website, name, email, company, service, message } = result.data;
  if (website) {
    return NextResponse.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    return NextResponse.json({ error: "Contact delivery unavailable" }, { status: 503 });
  }

  const emailBody = JSON.stringify({
    from,
    to: [siteConfig.email],
    reply_to: email,
    subject: "New GuatCloud website inquiry",
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || "—"}`,
      `Service: ${service}`,
      "",
      message
    ].join("\n")
  });
  const submissionHash = createHash("sha256").update(emailBody).digest("hex");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `contact/${submissionHash}`
      },
      signal: AbortSignal.timeout(8000),
      body: emailBody
    });

    if (response.ok) {
      const receipt = await response.json();
      if (typeof receipt?.id === "string" && receipt.id.length > 0) {
        return NextResponse.json({ ok: true });
      }
    }

    console.error("[GuatCloud contact] Email provider returned status", response.status);
  } catch {
    console.error("[GuatCloud contact] Could not reach the email provider");
  }

  return NextResponse.json({ error: "Contact delivery failed" }, { status: 502 });
}
