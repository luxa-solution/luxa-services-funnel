import "server-only";
import { createHmac } from "node:crypto";
import { getSupabaseServiceKey, registerWebinar } from "./supabase/admin";
import type { Registration } from "./webinar";

export async function saveRegistration(registration: Registration, headers: Headers) {
  const ip = headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()
    || headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || headers.get("x-real-ip")?.trim()
    || "unknown";
  const sourceHash = createHmac("sha256", getSupabaseServiceKey())
    .update("webinar:" + ip)
    .digest("hex");
  return registerWebinar(registration, sourceHash);
}
