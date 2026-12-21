import Link from "next/link";
import Shell from "@/components/Shell";
import type { Page } from "@/lib/content";
export default function ContentPage({ p }: { p: Page }) {
  return (
    <Shell>
      <section className="hero-glow px-6 pb-32 pt-20 text-center">
        <p className="text-sm font-extrabold uppercase tracking-widest text-[#35d6c4]">{p.eyebrow} · {p.name}</p>
        <h1 className="mx-auto mt-5 max-w-4xl  leading-tight md:">{p.headline}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">{p.intro}</p>
        <div className="mt-9 flex justify-center gap-4">
          <Link href="/signup" className="whitespace-nowrap rounded-full bg-white px-6 py-4 font-semibold text-black sm:px-8">Sign up free</Link>
          <Link href="/login" className="rounded-full border border-white/30 px-8 py-4 font-semibold">Sign in</Link>
        </div>
      </section>
      <section className="bg-[#0a1f24] px-6 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className={`h-80 rounded-lg bg-gradient-to-br ${p.grad} p-10`}><div className="h-full rounded-xl bg-white/90 p-5"><div className="h-12 rounded bg-slate-200" /><div className="mt-4 h-4 w-2/3 rounded bg-slate-300" /><div className="mt-3 h-3 rounded bg-slate-200" /><div className="mt-2 h-3 w-4/5 rounded bg-slate-200" /></div></div>
          <div><h2 className="">How it works</h2><ol className="mt-6 space-y-4">{p.steps.map((s, i) => <li key={s} className="flex gap-4 text-lg text-slate-200"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#35d6c4] font-bold text-black">{i + 1}</span>{s}</li>)}</ol></div>
        </div>
      </section>
      <section className="bg-[#04141a] px-6 py-24">
        <h2 className="text-center ">What you get</h2>
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">
          {p.features.map((f) => <div key={f.title} className="rounded-2xl border border-[#1b3a40] bg-[#0a1f24] p-7 card-hover"><h3 className="text-2xl">{f.title}</h3><p className="mt-3 text-slate-300">{f.body}</p></div>)}
        </div>
      </section>
      <section className="bg-[#0a1f24] px-6 py-20">
        <h2 className="text-center ">Common questions</h2>
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-[#1b3a40] border-y border-[#1b3a40]">
          {p.faq.map(([q, a]) => <details key={q} className="py-5"><summary className="cursor-pointer text-xl">{q}</summary><p className="mt-3 text-slate-300">{a}</p></details>)}
        </div>
      </section>
    </Shell>
  );
}

