import Shell from "@/components/Shell";
export const metadata = { title: "SuccessDesk — Customers" };
const stories = [
  ["Northwind","Cut renewal prep from days to hours with scheduled playbooks."],
  ["Lumen","Gave support the account context needed to resolve issues in one reply."],
  ["Brightpath","Replaced weekly spreadsheet reports with live leadership dashboards."],
  ["Oakline","Standardised onboarding across three regional teams."],
];
export default function Customers() {
  return (
    <Shell>
      <section className="bg-[#0a1f24] px-6 py-24">
        <h1 className="text-center ">Teams building better customer relationships</h1>
        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
          {stories.map(([n, s]) => <article key={n} className="rounded-2xl border border-[#1b3a40] bg-[#04141a] p-8"><h2 className="">{n}</h2><p className="mt-3 text-lg text-slate-300">{s}</p></article>)}
        </div>
        <p className="mt-8 text-center text-xs text-slate-500">Illustrative placeholder stories — replace with real customer case studies before launch.</p>
      </section>
    </Shell>
  );
}

