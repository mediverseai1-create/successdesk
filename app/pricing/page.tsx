import Link from "next/link";
import Shell from "@/components/Shell";
export const metadata = { title: "SuccessDesk — Pricing" };
const plans = [
  { name: "Starter", price: "Free", blurb: "For individuals and small teams getting organised.", href: "/signup", cta: "Sign up", feats: ["Up to 25 accounts","Shared workspaces","Basic health score","10 Sage questions included"] },
  { name: "Growth", price: "$47", blurb: "For teams running one-to-many programs.", href: process.env.NEXT_PUBLIC_STRIPE_LINK_47, cta: "Upgrade", feats: ["Up to 500 accounts","Playbooks","Segments & alerts","200 Sage questions included"] },
  { name: "Scale", price: "$57", blurb: "For hybrid teams with mixed coverage models.", href: process.env.NEXT_PUBLIC_STRIPE_LINK_57, cta: "Upgrade", feats: ["Up to 5,000 accounts","Custom dashboards","Scheduled reports","1,000 Sage questions included"] },
  { name: "Enterprise", price: "$97", blurb: "For high-touch teams that need every seat.", href: process.env.NEXT_PUBLIC_STRIPE_LINK_97, cta: "Upgrade", feats: ["Unlimited accounts","Unlimited full seats","Approvals & audit trail","Priority support"], tag: "Unlimited full seats" },
];
const faqs = [["Can I switch plans?","Yes, upgrade whenever you need more room."],["Is there a free trial?","The Starter plan is free with no card required."],["How do I pay?","Upgrades use a secure Stripe checkout link."]];
export default function Pricing() {
  return (
    <Shell>
      <section className="bg-white px-6 py-24 text-black">
        <h1 className="text-center ">Four plans, one platform.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-center text-lg text-slate-600">Every plan includes the same core features. Choose the amount of room your team needs.</p>
        <div className="mx-auto mt-14 grid max-w-6xl border border-slate-300 md:grid-cols-4">
          {plans.map((p) => (
            <div key={p.name} className="border-slate-300 md:border-r last:border-r-0">
              <div className="h-9 bg-gradient-to-r from-cyan-400 to-indigo-700 text-center text-xs font-extrabold uppercase leading-9 tracking-widest text-white">{p.tag ?? ""}</div>
              <div className="p-8">
                <h2 className=" font-extrabold">{p.name}</h2>
                <p className="mt-2 text-4xl">{p.price}{p.price !== "Free" && <span className="text-base text-slate-500"> /mo</span>}</p>
                <p className="mt-4 min-h-14 text-slate-600">{p.blurb}</p>
                <a href={p.href} className="mt-6 inline-block rounded-full bg-black px-6 py-3 text-white">{p.cta}</a>
                <ul className="mt-6 space-y-2 text-slate-700">{p.feats.map((f) => <li key={f}>✓ {f}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-slate-500">Prices are monthly. Paid access is activated after payment is verified on our side.</p>
      </section>
      <section className="bg-[#0a1f24] px-6 py-20">
        <h2 className="text-center ">Pricing questions</h2>
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-[#1b3a40] border-y border-[#1b3a40]">
          {faqs.map(([q, a]) => <details key={q} className="py-5"><summary className="cursor-pointer text-xl">{q}</summary><p className="mt-3 text-slate-300">{a}</p></details>)}
        </div>
        <p className="mt-8 text-center text-slate-400">Questions? <Link href="/contact" className="text-white underline">Contact us</Link></p>
      </section>
    </Shell>
  );
}

