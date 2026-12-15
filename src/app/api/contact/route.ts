import { validateContactInput } from "@/lib/contact-validation";
import { getContactEnvConfig } from "@/lib/env";
import { sendEnquiry } from "@/lib/email/send-enquiry";

/**
 * Best-effort per-instance in-memory rate limit (5 requests / 10 minutes per IP).
 * Suitable for low-volume corporate contact traffic on single or warm instances;
 * replace with distributed store (e.g. Redis) for multi-region strict enforcement.
 */
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MIN_FORM_FILL_MS = 2000;

const ipBuckets = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipBuckets.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipBuckets.set(ip, timestamps);
  return false;
}

async function verifySpamChallenge(
  token: string | undefined,
  remoteIp: string,
): Promise<boolean> {
  const env = getContactEnvConfig();
  if (!env.turnstileSecret && !env.hcaptchaSecret) {
    return true;
  }
  if (!token) {
    return false;
  }

  try {
    if (env.turnstileSecret) {
      const res = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            secret: env.turnstileSecret,
            response: token,
            remoteip: remoteIp,
          }),
        },
      );
      const data = (await res.json()) as { success?: boolean };
      return data.success === true;
    }

    if (env.hcaptchaSecret) {
      const res = await fetch("https://hcaptcha.com/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: env.hcaptchaSecret,
          response: token,
          remoteip: remoteIp,
        }),
      });
      const data = (await res.json()) as { success?: boolean };
      return data.success === true;
    }
  } catch (err) {
    console.error("[XII_CAPTCHA_VERIFY_ERROR]", err);
    return false;
  }

  return false;
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);

  if (isRateLimited(clientIp)) {
    return Response.json(
      {
        ok: false,
        error: "Too many enquiry attempts from this address. Please wait before trying again.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const validation = validateContactInput(body);
  if (!validation.valid || !validation.data) {
    return Response.json(
      {
        ok: false,
        error: "Please correct the highlighted form fields.",
        fieldErrors: validation.fieldErrors,
      },
      { status: 400 },
    );
  }

  // Honeypot trip check
  if (validation.data.website && validation.data.website.length > 0) {
    return Response.json(
      { ok: false, error: "Unable to process enquiry submission." },
      { status: 400 },
    );
  }

  // Minimum time-to-submit check
  if (
    typeof validation.data.formLoadedAt === "number" &&
    Date.now() - validation.data.formLoadedAt < MIN_FORM_FILL_MS
  ) {
    return Response.json(
      {
        ok: false,
        error: "Please review your enquiry details briefly before submitting.",
      },
      { status: 400 },
    );
  }

  const challengeOk = await verifySpamChallenge(
    validation.data.captchaToken,
    clientIp,
  );
  if (!challengeOk) {
    return Response.json(
      { ok: false, error: "Spam verification check failed. Please retry." },
      { status: 400 },
    );
  }

  const delivery = await sendEnquiry(validation.data);

  if (!delivery.ok) {
    return Response.json(
      {
        ok: false,
        configured: delivery.configured,
        error: delivery.error,
      },
      { status: delivery.status },
    );
  }

  return Response.json(
    {
      ok: true,
      mode: delivery.mode,
      message: delivery.message,
    },
    { status: 200 },
  );
}
