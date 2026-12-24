const faqs = [
  ["Who is SuccessDesk built for?", "B2B companies with recurring revenue: customer success, account management and revenue leadership teams."],
  ["What does the AI actually do?", "Sage analyzes your account records, predicts churn risk, recommends the next action and creates the tasks your team approves."],
  ["Where does the data come from?", "Your team adds account records in SuccessDesk, including value, health, renewal date and notes."],
  ["Is our data isolated?", "Yes. Each workspace can read and change only its own records, enforced in the database."],
  ["What does it cost to start?", "The Free plan needs no card. Paid monthly plans raise your account and analysis limits."],
];
export default function Faq() {
  return (
    <section className="bg-[#0a1f24] px-6 py-24">
      <h2 className="text-center">What decision makers ask</h2>
      <div className="mx-auto mt-12 max-w-3xl divide-y divide-[#1b3a40] border-y border-[#1b3a40]">
        {faqs.map(([q, a]) => <details key={q} className="py-5"><summary className="cursor-pointer text-xl">{q}</summary><p className="mt-3 text-slate-300">{a}</p></details>)}
      </div>
    </section>
  );
}
