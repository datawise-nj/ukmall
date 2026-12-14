import nodemailer from "nodemailer";
import { site } from "@/lib/site";

export type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export class ContactMailError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ContactMailError";
  }
}

/** Sends the contact form straight through the mailbox in SMTP_USER. */
export async function sendContactMail(input: ContactMessage) {
  const toEmail = (process.env.MAIL_TO || site.email).trim();
  const user = (process.env.SMTP_USER || toEmail).trim();
  const pass = (process.env.SMTP_PASS || "").replace(/\s/g, "");
  const host = (process.env.SMTP_HOST || "smtp.gmail.com").trim();
  const port = Number(process.env.SMTP_PORT || 587);

  if (!pass) {
    throw new ContactMailError("Email sending is not set up yet.", 503);
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const text = [`Name: ${input.name}`, `Email: ${input.email}`, "", input.message || "(no message)"].join("\n");

  try {
    await transporter.sendMail({
      from: { name: input.name, address: user },
      replyTo: { name: input.name, address: input.email },
      to: toEmail,
      subject: input.subject,
      text,
    });
  } catch (error) {
    const detail = error instanceof Error ? error.message : "send failed";
    console.error("[contact] Could not send mail", detail);
    throw new ContactMailError(
      "We couldn’t send your message. Please email us directly or try again in a moment.",
      502,
    );
  }
}
