import { ContactMailError, sendContactMail } from "@/lib/send-contact";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, max);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const data = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const name = text(data.name, 120);
  const email = text(data.email, 200).toLowerCase();
  const subject = text(data.subject, 200);
  const message = typeof data.message === "string" ? data.message.trim().slice(0, 5000) : "";

  if (!name || !subject || !EMAIL.test(email)) {
    return Response.json({ error: "Please enter your name, a valid email, and a subject." }, { status: 400 });
  }

  try {
    await sendContactMail({ name, email, subject, message });
  } catch (error) {
    if (error instanceof ContactMailError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    console.error("[contact] Unexpected send failure", error);
    return Response.json({ error: "We couldn’t send your message. Please try again." }, { status: 500 });
  }

  return Response.json({ ok: true });
}
