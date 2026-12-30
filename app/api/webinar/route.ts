import { NextResponse } from "next/server";
import { saveRegistration } from "../../../lib/save-registration";
import { MARKETING_CONSENT_TEXT, WEBINAR, normaliseEmail } from "../../../lib/webinar";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Please try again." }, { status: 400 });
  }

  // Hidden field that only bots fill in.
  if (body.website) return NextResponse.json({ ok: true });

  if (Date.now() >= WEBINAR.endsAt) {
    return NextResponse.json({ error: "This session has ended." }, { status: 410 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? normaliseEmail(body.email) : null;
  if (name.length < 2 || name.length > 100) {
    return NextResponse.json({ error: "Please write your name.", field: "name" }, { status: 400 });
  }
  if (!email) {
    return NextResponse.json(
      { error: "Please check your email address.", field: "email" },
      { status: 400 },
    );
  }

  const marketingConsent = body.marketing === true;
  try {
    await saveRegistration({
      name,
      email,
      marketingConsent,
      marketingConsentText: marketingConsent ? MARKETING_CONSENT_TEXT : null,
      source: "webinar-2027-01-15",
      registeredAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Webinar registration was not saved", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ error: "We could not save your registration." }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
