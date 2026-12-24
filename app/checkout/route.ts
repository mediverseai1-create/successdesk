import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isConfigured } from "@/lib/supabase/config";
import { PLANS, isPlanId } from "@/lib/plans";
import { siteOrigin } from "@/lib/site";

/* Every paid checkout goes through here so Stripe receives the user id the webhook needs. */
export async function GET(request: Request) {
  const origin = siteOrigin(request);
  const plan = new URL(request.url).searchParams.get("plan");
  if (!isPlanId(plan) || plan === "free" || !isConfigured()) return NextResponse.redirect(`${origin}/pricing`);
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.redirect(`${origin}/signup?plan=${plan}`);
  const link = PLANS[plan].link;
  if (!link) return NextResponse.redirect(`${origin}/dashboard/billing`);
  const url = new URL(link);
  url.searchParams.set("client_reference_id", user.id);
  if (user.email) url.searchParams.set("prefilled_email", user.email);
  return NextResponse.redirect(url);
}
