interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  TURNSTILE_SECRET?: string;
  TURNSTILE_HOSTNAMES?: string;
  GHL_WEBHOOK_URL?: string;
  PUBLIC_GHL_WEBHOOK_URL?: string;
}

const DISPOSABLE_DOMAINS = new Set([
  "example.com",
  "example.org",
  "example.net",
  "test.com",
  "test.org",
  "fake.com",
  "fakeemail.com",
  "none.com",
  "asdf.com",
  "mailinator.com",
  "guerrillamail.com",
  "guerrillamail.org",
  "tempmail.com",
  "temp-mail.org",
  "10minutemail.com",
  "yopmail.com",
  "trashmail.com",
  "sharklasers.com",
  "dispostable.com",
  "throwawaymail.com",
  "getnada.com",
  "maildrop.cc",
]);

function normalizeUSPhone(raw: string): string | null {
  const digits = String(raw || "").replace(/\D/g, "");
  const ten = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  if (ten.length !== 10) return null;
  const area = ten.slice(0, 3);
  const exchange = ten.slice(3, 6);
  const line = ten.slice(6, 10);
  // NANP rules: area code and exchange cannot start with 0 or 1
  if (!/^[2-9]\d{2}$/.test(area) || !/^[2-9]\d{2}$/.test(exchange)) return null;
  // Block reserved / fake numbers (555 area code, N11 service codes, 555-0100..0199 fictional range)
  if (area === "555" || area.endsWith("11") || exchange.endsWith("11")) return null;
  if (exchange === "555" && Number(line) >= 100 && Number(line) <= 199) return null;
  // Block repeated digits or sequential fakes
  if (/^(\d)\1{9}$/.test(ten)) return null;
  if (ten === "1234567890" || ten === "2345678901" || ten === "9876543210") return null;
  return `(${area}) ${exchange}-${line}`;
}

function isRealEmail(raw: string): boolean {
  const email = String(raw || "").trim().toLowerCase();
  if (email.length < 6 || email.length > 254) return false;
  if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,24}$/.test(email)) return false;
  const [local, domain] = email.split("@");
  if (!local || !domain || domain.includes("..") || domain.startsWith("-") || domain.endsWith("-")) return false;
  if (DISPOSABLE_DOMAINS.has(domain)) return false;
  return true;
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

async function handleLead(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);

  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Invalid request body" }, 400);
  }

  // Honeypot check: silently succeed so bots do not retry
  if (typeof data.botcheck === "string" && data.botcheck.trim() !== "") {
    return json({ ok: true });
  }

  const isPartial = Boolean(data.is_partial);
  const firstName = String(data.first_name ?? "").trim();
  const lastName = String(data.last_name ?? "").trim();
  const rawPhone = String(data.phone ?? "").trim();
  const rawEmail = String(data.email ?? "").trim();
  const validPhone = rawPhone ? normalizeUSPhone(rawPhone) : null;
  const validEmail = rawEmail ? isRealEmail(rawEmail) : false;

  if (isPartial) {
    // Only capture partial entries once the visitor has entered a real phone or real email
    if (!validPhone && !validEmail) {
      return json({ ok: false, error: "Partial entry requires a valid phone or email" }, 400);
    }
  } else {
    if (!firstName || !lastName) {
      return json({ ok: false, error: "Please enter your first and last name." }, 400);
    }
    if (!validPhone) {
      return json({ ok: false, error: "Please enter a real 10-digit US phone number." }, 400);
    }
    if (!validEmail) {
      return json({ ok: false, error: "Please enter a valid email address." }, 400);
    }

    // Canonical Cloudflare Turnstile Siteverify
    const token = String(data.cf_turnstile_response ?? "").trim();
    const expectedAction = String(data.action ?? "quote").trim();
    const allowedActions = new Set(["quote", "careers"]);
    const expectedHostnames = new Set(
      (env.TURNSTILE_HOSTNAMES ?? "ocdprecisioncleaning.com")
        .split(",")
        .map((h) => h.trim())
        .filter(Boolean),
    );

    if (
      !env.TURNSTILE_SECRET ||
      !allowedActions.has(expectedAction) ||
      token.length === 0 ||
      token.length > 2048 ||
      expectedHostnames.size === 0
    ) {
      return json({ ok: false, error: "Security verification failed. Please refresh and try again." }, 403);
    }

    let verifyResult: { success?: boolean; action?: string; hostname?: string; "error-codes"?: string[] };
    try {
      const clientIp = request.headers.get("CF-Connecting-IP") || "";
      const params = new URLSearchParams({
        secret: env.TURNSTILE_SECRET,
        response: token,
      });
      if (clientIp) params.set("remoteip", clientIp);

      const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        signal: AbortSignal.timeout(10_000),
        body: params,
      });
      if (!verifyRes.ok) throw new Error(`siteverify HTTP ${verifyRes.status}`);
      verifyResult = (await verifyRes.json()) as typeof verifyResult;
    } catch {
      return json({ ok: false, error: "Could not verify security check. Please try again." }, 403);
    }

    if (
      verifyResult.success !== true ||
      verifyResult.action !== expectedAction ||
      !verifyResult.hostname ||
      !expectedHostnames.has(verifyResult.hostname)
    ) {
      return json({ ok: false, error: "Security verification did not pass. Please try again." }, 403);
    }
  }

  const record = {
    event: isPartial ? "partial_lead" : "full_lead",
    is_partial: isPartial,
    first_name: firstName,
    last_name: lastName,
    phone: validPhone ?? rawPhone,
    email: validEmail ? rawEmail.toLowerCase() : "",
    service: String(data.service ?? "").trim(),
    city: String(data.city ?? "").trim(),
    service_address: String(data.service_address ?? "").trim(),
    message: String(data.message ?? "").trim(),
    sms_consent: Boolean(data.sms_consent),
    source: String(data.source ?? "Website Form").trim(),
    page_url: String(data.page_url ?? "").trim(),
    submitted_at: new Date().toISOString(),
  };

  // Logged to Cloudflare Workers Observability so partial and full leads are always recoverable
  console.log(JSON.stringify(record));

  // Forward to GoHighLevel Inbound Webhook if configured in Worker env vars
  const webhook = (env.GHL_WEBHOOK_URL || env.PUBLIC_GHL_WEBHOOK_URL || "").trim();
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(8_000),
        body: JSON.stringify(record),
      });
    } catch (err) {
      console.error("GHL webhook forward failed:", err);
    }
  }

  return json({ ok: true, partial: isPartial, verified: !isPartial });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/lead") {
      return handleLead(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
