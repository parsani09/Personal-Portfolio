import { Resend } from "resend";

export const runtime = "nodejs";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 12_000;
const recentRequests = new Map<string, number[]>();

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
};

function jsonError(message: string, status: number) {
  return Response.json({ ok: false, message }, { status });
}

function cleanText(value: unknown, maximum: number): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  return normalized.length > 0 && normalized.length <= maximum
    ? normalized
    : null;
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}

function isRateLimited(key: string, now: number): boolean {
  const recent = (recentRequests.get(key) ?? []).filter(
    (timestamp) => now - timestamp < WINDOW_MS,
  );

  if (recent.length >= MAX_REQUESTS) {
    recentRequests.set(key, recent);
    return true;
  }

  recent.push(now);
  recentRequests.set(key, recent);

  if (recentRequests.size > 2_000) {
    for (const [entryKey, timestamps] of recentRequests) {
      if (timestamps.every((timestamp) => now - timestamp >= WINDOW_MS)) {
        recentRequests.delete(entryKey);
      }
    }
  }
  return false;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return jsonError("Your message is too large. Please shorten it and try again.", 413);
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return jsonError("This form expects a JSON request.", 415);
  }

  const origin = request.headers.get("origin");
  const configuredSite = process.env.NEXT_PUBLIC_SITE_URL;
  const expectedOrigin = configuredSite
    ? new URL(configuredSite).origin
    : new URL(request.url).origin;
  if (!origin || new URL(origin).origin !== expectedOrigin) {
    return jsonError("This request could not be verified.", 403);
  }

  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  if (isRateLimited(ip, Date.now())) {
    return jsonError("Please wait a little before sending another message.", 429);
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return jsonError("The form submission was not valid JSON.", 400);
  }

  if (typeof payload.website === "string" && payload.website.trim()) {
    return jsonError("This submission could not be accepted.", 400);
  }

  const name = cleanText(payload.name, 100);
  const email = cleanText(payload.email, 254);
  const subject = cleanText(payload.subject, 140);
  const message = cleanText(payload.message, 5_000);

  if (!name || !email || !subject || !message || !isEmail(email)) {
    return jsonError("Please provide valid details in every field.", 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return jsonError("Email delivery is not configured yet. Please email me directly.", 503);
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: process.env.CONTACT_EMAIL ?? "parsaniirshad358@gmail.com",
    replyTo: email,
    subject: "New portfolio contact message",
    text: [
      `From: ${name}`,
      `Reply email: ${email}`,
      `Subject: ${subject}`,
      "",
      message,
    ].join("\n"),
  });

  if (error) {
    console.error("Contact email delivery failed.");
    return jsonError("Your message could not be delivered. Please try again or email me directly.", 502);
  }

  return Response.json({ ok: true, message: "Your message was sent. Thank you for reaching out." });
}
