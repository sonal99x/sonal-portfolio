import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: { name?: string; email?: string; message?: string; website?: string; phone?: string; service?: string; budget?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // honeypot: bots fill this hidden field
  if (body.website) return NextResponse.json({ ok: true });

  const name = (body.name || "").trim().slice(0, 100);
  const email = (body.email || "").trim().slice(0, 200);
  const message = (body.message || "").trim().slice(0, 4000);
  const phone = (body.phone || "").trim().slice(0, 30);
  const service = (body.service || "").trim().slice(0, 100);
  const budget = (body.budget || "").trim().slice(0, 50);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 5) {
    return NextResponse.json({ ok: false, error: "Please fill in all fields correctly." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    // Email service not configured yet: tell the client so it can fall back to mailto
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}\nInterested in: ${service || "-"}\nBudget: ${budget || "-"}\n\n${message}`,
    }),
  });

  if (!res.ok) return NextResponse.json({ ok: false, error: "Could not send. Please try again." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
