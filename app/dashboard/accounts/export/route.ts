import { createClient } from "@/lib/supabase/server";
import { statusOf } from "@/lib/plans";
const cell = (v: unknown) => { const s = String(v ?? ""); const safe = /^[=+\-@]/.test(s) ? `'${s}` : s; return `"${safe.replace(/"/g, '""')}"`; };
export async function GET(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return new Response("Unauthorized", { status: 401 });
  const sp = new URL(request.url).searchParams, q = sp.get("q") ?? "", status = sp.get("status") ?? "";
  let query = supabase.from("accounts").select("name,contact_email,arr,health,renewal_date,notes").order("name");
  if (q) query = query.ilike("name", `%${q.replace(/[%_]/g, "")}%`);
  const { data } = await query;
  const rows = (data ?? []).filter((a) => !status || statusOf(a.health) === status);
  const csv = [["Name","Contact email","ARR","Health","Status","Renewal date","Notes"].map(cell).join(","),
    ...rows.map((a) => [a.name, a.contact_email, a.arr, a.health, statusOf(a.health), a.renewal_date, a.notes].map(cell).join(","))].join("\r\n");
  return new Response(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="accounts.csv"' } });
}
