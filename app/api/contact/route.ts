import { NextResponse } from "next/server";
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const name = String(b?.name ?? "").trim(), email = String(b?.email ?? "").trim(), message = String(b?.message ?? "").trim();
  if (!name || name.length > 120 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !message || message.length > 4000)
    return NextResponse.json({ error: "Please complete every field with valid details." }, { status: 400 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ error: "Messaging is not configured yet." }, { status: 503 });
  const r = await fetch(`${url}/rest/v1/contact_messages`, { method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify({ name, email, message }) });
  if (!r.ok) return NextResponse.json({ error: "Could not save your message. Try again later." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
