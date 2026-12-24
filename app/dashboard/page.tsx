import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { statusOf, statusTone } from "@/lib/plans";
export default async function Overview() {
  const supabase = await createClient();
  const [{ data: accounts }, { data: tasks }] = await Promise.all([
    supabase.from("accounts").select("id,name,arr,health,renewal_date").order("created_at", { ascending: false }),
    supabase.from("tasks").select("id,title,due_date").eq("done", false).order("due_date", { ascending: true, nullsFirst: false }).limit(6),
  ]);
  const list = accounts ?? [];
  const arr = list.reduce((s, a) => s + Number(a.arr), 0);
  const avg = list.length ? Math.round(list.reduce((s, a) => s + a.health, 0) / list.length) : 0;
  const soon = Date.now() + 60 * 864e5;
  const renewals = list.filter((a) => a.renewal_date && new Date(a.renewal_date).getTime() <= soon && new Date(a.renewal_date).getTime() >= Date.now() - 864e5);
  const dist = ["Healthy", "Watch", "At risk"].map((s) => [s, list.filter((a) => statusOf(a.health) === s).length] as const);
  const atRisk = list.filter((a) => a.health < 40).slice(0, 5);
  const stat = "rounded-xl border border-[#1b3a40] bg-[#0a1f24] p-5";
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 style={{ fontSize: "1.9rem" }}>Overview</h1><Link href="/dashboard/sage" className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-black">Analyze with Sage</Link></div>
      {list.length === 0 && <p className="mt-6 rounded-xl border border-dashed border-[#1b3a40] p-6 text-slate-300">No accounts yet. <Link className="underline" href="/dashboard/accounts">Add your first account</Link> to see health, revenue and renewals here.</p>}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className={stat}><p className="text-xs text-slate-400">Accounts</p><p className="mt-1 text-3xl">{list.length}</p></div>
        <div className={stat}><p className="text-xs text-slate-400">Annual recurring revenue</p><p className="mt-1 text-3xl">${arr.toLocaleString()}</p></div>
        <div className={stat}><p className="text-xs text-slate-400">Average health</p><p className="mt-1 text-3xl">{list.length ? `${avg} / 100` : "N/A"}</p></div>
        <div className={stat}><p className="text-xs text-slate-400">Renewals in 60 days</p><p className="mt-1 text-3xl">{renewals.length}</p></div>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section className={stat}>
          <h2 style={{ fontSize: "1.1rem" }}>Health distribution</h2>
          <div className="mt-4 space-y-3">
            {dist.map(([s, n]) => (
              <div key={s}><div className="flex justify-between text-sm"><span>{s}</span><span className="text-slate-400">{n}</span></div>
                <div className="mt-1 h-2 rounded bg-white/10"><div className={`h-2 rounded ${s === "Healthy" ? "bg-emerald-400" : s === "Watch" ? "bg-amber-400" : "bg-rose-400"}`} style={{ width: `${list.length ? (n / list.length) * 100 : 0}%` }} /></div></div>
            ))}
          </div>
        </section>
        <section className={stat}>
          <h2 style={{ fontSize: "1.1rem" }}>Needs attention</h2>
          {atRisk.length === 0 ? <p className="mt-4 text-sm text-slate-400">No at-risk accounts.</p> : (
            <ul className="mt-4 space-y-2 text-sm">{atRisk.map((a) => <li key={a.id} className="flex justify-between"><span>{a.name}</span><span className={`rounded-full px-3 py-0.5 text-xs ${statusTone["At risk"]}`}>{a.health}</span></li>)}</ul>
          )}
        </section>
        <section className={`${stat} lg:col-span-2`}>
          <div className="flex items-center justify-between"><h2 style={{ fontSize: "1.1rem" }}>Open tasks</h2><Link href="/dashboard/tasks" className="text-sm text-slate-400 hover:text-white">All tasks →</Link></div>
          {(tasks ?? []).length === 0 ? <p className="mt-4 text-sm text-slate-400">Nothing open.</p> : (
            <ul className="mt-4 divide-y divide-[#1b3a40] text-sm">{(tasks ?? []).map((t) => <li key={t.id} className="flex justify-between py-2"><span>{t.title}</span><span className="text-slate-400">{t.due_date ?? "No date"}</span></li>)}</ul>
          )}
        </section>
      </div>
    </div>
  );
}
