const rows = [
  ["Acme Inc.", "Healthy", "$84k", "Renews in 62 days"],
  ["Globex", "At risk", "$51k", "Renews in 19 days"],
  ["Initech", "Healthy", "$120k", "Renews in 140 days"],
  ["Umbrella Co.", "Watch", "$33k", "Renews in 41 days"],
];
const tone: Record<string,string> = { Healthy: "bg-emerald-400/20 text-emerald-300", "At risk": "bg-rose-400/20 text-rose-300", Watch: "bg-amber-400/20 text-amber-300" };
export default function ProductPreview() {
  return (
    <section className="-mt-24 px-6 pb-24">
      <div className="mx-auto max-w-5xl rounded-2xl border border-[#1b3a40] bg-[#0a1f24] p-5 shadow-2xl">
        <div className="mb-4 grid gap-3 sm:grid-cols-3 sm:gap-4">
          {[["Accounts","1,284"],["Avg. health","78 / 100"],["Renewals this quarter","$2.4M"]].map(([a,b]) => (
            <div key={a} className="rounded-xl border border-[#1b3a40] bg-[#04141a] p-4"><p className="text-xs text-slate-400">{a}</p><p className="mt-1 text-2xl">{b}</p></div>
          ))}
        </div>
        <div className="overflow-x-auto"><table className="w-full min-w-[480px] text-left text-sm">
          <thead className="text-slate-400"><tr><th className="p-2">Account</th><th>Health</th><th>ARR</th><th>Renewal</th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r[0]} className="border-t border-[#1b3a40]"><td className="p-3">{r[0]}</td><td><span className={`rounded-full px-3 py-1 text-xs ${tone[r[1]]}`}>{r[1]}</span></td><td>{r[2]}</td><td className="text-slate-400">{r[3]}</td></tr>
          ))}</tbody>
        </table></div>
        <p className="mt-3 text-right text-xs text-slate-500">Sample data</p>
      </div>
    </section>
  );
}
