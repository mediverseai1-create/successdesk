import { createClient } from "@/lib/supabase/server";
import { statusOf, statusTone } from "@/lib/plans";
import { addAccount, deleteAccount } from "../actions";
const field = "rounded-lg border border-slate-600 bg-transparent px-3 py-2 text-sm";
export const metadata = { title: "Accounts" };
export default async function Accounts({ searchParams }: { searchParams: Promise<{ q?: string; status?: string; error?: string }> }) {
  const { q = "", status = "", error } = await searchParams;
  const supabase = await createClient();
  let query = supabase.from("accounts").select("id,name,contact_email,arr,health,renewal_date").order("created_at", { ascending: false });
  if (q) query = query.ilike("name", `%${q.replace(/[%_]/g, "")}%`);
  if (status === "Healthy") query = query.gte("health", 70);
  if (status === "Watch") query = query.gte("health", 40).lt("health", 70);
  if (status === "At risk") query = query.lt("health", 40);
  const { data } = await query;
  const rows = data ?? [];
  const exportHref = `/dashboard/accounts/export?q=${encodeURIComponent(q)}&status=${encodeURIComponent(status)}`;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 style={{ fontSize: "1.9rem" }}>Accounts</h1><a href={exportHref} className="rounded-full border border-slate-500 px-4 py-2 text-sm hover:bg-white/10">Export CSV</a></div>
      {error && <p className="mt-4 rounded-lg bg-rose-400/10 p-3 text-sm text-rose-300">{error}</p>}
      <form action={addAccount} className="mt-6 grid gap-3 rounded-xl border border-[#1b3a40] bg-[#0a1f24] p-5 sm:grid-cols-2 lg:grid-cols-3">
        <input name="name" required placeholder="Account name" className={field} />
        <input name="contact_email" type="email" placeholder="Contact email" className={field} />
        <input name="arr" type="number" min="0" step="0.01" placeholder="ARR ($)" className={field} />
        <input name="health" type="number" min="0" max="100" placeholder="Health 0 to 100 (default 70)" className={field} />
        <input name="renewal_date" type="date" className={field} />
        <input name="notes" placeholder="Notes" className={field} />
        <button className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-black sm:col-span-2 lg:col-span-3 lg:justify-self-start">Add account</button>
      </form>
      <form className="mt-6 flex flex-wrap gap-3">
        <input name="q" defaultValue={q} placeholder="Search accounts" className={field} />
        <select name="status" defaultValue={status} className={`${field} bg-[#04141a]`}><option value="">All statuses</option><option>Healthy</option><option>Watch</option><option>At risk</option></select>
        <button className="rounded-full border border-slate-500 px-4 py-2 text-sm">Filter</button>
      </form>
      <div className="mt-4 overflow-x-auto rounded-xl border border-[#1b3a40]">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-[#0a1f24] text-slate-400"><tr><th className="p-3">Account</th><th>Health</th><th>ARR</th><th>Renewal</th><th /></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={5} className="p-6 text-center text-slate-400">No accounts match.</td></tr>}
            {rows.map((a) => { const s = statusOf(a.health); return (
              <tr key={a.id} className="border-t border-[#1b3a40]">
                <td className="p-3">{a.name}<div className="text-xs text-slate-500">{a.contact_email}</div></td>
                <td><span className={`rounded-full px-3 py-1 text-xs ${statusTone[s]}`}>{s} · {a.health}</span></td>
                <td>${Number(a.arr).toLocaleString()}</td><td className="text-slate-400">{a.renewal_date ?? "Not set"}</td>
                <td className="pr-3 text-right"><form action={deleteAccount}><input type="hidden" name="id" value={a.id} /><button className="text-xs text-slate-500 hover:text-rose-300">Delete</button></form></td>
              </tr>); })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
