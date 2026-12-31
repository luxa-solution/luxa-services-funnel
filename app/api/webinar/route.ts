import { NextResponse } from "next/server";
import { webinarCopy } from "../../webinar/copy";
import { resolveLocale } from "../../../lib/locale";
import { saveRegistration } from "../../../lib/save-registration";
import { companyRoles, MARKETING_CONSENT_TEXT, WEBINAR, normaliseEmail } from "../../../lib/webinar";
import { SupabaseConfigurationError, SupabaseRequestError } from "../../../lib/supabase/admin";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: webinarCopy.en.errors.invalid }, { status: 400 });
  }

  const locale = resolveLocale(typeof body.locale === "string" ? body.locale : null);
  const { errors } = webinarCopy[locale];

  // Hidden field that only bots fill in.
  if (body.website) return NextResponse.json({ ok: true });

  if (Date.now() >= WEBINAR.endsAt) {
    return NextResponse.json({ error: errors.ended }, { status: 410 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? normaliseEmail(body.email) : null;
  if (name.length < 2 || name.length > 100) {
    return NextResponse.json({ error: errors.name, field: "name" }, { status: 400 });
  }
  if (!email) {
    return NextResponse.json(
      { error: errors.email, field: "email" },
      { status: 400 },
    );
  }

  const companyName = body.companyName ?? "";
  const companyRole = body.companyRole ?? "";
  if (typeof companyName !== "string" || companyName.trim().length > 120 || companyName.includes("\0") ||
      typeof companyRole !== "string" || (companyRole && !companyRoles.some(role => role === companyRole))) {
    return NextResponse.json({ error: errors.company, field: "company" }, { status: 400 });
  }
  const marketingConsent = body.marketing === true;
  try {
    const result = await saveRegistration({
      name,
      email,
      companyName: companyName.trim(),
      companyRole,
      locale,
      marketingConsent,
      marketingConsentText: marketingConsent ? MARKETING_CONSENT_TEXT[locale] : null,
      source: "webinar-2027-01-15",
    }, request.headers);
    if (result === "rate_limited") {
      return NextResponse.json(
        { error: errors.rateLimited },
        { status: 429, headers: { "Retry-After": "600" } },
      );
    }
  } catch (error) {
    const reason = error instanceof SupabaseConfigurationError ? "missing configuration"
      : error instanceof SupabaseRequestError ? `Supabase HTTP ${error.status}`
      : "request failed";
    console.error("Webinar registration was not saved", reason);
    return NextResponse.json({ error: errors.unsaved }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
