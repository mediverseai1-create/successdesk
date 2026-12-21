const logos = ["Northwind","Lumen","Brightpath","Oakline","Fathom","Kestrel","Halcyon","Pivotal"];
export default function LogoStrip() {
  return (
    <section className="border-y border-[#1b3a40] bg-[#04141a] py-10">
      <p className="text-center text-sm uppercase tracking-widest text-slate-400">Trusted by customer teams at fast-growing companies</p>
      <div className="mx-auto mt-6 flex max-w-6xl flex-wrap items-center justify-center gap-x-12 gap-y-4 px-6 text-xl font-semibold text-slate-500">
        {logos.map((l) => <span key={l}>{l}</span>)}
      </div>
    </section>
  );
}
