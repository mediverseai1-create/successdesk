import Shell from "@/components/Shell";
import PlanGrid from "@/components/PlanGrid";
export const metadata = { title: "Pricing" };
const faqs = [
  ["What counts as a Sage analysis?", "Each portfolio analysis and each question to Sage counts as one. The number shown is the total included with your plan."],
  ["How do we pay?", "Create your account, then complete secure checkout with Stripe."],
  ["When does a paid plan activate?", "As soon as Stripe confirms the payment."],
];
export default function Pricing() {
  return (
    <Shell>
      <section className="bg-white px-6 py-24 text-black">
        <h1 className="text-center">Priced to scale with your revenue book</h1>
        <p className="mx-auto mt-5 max-w-2xl text-center text-lg text-slate-600">Every plan runs the same AI engine. Choose the capacity your business needs.</p>
        <PlanGrid />
      </section>
      <section className="bg-[#0a1f24] px-6 py-20">
        <h2 className="text-center">Pricing questions</h2>
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-[#1b3a40] border-y border-[#1b3a40]">
          {faqs.map(([q, a]) => <details key={q} className="py-5"><summary className="cursor-pointer text-xl">{q}</summary><p className="mt-3 text-slate-300">{a}</p></details>)}
        </div>
      </section>
    </Shell>
  );
}
