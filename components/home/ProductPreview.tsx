const rows = [
  ["Northfield Logistics", "High", "$84,000", "Sponsor left and renewal is 19 days out. Book an executive review."],
  ["Harbor Analytics", "Medium", "$51,000", "Adoption is flat. Run an enablement session for the operations team."],
  ["Kepler Systems", "Low", "$120,000", "Expanding to new teams. Prepare the growth proposal."],
];
const tone: Record<string, string> = { Low: "bg-emerald-400/20 text-emerald-300", Medium: "bg-amber-400/20 text-amber-300", High: "bg-rose-400/20 text-rose-300" };
export default function ProductPreview() {
  return (
    <section className="-mt-24 px-4 pb-24 sm:px-6">
      <div className="relative mx-auto max-w-5xl rounded-2xl border border-[#1b3a40] bg-[#0a1f24] p-4 shadow-2xl sm:p-5">
        <p className="mb-3 text-sm font-semibold">Sage portfolio analysis</p>
        <ul className="divide-y divide-[#1b3a40] text-sm">
          {rows.map(([name, risk, arr, action]) => (
            <li key={name} className="grid gap-2 py-3 md:grid-cols-[1.2fr_auto_auto_2.4fr] md:items-center md:gap-5">
              <span className="font-medium">{name}</span>
              <span className={`justify-self-start whitespace-nowrap rounded-full px-3 py-1 text-xs ${tone[risk]}`}>{risk} risk</span>
              <span className="text-slate-300">{arr}</span>
              <span className="text-slate-400">{action}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-right text-xs text-slate-500">Illustrative example with fictional companies</p>
      </div>
    </section>
  );
}
