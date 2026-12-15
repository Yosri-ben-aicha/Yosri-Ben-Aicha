import { pagePaths, site } from "@/content/site";
import {
  limits,
  statusAnchor,
  validateContact,
  type ContactField,
  type ContactStatus,
} from "@/lib/contact-schema";
import { localePath } from "@/lib/locale-path";

/**
 * POST /api/contact
 *
 * - JSON requests (the enhanced form) get a JSON answer.
 * - Plain form posts (no JavaScript) are redirected back to /contact#status.
 * - Honeypot field `website`: bots that fill it get a fake success.
 * - Rate limit: 5 messages / 10 min per IP, kept in memory. This is
 *   best-effort on serverless (one counter per warm instance); swap for
 *   Vercel KV / Upstash if spam ever becomes a problem.
 * - Sends through the Resend HTTP API when RESEND_API_KEY and
 *   CONTACT_FROM_EMAIL are set; otherwise answers 503 so the client can fall
 *   back to a pre-filled mailto: link.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(key: string, now: number): boolean {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [ip, times] of hits) {
      if (times.every((time) => now - time >= WINDOW_MS)) hits.delete(ip);
    }
  }
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown"
  );
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // non-browser clients; still rate-limited and validated
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false; // "null" or malformed origin
  }
}

function field(data: Record<string, unknown>, key: string, max: number): string {
  const value = data[key];
  return typeof value === "string" ? value.slice(0, max + 1) : "";
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  const wantsJson = contentType.includes("application/json");

  let data: Record<string, unknown> = {};
  let parsed = true;
  try {
    data = wantsJson
      ? ((await request.json()) as Record<string, unknown>)
      : Object.fromEntries(await request.formData());
  } catch {
    parsed = false;
  }
  if (typeof data !== "object" || data === null) parsed = false;

  const locale = data.locale === "fr" ? "fr" : "en";

  const respond = (status: number, code: ContactStatus, fields?: ContactField[]) => {
    if (wantsJson) return Response.json({ status: code, fields }, { status });
    const target = `${localePath(locale, pagePaths.contact)}#${statusAnchor[code]}`;
    return Response.redirect(new URL(target, request.url), 303);
  };

  // Reject cross-site posts (browsers always send Origin on POST).
  if (!isSameOrigin(request)) return respond(403, "forbidden");

  if (!parsed) return respond(400, "invalid", ["name", "email", "message"]);

  // Honeypot: pretend it worked so bots don't adapt.
  if (field(data, "website", 200).trim() !== "") return respond(200, "sent");

  if (isRateLimited(clientIp(request), Date.now())) return respond(429, "rate_limited");

  const input = {
    name: field(data, "name", limits.name),
    email: field(data, "email", limits.email),
    message: field(data, "message", limits.messageMax),
  };
  const errors = validateContact(input);
  if (errors.length > 0) return respond(400, "invalid", errors);

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  if (!apiKey || !from) return respond(503, "unavailable");

  const name = input.name.trim().replace(/[\r\n]+/g, " ");
  const email = input.email.trim();

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio · ${name}`.slice(0, 150),
        text: [
          `From: ${name} <${email}>`,
          `Locale: ${locale}`,
          "",
          input.message.trim(),
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("[contact] Resend responded", response.status);
      return respond(502, "error");
    }
  } catch (error) {
    console.error("[contact] Resend request failed", error);
    return respond(502, "error");
  }

  return respond(200, "sent");
}
