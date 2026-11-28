/**
 * Vercel Serverless Function — POST /api/waitlist
 *
 * Zero-dependency waitlist signup handler supporting 5 mailing providers via
 * Vercel Environment Variables (no code changes needed — add keys in Vercel
 * Project Settings -> Environment Variables and redeploy):
 *
 *   1. Resend Audiences : RESEND_API_KEY + RESEND_AUDIENCE_ID
 *   2. Buttondown       : BUTTONDOWN_API_KEY
 *   3. Loops            : LOOPS_API_KEY
 *   4. Kit (ConvertKit) : KIT_API_KEY (+ optional KIT_FORM_ID)
 *   5. Generic Webhook  : WAITLIST_WEBHOOK_URL (Formspree, Zapier, Make, n8n, Google Apps Script, Slack)
 *
 * If none are configured yet, signups are validated and written as structured
 * JSON to Vercel Function Logs so the site works cleanly out of the box.
 */

const ALLOWED_INTERESTS = new Set(["launch", "playtest", "devlog"]);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 12;

const ipBuckets = new Map();

function getClientIp(req) {
  const fwd = req.headers?.["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.trim()) {
    return fwd.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip, now = Date.now()) {
  const bucket = ipBuckets.get(ip);
  if (!bucket || now - bucket.windowStart > RATE_WINDOW_MS) {
    ipBuckets.set(ip, { count: 1, windowStart: now });
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX;
}

function normalizeBody(rawBody) {
  if (rawBody && typeof rawBody === "object") return rawBody;
  if (typeof rawBody === "string" && rawBody.trim()) {
    return JSON.parse(rawBody);
  }
  return {};
}

async function forwardToResend(entry, env, fetchImpl) {
  const res = await fetchImpl(
    `https://api.resend.com/audiences/${encodeURIComponent(env.RESEND_AUDIENCE_ID)}/contacts`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: entry.email,
        unsubscribed: false,
      }),
    },
  );
  if (res.status === 409) {
    return { provider: "resend", alreadySubscribed: true };
  }
  if (!res.ok) {
    throw new Error(`Resend API error (${res.status})`);
  }
  return { provider: "resend", alreadySubscribed: false };
}

async function forwardToButtondown(entry, env, fetchImpl) {
  const res = await fetchImpl("https://api.buttondown.com/v1/subscribers", {
    method: "POST",
    headers: {
      Authorization: `Token ${env.BUTTONDOWN_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email_address: entry.email,
      tags: ["talentscout", `source:${entry.source}`, ...entry.interests],
      metadata: {
        source: entry.source,
        interests: entry.interests.join(","),
      },
    }),
  });
  if (res.status === 409) {
    return { provider: "buttondown", alreadySubscribed: true };
  }
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    if (res.status === 400 && /already/i.test(text)) {
      return { provider: "buttondown", alreadySubscribed: true };
    }
    throw new Error(`Buttondown API error (${res.status})`);
  }
  return { provider: "buttondown", alreadySubscribed: false };
}

async function forwardToLoops(entry, env, fetchImpl) {
  const res = await fetchImpl("https://app.loops.so/api/v1/contacts/create", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.LOOPS_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: entry.email,
      source: `talentscout-web:${entry.source}`,
      userGroup: "waitlist",
      wantsLaunch: entry.interests.includes("launch"),
      wantsPlaytest: entry.interests.includes("playtest"),
      wantsDevlog: entry.interests.includes("devlog"),
    }),
  });
  if (res.status === 409) {
    return { provider: "loops", alreadySubscribed: true };
  }
  if (!res.ok) {
    throw new Error(`Loops API error (${res.status})`);
  }
  return { provider: "loops", alreadySubscribed: false };
}

async function forwardToKit(entry, env, fetchImpl) {
  const createRes = await fetchImpl("https://api.kit.com/v4/subscribers", {
    method: "POST",
    headers: {
      "X-Kit-Api-Key": env.KIT_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email_address: entry.email,
      state: "active",
      fields: {
        source: entry.source,
        interests: entry.interests.join(","),
      },
    }),
  });
  if (!createRes.ok && createRes.status !== 409) {
    throw new Error(`Kit subscriber API error (${createRes.status})`);
  }
  if (env.KIT_FORM_ID) {
    const formRes = await fetchImpl(
      `https://api.kit.com/v4/forms/${encodeURIComponent(env.KIT_FORM_ID)}/subscribers`,
      {
        method: "POST",
        headers: {
          "X-Kit-Api-Key": env.KIT_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email_address: entry.email }),
      },
    );
    if (!formRes.ok && formRes.status !== 409) {
      throw new Error(`Kit form subscribe error (${formRes.status})`);
    }
  }
  return { provider: "kit", alreadySubscribed: createRes.status === 409 };
}

async function forwardToWebhook(entry, env, fetchImpl) {
  const res = await fetchImpl(env.WAITLIST_WEBHOOK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(entry),
  });
  if (!res.ok) {
    throw new Error(`Webhook error (${res.status})`);
  }
  return { provider: "webhook", alreadySubscribed: false };
}

export async function processWaitlistSignup(entry, env = process.env, fetchImpl = fetch) {
  if (env.RESEND_API_KEY && env.RESEND_AUDIENCE_ID) {
    return forwardToResend(entry, env, fetchImpl);
  }
  if (env.BUTTONDOWN_API_KEY) {
    return forwardToButtondown(entry, env, fetchImpl);
  }
  if (env.LOOPS_API_KEY) {
    return forwardToLoops(entry, env, fetchImpl);
  }
  if (env.KIT_API_KEY) {
    return forwardToKit(entry, env, fetchImpl);
  }
  if (env.WAITLIST_WEBHOOK_URL) {
    return forwardToWebhook(entry, env, fetchImpl);
  }

  // Zero-config fallback: emit structured log line visible in Vercel Function Logs.
  console.info(JSON.stringify({ event: "talentscout_waitlist_signup", ...entry }));
  return { provider: "vercel-logs", alreadySubscribed: false };
}

export function resetRateLimitBuckets() {
  ipBuckets.clear();
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");

  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return res.status(429).json({
      ok: false,
      error: "Too many signup attempts. Please wait a minute and try again.",
    });
  }

  let body;
  try {
    body = normalizeBody(req.body);
  } catch {
    return res.status(400).json({ ok: false, error: "Invalid JSON payload." });
  }

  // Silent honeypot check for spam bots
  if (typeof body.company_url === "string" && body.company_url.trim().length > 0) {
    return res.status(200).json({ ok: true, provider: "filtered", alreadySubscribed: false });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return res.status(400).json({ ok: false, error: "Please enter a valid email address." });
  }

  const rawSource = typeof body.source === "string" ? body.source.trim().slice(0, 48) : "web";
  const source = /^[a-z0-9_-]+$/i.test(rawSource) ? rawSource : "web";

  const rawInterests = Array.isArray(body.interests) ? body.interests : ["launch", "playtest"];
  const interests = [...new Set(rawInterests.filter((v) => typeof v === "string" && ALLOWED_INTERESTS.has(v)))];
  if (interests.length === 0) interests.push("launch", "playtest");

  const entry = {
    email,
    source,
    interests,
    submittedAt: new Date().toISOString(),
  };

  try {
    const result = await processWaitlistSignup(entry);
    return res.status(200).json({
      ok: true,
      email,
      provider: result.provider,
      alreadySubscribed: result.alreadySubscribed,
    });
  } catch (err) {
    console.error("Waitlist provider failure:", err instanceof Error ? err.message : String(err));
    return res.status(502).json({
      ok: false,
      error: "Signup service is temporarily unavailable. Please try again shortly.",
    });
  }
}
