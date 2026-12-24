import Shell from "@/components/Shell";
import { guides } from "@/lib/content";
export const metadata = { title: "Guides" };
export default function Guides() {
  return (
    <Shell>
      <section className="bg-[#0a1f24] px-6 py-24">
        <h1 className="text-center">Guides for revenue teams</h1>
        <div className="mx-auto mt-14 grid max-w-3xl gap-6">
          {guides.map((g) => (
            <article key={g.title} className="rounded-2xl border border-[#1b3a40] bg-[#04141a] p-7">
              <h2 style={{ fontSize: "1.3rem" }}>{g.title}</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-300">{g.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            </article>
          ))}
        </div>
      </section>
    </Shell>
  );
}
