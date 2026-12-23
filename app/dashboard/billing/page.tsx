import { createClient } from "@/lib/supabase/server";
import { PLANS, planOf, type PlanId } from "@/lib/plans";
export default async function Billing({ searchParams }: { searchParams: Promise<{ checkout?: string }> }) {
  const { checkout } = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const [{ data: profile }, { count }] = await Promise.all([
    supabase.from("profiles").select("plan,ai_used").eq("id", user!.id).maybeSingle(),
    supabase.from("accounts").select("id", { count: "exact", head: true }),
  ]);
  const current = (profile?.plan ?? "free") as PlanId, plan = planOf(current);
  const limit = plan.accountLimit === Infinity ? "Unlimited" : plan.accountLimit.toLocaleString();
  const withUser = (href?: string) => href ? `${href}${href.includes("?") ? "&" : "?"}client_reference_id=${user!.id}&prefilled_email=${encodeURIComponent(user!.email ?? "")}` : undefined;
  return (
    <div>
      <h1 style={{ fontSize: "1.9rem" }}>Billing</h1>
      {checkout === "success" && <p className="mt-4 rounded-lg bg-emerald-400/10 p-3 text-sm text-emerald-300">Thanks for your payment. Your plan switches on as soon as Stripe confirms it, usually within a minute. Refresh this page if it still shows the old plan.</p>}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#1b3a40] bg-[#0a1f24] p-5"><p className="text-xs text-slate-400">Current plan</p><p className="mt-1 text-2xl">{plan.name}</p></div>
        <div className="rounded-xl border border-[#1b3a40] bg-[#0a1f24] p-5"><p className="text-xs text-slate-400">Accounts used</p><p className="mt-1 text-2xl">{count ?? 0} / {limit}</p></div>
        <div className="rounded-xl border border-[#1b3a40] bg-[#0a1f24] p-5"><p className="text-xs text-slate-400">AI questions used</p><p className="mt-1 text-2xl">{profile?.ai_used ?? 0} / {plan.aiLimit.toLocaleString()}</p></div>
      </div>
      <h2 className="mt-10" style={{ fontSize: "1.3rem" }}>Plans</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-4">
        {(Object.keys(PLANS) as PlanId[]).map((id) => { const p = PLANS[id]; const href = withUser(p.link); return (
          <div key={id} className={`rounded-xl border p-5 ${id === current ? "border-[#35d6c4]" : "border-[#1b3a40]"} bg-[#0a1f24]`}>
            <h3 className="text-lg">{p.name}</h3><p className="mt-1 text-2xl">{p.price}</p>
            <p className="mt-2 text-sm text-slate-400">{p.accountLimit === Infinity ? "Unlimited" : p.accountLimit.toLocaleString()} accounts</p>
            {id === current ? <p className="mt-4 text-sm text-[#35d6c4]">Current plan</p> : href ? <a href={href} className="mt-4 inline-block rounded-full bg-white px-5 py-2 text-sm font-semibold text-black">Upgrade</a> : null}
          </div>); })}
      </div>
      <p className="mt-6 text-xs text-slate-500">After you pay, your plan is activated once the payment is verified on our side. Returning from checkout does not change your plan by itself.</p>
    </div>
  );
}

