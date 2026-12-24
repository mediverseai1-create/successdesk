import Shell from "@/components/Shell";
export const metadata = { title: "About" };
const values = [["Evidence before opinion","Every AI assessment states the signals behind it."],["Humans approve, AI executes","Sage proposes the plan. Your team decides what runs."],["Outcomes over activity","The measure is retained revenue, not dashboards viewed."]];
export default function About() {
  return (
    <Shell>
      <section className="hero-glow px-6 py-28 text-center">
        <h1 className="mx-auto max-w-4xl">We are building the intelligence layer for recurring revenue</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">Retention decides the growth of every B2B subscription business. SuccessDesk makes AI the engine that protects it.</p>
      </section>
      <section className="bg-[#04141a] px-6 py-24">
        <h2 className="text-center">Operating principles</h2>
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
          {values.map(([t, d]) => <div key={t} className="rounded-2xl border border-[#1b3a40] bg-[#0a1f24] p-7"><h3 className="text-xl">{t}</h3><p className="mt-3 text-slate-300">{d}</p></div>)}
        </div>
      </section>
    </Shell>
  );
}
