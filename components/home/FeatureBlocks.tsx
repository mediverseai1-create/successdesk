import Link from "next/link";
const blocks = [
  { id: "collab", title: "Work towards shared success", body: "Keep your team and customers pointed at the same goals. Shared plans, tasks and notes live beside the account data they relate to.", items: [["Shared workspaces","Give each customer a plan they can see, edit and tick off with your team."],["Live feedback","Send short surveys and see answers land on the account instantly."],["Sharper meetings","Walk into every call with history, open tasks and talking points ready."]], grad: "from-sky-400 to-indigo-700" },
  { id: "health", title: "Know which accounts need you", body: "Blend usage, support and commercial signals into a health score you can trust, and see change before it becomes churn.", items: [["Custom health scores","Weight the signals that matter for your own customers."],["Segments","Group accounts by plan, region, lifecycle stage or any trait you track."],["Risk alerts","Get nudged the moment a key account slips."]], grad: "from-emerald-400 to-teal-700", flip: true },
  { id: "playbooks", title: "Turn routines into playbooks", body: "Automate the repeat work so people spend time on conversations, not copy-paste.", items: [["Triggered tasks","Create follow-ups automatically when an account hits a milestone or a warning."],["Onboarding flows","Standardise kick-off, training and go-live steps."],["Renewal runs","Start renewal prep on a schedule so nothing sneaks up."]], grad: "from-fuchsia-500 to-purple-800" },
  { id: "analytics", title: "Reports leadership will read", body: "Dashboards for retention, expansion and workload, built from the same live data your team works in.", items: [["Retention & expansion","Track net revenue movement by cohort."],["Team workload","See where coverage is thin before it hurts."],["Export anywhere","Send any view to CSV or share it by link."]], grad: "from-orange-400 to-rose-700", flip: true },
];
function Mock({ title }: { title: string }) {
  return (
    <div className="h-full overflow-hidden rounded-xl bg-white p-4 text-[11px] text-slate-700 shadow-2xl">
      <div className="h-14 rounded-lg bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-500" />
      <p className="mt-3 text-sm font-semibold text-slate-900">Acme Inc. — {title}</p>
      <div className="mt-2 grid grid-cols-2 gap-1 text-slate-500"><span>Account</span><span className="text-slate-800">Acme Inc.</span><span>Owner</span><span className="text-slate-800">Jordan L.</span><span>Tags</span><span><b className="rounded bg-sky-200 px-1.5 text-sky-800">Onboarding</b></span></div>
      <div className="mt-3 rounded-lg border border-slate-200 p-2">
        <p className="font-semibold text-slate-900">Checklist</p>
        {[["Confirm login credentials", true],["Connect social profiles", true],["Enable single sign-on", false],["Set up a call with your owner", false]].map(([t, d]) => (
          <p key={String(t)} className="mt-1.5 flex items-center gap-2"><span className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] text-white ${d ? "bg-violet-600" : "border border-slate-300"}`}>{d ? "✓" : ""}</span><span className={d ? "line-through opacity-60" : ""}>{t}</span></p>
        ))}
      </div>
    </div>
  );
}
export default function FeatureBlocks() {
  return (
    <>{blocks.map((b, i) => (
      <section key={b.id} id={b.id} className={`px-6 py-24 ${i % 2 === 0 ? "bg-[#0a1f24]" : "bg-[#04141a]"}`}>
        <div className={`mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2`}>
          <div className={b.flip ? "md:order-2" : ""}>
            <h2>{b.title}</h2>
            <p className="mt-6 text-lg text-slate-300">{b.body}</p>
            <div className="mt-8 flex items-center gap-6">
              <Link href="/signup" className="rounded-full border border-slate-500 bg-white/5 px-8 py-3 font-semibold">Explore</Link>
              <Link href="/signup" className="font-semibold">Sign up →</Link>
            </div>
            <div className="mt-10 space-y-5 border-l border-[#1b3a40] pl-8">
              {b.items.map(([t, d]) => (<div key={t}><h3 className="text-lg">{t}</h3><p className="mt-1 text-slate-300">{d}</p></div>))}
            </div>
          </div>
          <div className={`h-96 rounded-lg bg-gradient-to-br ${b.grad} p-10 ${b.flip ? "md:order-1" : ""}`}>
            <Mock title={b.title} />
          </div>
        </div>
      </section>
    ))}</>
  );
}

