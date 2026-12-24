import { createClient } from "@/lib/supabase/server";
import { planOf } from "@/lib/plans";
import SageAsk from "@/components/dashboard/SageAsk";
import SageAnalysis from "@/components/dashboard/SageAnalysis";
export const metadata = { title: "Sage AI" };
export default async function SagePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const [{ data: profile }, { data: history }] = await Promise.all([
    supabase.from("profiles").select("plan,ai_used").eq("id", user!.id).maybeSingle(),
    supabase.from("sage_messages").select("id,question,answer,created_at").order("created_at", { ascending: false }).limit(10),
  ]);
  const plan = planOf(profile?.plan);
  return (
    <div className="max-w-3xl">
      <h1 style={{ fontSize: "1.9rem" }}>Sage AI</h1>
      <p className="mt-2 text-sm text-slate-400">{profile?.ai_used ?? 0} of {plan.aiLimit.toLocaleString("en-US")} Sage analyses used on the {plan.name} plan.</p>
      <div className="mt-6"><SageAnalysis /></div>
      <h2 className="mt-10" style={{ fontSize: "1.2rem" }}>Ask Sage</h2>
      <div className="mt-4"><SageAsk /></div>
      <h2 className="mt-12" style={{ fontSize: "1.2rem" }}>Recent analyses</h2>
      <div className="mt-4 space-y-4">
        {(history ?? []).length === 0 && <p className="text-sm text-slate-400">No analyses yet.</p>}
        {(history ?? []).map((m) => (
          <details key={m.id} className="rounded-xl border border-[#1b3a40] bg-[#0a1f24] p-4">
            <summary className="cursor-pointer text-sm">{m.question}<span className="ml-2 text-xs text-slate-500">{new Date(m.created_at).toLocaleDateString()}</span></summary>
            <p className="mt-3 whitespace-pre-wrap text-sm text-slate-300">{m.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
