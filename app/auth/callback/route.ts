import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isConfigured } from "@/lib/supabase/config";
import { safePath, siteOrigin } from "@/lib/site";

export async function GET(request: Request) {
  const origin = siteOrigin(request);
  const params = new URL(request.url).searchParams;
  const code = params.get("code");
  const next = safePath(params.get("next"));
  if (code && isConfigured()) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}${next}`);
  }
  // The link expired, or was opened in a different browser from the one that requested it.
  const notice = next === "/reset-password" ? "reset-expired" : "confirmed";
  return NextResponse.redirect(`${origin}/login?notice=${notice}`);
}
