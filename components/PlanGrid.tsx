import { PLANS, PLAN_IDS, planFeatures } from "@/lib/plans";
export default function PlanGrid() {
  return (
    <div className="mx-auto mt-14 grid max-w-6xl border border-slate-300 sm:grid-cols-2 lg:grid-cols-4">
      {PLAN_IDS.map((id) => { const p = PLANS[id]; return (
        <div key={id} className="flex flex-col border-b border-r border-slate-300 p-8">
          <h3 className="text-2xl font-bold">{p.name}</h3>
          <p className="mt-2 text-4xl">{p.price}<span className="text-base text-slate-500"> /month</span></p>
          <p className="mt-4 min-h-14 text-slate-600">{p.blurb}</p>
          <a href={id === "free" ? "/signup" : `/checkout?plan=${id}`} className="mt-6 self-start rounded-full bg-black px-6 py-3 font-semibold text-white">Sign up</a>
          <ul className="mt-6 space-y-2 text-sm text-slate-700">{planFeatures(p).map((x) => <li key={x} className="border-t border-slate-200 pt-2">{x}</li>)}</ul>
        </div>
      ); })}
    </div>
  );
}
