import Link from "next/link";
const blocks = [
  { id: "analyze", title: "Sage analyzes the whole portfolio", body: "Cut the hours spent assembling account reviews. Sage reads value, health, renewal dates, notes and open work across every account in one pass.", items: [["Complete coverage","The quiet accounts get the same scrutiny as the loud ones."],["Calculated totals","ARR and renewal exposure are computed by the platform, so figures hold up in the boardroom."]], grad: "from-sky-400 to-indigo-700", panel: ["Portfolio read", "ARR under management", "Renewals inside 60 days", "Health distribution"], flip: false },
  { id: "predict", title: "Sage predicts where revenue is exposed", body: "Act while the outcome can still change. Accounts are ranked by churn risk, with the reasoning written out for your team to verify.", items: [["Ranked risk","High, medium and low, ordered by urgency and value."],["Reasons, not scores alone","Every rating cites what drove it."]], grad: "from-emerald-400 to-teal-700", panel: ["Risk ranking", "High: renewal near, sponsor gone", "Medium: adoption flat", "Low: expansion underway"], flip: true },
  { id: "decide", title: "Sage decides the next move", body: "Remove the lag between insight and execution. Each priority account comes with a specific recommended action and a deadline.", items: [["Specific recommendations","Written for the account, not copied from a template."],["Plain language answers","Question any call and get the supporting detail."]], grad: "from-fuchsia-500 to-purple-800", panel: ["Recommended actions", "Book executive review", "Run enablement session", "Prepare growth proposal"], flip: false },
  { id: "automate", title: "Sage automates the follow-through", body: "Lower the cost of coordination. Approve the plan and the tasks are created, dated and linked to their accounts.", items: [["Approve once","Your team stays in control of what gets created."],["Tracked to completion","Open work is visible on the overview until it is done."]], grad: "from-orange-400 to-rose-700", panel: ["Tasks created", "Executive review, due in 3 days", "Enablement session, due in 10 days", "Growth proposal, due in 21 days"], flip: true },
];
export default function FeatureBlocks() {
  return (
    <>{blocks.map((b, i) => (
      <section key={b.id} id={b.id} className={`px-6 py-24 ${i % 2 === 0 ? "bg-[#0a1f24]" : "bg-[#04141a]"}`}>
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
          <div className={b.flip ? "md:order-2" : ""}>
            <h2>{b.title}</h2>
            <p className="mt-6 text-lg text-slate-300">{b.body}</p>
            <Link href="/signup" className="mt-8 inline-block rounded-full border border-slate-500 bg-white/5 px-8 py-3 font-semibold hover:bg-white/10">Sign up</Link>
            <div className="mt-10 space-y-5 border-l border-[#1b3a40] pl-8">
              {b.items.map(([t, d]) => (<div key={t}><h3 className="text-lg">{t}</h3><p className="mt-1 text-slate-300">{d}</p></div>))}
            </div>
          </div>
          <div className={`rounded-lg bg-gradient-to-br ${b.grad} p-6 sm:p-10 ${b.flip ? "md:order-1" : ""}`}>
            <div className="rounded-xl bg-white p-5 text-sm text-slate-800 shadow-2xl">
              <p className="font-semibold text-slate-900">{b.panel[0]}</p>
              <ul className="mt-3 space-y-2">{b.panel.slice(1).map((line) => <li key={line} className="rounded-lg border border-slate-200 px-3 py-3">{line}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>
    ))}</>
  );
}
