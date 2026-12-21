import Shell from "@/components/Shell";
export const metadata = { title: "SuccessDesk — About" };
const values = [["Clarity first","Customer data should be easy to read and easy to trust."],["Shared outcomes","Vendors and customers succeed when they work from one plan."],["Respect the work","Automation should remove busywork, never replace judgement."]];
export default function About() {
  return (
    <Shell>
      <section className="bg-gradient-to-b from-[#05121a] to-[#2a1458] px-6 py-28 text-center">
        <h1 className="mx-auto max-w-4xl  leading-tight">We build for the people who keep customers happy</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">SuccessDesk exists so customer teams spend less time hunting for context and more time helping customers win.</p>
      </section>
      <section className="bg-[#0a1f24] px-6 py-24">
        <div className="mx-auto max-w-3xl space-y-5 text-lg text-slate-300">
          <h2 className=" text-white">Our story</h2>
          <p>Customer teams juggle spreadsheets, inboxes and half a dozen tools to answer simple questions. We set out to bring that context into one workspace that the whole team, and the customer, can share.</p>
          <p>Today SuccessDesk combines account data, shared plans, automation and an AI assistant so every conversation starts informed.</p>
        </div>
      </section>
      <section className="bg-[#04141a] px-6 py-24">
        <h2 className="text-center ">What we believe</h2>
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
          {values.map(([t, d]) => <div key={t} className="rounded-2xl border border-[#1b3a40] bg-[#0a1f24] p-7 card-hover"><h3 className="text-2xl">{t}</h3><p className="mt-3 text-slate-300">{d}</p></div>)}
        </div>
      </section>
    </Shell>
  );
}

