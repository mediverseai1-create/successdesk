import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { PLAN_BY_AMOUNT, verifyStripeSignature } from "@/lib/stripe";

export const runtime = "nodejs";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type StripeObject = Record<string, unknown>;
type StripeEvent = { id: string; type: string; data: { object: StripeObject } };
const asStr = (v: unknown) => (typeof v === "string" ? v : null);
const asNum = (v: unknown) => (typeof v === "number" ? v : null);

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET, url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !url || !key) return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });

  const raw = await req.text();
  if (!verifyStripeSignature(raw, req.headers.get("stripe-signature"), secret)) return NextResponse.json({ error: "Invalid signature." }, { status: 400 });

  let event: StripeEvent;
  try { event = JSON.parse(raw); } catch { return NextResponse.json({ error: "Invalid payload." }, { status: 400 }); }
  if (!event?.id || !event?.type || !event?.data?.object) return NextResponse.json({ error: "Invalid event." }, { status: 400 });

  const admin = createClient(url, key, { auth: { persistSession: false } });
  const { data: seen, error: seenErr } = await admin.from("stripe_events").select("id").eq("id", event.id).maybeSingle();
  if (seenErr) return NextResponse.json({ error: "Storage error." }, { status: 500 });
  if (seen) return NextResponse.json({ received: true, duplicate: true });

  const obj = event.data.object;
  let note = "ignored";

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    if (obj.payment_status !== "paid") note = "not paid yet";
    else {
      const uid = asStr(obj.client_reference_id);
      const amount = asNum(obj.amount_subtotal) ?? asNum(obj.amount_total);
      const plan = obj.currency === "usd" && amount !== null ? PLAN_BY_AMOUNT[amount] : undefined;
      if (!uid || !UUID.test(uid)) note = "no valid client_reference_id";
      else if (!plan) note = `unrecognised amount ${amount} ${String(obj.currency)}`;
      else {
        const { data, error } = await admin.from("profiles")
          .update({ plan, stripe_customer_id: asStr(obj.customer), stripe_subscription_id: asStr(obj.subscription) })
          .eq("id", uid).select("id");
        if (error) return NextResponse.json({ error: "Could not update plan." }, { status: 500 });
        note = data && data.length ? `activated ${plan}` : "user not found";
      }
    }
  } else if (event.type === "customer.subscription.deleted") {
    const sub = asStr(obj.id);
    if (sub) {
      const { data, error } = await admin.from("profiles").update({ plan: "free", stripe_subscription_id: null }).eq("stripe_subscription_id", sub).select("id");
      if (error) return NextResponse.json({ error: "Could not update plan." }, { status: 500 });
      note = data && data.length ? "downgraded to free" : "subscription not linked to a user";
    }
  }

  const { error: logErr } = await admin.from("stripe_events").insert({ id: event.id, type: event.type, note });
  if (logErr && logErr.code !== "23505") return NextResponse.json({ error: "Storage error." }, { status: 500 });
  return NextResponse.json({ received: true, note });
}
