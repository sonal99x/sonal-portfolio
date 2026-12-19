"use client";

import { useState, FormEvent } from "react";

const TO = "hello@sonalfernando.com";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (json.error === "not_configured") {
        // email service not set up: open the visitor's mail app with the message prefilled
        const subject = encodeURIComponent(`Portfolio message from ${data.name}`);
        const extra = [data.service && `Interested in: ${data.service}`, data.budget && `Budget: ${data.budget}`, data.phone && `Phone: ${data.phone}`].filter(Boolean).join("\n");
        const bodyText = encodeURIComponent(`${data.message}\n\n${extra ? extra + "\n" : ""}— ${data.name} (${data.email})`);
        window.location.href = `mailto:${TO}?subject=${subject}&body=${bodyText}`;
        setStatus("idle");
        return;
      }
      throw new Error(json.error || "Something went wrong.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  return (
    <form className="cform" onSubmit={onSubmit} noValidate={false}>
      <div className="cform-row">
        <label>
          <span>Name</span>
          <input name="name" type="text" required maxLength={100} autoComplete="name" placeholder="Your name" />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@example.com" />
        </label>
      </div>
      <div className="cform-row">
        <label>
          <span>Phone <em>(optional)</em></span>
          <input name="phone" type="tel" maxLength={30} autoComplete="tel" placeholder="+94 7X XXX XXXX" />
        </label>
        <label>
          <span>I'm interested in</span>
          <select name="service" defaultValue="">
            <option value="" disabled>Select a service</option>
            <option>Web Development</option>
            <option>Mobile App Development</option>
            <option>AI &amp; LLM Integration</option>
            <option>Backend &amp; API Development</option>
            <option>UI/UX Design</option>
            <option>Deployment &amp; DevOps</option>
            <option>Full-time role</option>
            <option>Something else</option>
          </select>
        </label>
      </div>
      <label>
        <span>Budget <em>(optional)</em></span>
        <select name="budget" defaultValue="">
          <option value="">Not sure yet</option>
          <option>Under $500</option>
          <option>$500 – $1,500</option>
          <option>$1,500 – $5,000</option>
          <option>$5,000+</option>
        </select>
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" required minLength={5} maxLength={4000} rows={5} placeholder="Tell me about your project…" />
      </label>
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden className="cform-hp" />
      <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"} <span aria-hidden>↗</span>
      </button>
      {status === "sent" && <p className="cform-msg ok" role="status">Thanks! Your message was sent. I'll get back to you soon.</p>}
      {status === "error" && <p className="cform-msg err" role="alert">{error}</p>}
    </form>
  );
}
