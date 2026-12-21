import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import { resourceSections } from "@/lib/content";
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(resourceSections).map((slug) => ({ slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const r = resourceSections[slug]; if (!r) notFound();
  return (
    <Shell>
      <section className="bg-[#0a1f24] px-6 py-24">
        <h1 className="text-center ">{r.name}</h1>
        <p className="mt-4 text-center text-lg text-slate-300">{r.intro}</p>
        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
          {r.items.map(([t, d]) => (
            <article key={t} className="rounded-2xl border border-[#1b3a40] bg-[#04141a] p-7">
              <h2 className="text-2xl">{t}</h2>
              <p className="mt-3 text-slate-300">{d}</p>
            </article>
          ))}
        </div>
      </section>
    </Shell>
  );
}
