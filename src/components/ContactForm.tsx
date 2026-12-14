"use client";

import { Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          subject: data.get("subject"),
          message: data.get("message"),
        }),
      });
      const payload = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) {
        setError(payload?.error || "We couldn’t send your message. Please try again.");
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setError("We couldn’t send your message. Check your connection and try again.");
      setStatus("error");
    }
  }

  const field =
    "peer w-full rounded-xl border border-ink-900/10 bg-white px-4 pt-6 pb-2.5 text-ink-950 outline-none transition focus:border-gold-500 focus:ring-4 focus:ring-gold-300/25";
  const label =
    "pointer-events-none absolute top-2 left-4 text-[0.7rem] font-semibold uppercase tracking-[0.15em] text-ink-600";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" aria-label="Contact UK Mall">
      <div className="relative">
        <input id="name" name="name" required autoComplete="name" className={field} />
        <label htmlFor="name" className={label}>
          Your name
        </label>
      </div>
      <div className="relative">
        <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        <label htmlFor="email" className={label}>
          Your email
        </label>
      </div>
      <div className="relative sm:col-span-2">
        <input id="subject" name="subject" required className={field} />
        <label htmlFor="subject" className={label}>
          Subject
        </label>
      </div>
      <div className="relative sm:col-span-2">
        <textarea id="message" name="message" rows={5} className={`${field} resize-none`} />
        <label htmlFor="message" className={label}>
          Your message (optional)
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn-gold group disabled:cursor-not-allowed disabled:opacity-60" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send Message"}
          <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </button>
        {status === "sent" && (
          <p className="flex items-center gap-2 text-sm text-ink-600" role="status">
            <CheckCircle2 className="h-4 w-4 text-gold-600" /> Message sent. Our team will get back to you.
          </p>
        )}
        {status === "error" && (
          <p className="text-sm text-red-700" role="alert">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
