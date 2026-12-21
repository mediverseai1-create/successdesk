const apps = ["Salesforce","HubSpot","Slack","Zendesk","Segment","Snowflake","Intercom","Google Calendar"];
const stats = [["32%","faster renewal prep"],["2.1x","more accounts per manager"],["14 days","average time to go live"]];
const quotes = [
  ["We finally see every account in one view. Renewals stopped being a scramble.","Maya R.","VP Customer Success, Northwind"],
  ["The playbooks gave us consistency across a team that doubled in a year.","Daniel O.","Head of Support, Lumen"],
  ["Our execs open the dashboard on Monday mornings. That never happened before.","Priya S.","COO, Brightpath"],
];
export default function Proof() {
  return (
    <>
      <section className="bg-[#04141a] px-6 py-24">
        <h2 className="text-center ">Plays well with your stack</h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-slate-300">Connect the tools your customers already touch and let the data flow in.</p>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
          {apps.map((a) => <div key={a} className="rounded-xl border border-[#1b3a40] bg-[#0a1f24] py-6 text-center text-lg">{a}</div>)}
        </div>
      </section>
      <section className="bg-[#0a1f24] px-6 py-20">
        <div className="mx-auto grid max-w-5xl gap-8 text-center md:grid-cols-3">
          {stats.map(([n, l]) => <div key={l}><p className="text-6xl text-[#35d6c4]">{n}</p><p className="mt-2 text-slate-300">{l}</p></div>)}
        </div>
      </section>
      <section className="bg-[#04141a] px-6 py-24">
        <h2 className="text-center ">Teams that made the switch</h2>
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">
          {quotes.map(([q, n, r]) => (
            <figure key={n} className="rounded-2xl border border-[#1b3a40] bg-[#0a1f24] p-8">
              <blockquote className="text-lg">“{q}”</blockquote>
              <figcaption className="mt-6 text-sm text-slate-400"><span className="text-white">{n}</span><br />{r}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">Illustrative placeholder testimonials — replace with real customer quotes before launch.</p>
      </section>
    </>
  );
}

