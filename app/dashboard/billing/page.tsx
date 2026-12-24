import { createClient } from "@/lib/supabase/server";
import { PLANS, PLAN_IDS, planFeatures, planOf, isPlanId } from "@/lib/plans";
export const metadata = { title: "Billing" };
export default async function Billing({ searchParams }: { searchParams: Promise<{ checkout?: string }> }) {
  const { checkout } = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const [{ data: profile }, { count }] = await Promise.all([
    supabase.from("profiles").select("plan,ai_used").eq("id", user!.id).maybeSingle(),
    supabase.from("accounts").select("id", { count: "exact", head: true }),
  ]);
  const current = isPlanId(profile?.plan) ? profile.plan : "free", plan = planOf(current);
  const card = "rounded-xl border border-[#1b3a40] bg-[#0a1f24] p-5";
  return (
    <div>
      <h1 style={{ fontSize: "1.9rem" }}>Billing</h1>
      {checkout === "success" && <p className="mt-4 rounded-lg bg-emerald-400/10 p-3 text-sm text-emerald-300">Thank you for your payment. Your plan activates as soon as Stripe confirms it. Refresh this page if the previous plan still shows.</p>}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className={card}><p className="text-xs text-slate-400">Current plan</p><p className="mt-1 text-2xl">{plan.name}</p></div>
        <div className={card}><p className="text-xs text-slate-400">Accounts used</p><p className="mt-1 text-2xl">{count ?? 0} / {plan.accountLimit === Infinity ? "Unlimited" : plan.accountLimit.toLocaleString("en-US")}</p></div>
        <div className={card}><p className="text-xs text-slate-400">Sage analyses used</p><p className="mt-1 text-2xl">{profile?.ai_used ?? 0} / {plan.aiLimit.toLocaleString("en-US")}</p></div>
      </div>
      <h2 className="mt-10" style={{ fontSize: "1.3rem" }}>Plans</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {PLAN_IDS.map((id) => { const p = PLANS[id]; return (
          <div key={id} className={`${card} ${id === current ? "border-[#35d6c4]" : ""}`}>
            <h3 className="text-lg">{p.name}</h3><p className="mt-1 text-2xl">{p.price}<span className="text-sm text-slate-400"> /month</span></p>
            <ul className="mt-3 space-y-1 text-sm text-slate-400">{planFeatures(p).slice(0, 2).map((x) => <li key={x}>{x}</li>)}</ul>
            {id === current ? <p className="mt-4 text-sm text-[#35d6c4]">Current plan</p> : id !== "free" && p.link ? <a href={`/checkout?plan=${id}`} className="mt-4 inline-block rounded-full bg-white px-5 py-2 text-sm font-semibold text-black">Upgrade</a> : null}
          </div>); })}
      </div>
    </div>
  );
}
