const faqs = [
  ["Who is SuccessDesk for?","Customer success, account management and support teams that want one place for account context, tasks and reporting."],
  ["Do I need a credit card to start?","No. The free plan needs only an email address."],
  ["Can I connect my existing tools?","Yes. CRM, support, chat and data warehouse integrations bring your data in automatically."],
  ["How does Sage use my data?","Sage answers questions using only the accounts and records your workspace can access."],
  ["Can I change plans later?","Any time. Upgrade from the billing page when your team grows."],
];
export default function Faq() {
  return (
    <section className="bg-[#0a1f24] px-6 py-24">
      <h2 className="text-center ">Questions, answered</h2>
      <div className="mx-auto mt-12 max-w-3xl divide-y divide-[#1b3a40] border-y border-[#1b3a40]">
        {faqs.map(([q, a]) => (
          <details key={q} className="group py-5"><summary className="cursor-pointer list-none text-xl">{q}</summary><p className="mt-3 text-slate-300">{a}</p></details>
        ))}
      </div>
    </section>
  );
}

