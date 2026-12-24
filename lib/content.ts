export type Feature = { title: string; body: string };
export type Page = { slug: string; name: string; eyebrow: string; headline: string; intro: string; grad: string; features: Feature[]; steps: string[]; faq: [string, string][] };
const f = (list: [string, string][]): Feature[] => list.map(([title, body]) => ({ title, body }));

export const productPages: Page[] = [
  { slug: "risk-prediction", name: "Risk prediction", eyebrow: "Platform", headline: "Predict which revenue is at risk before it leaves", intro: "Sage analyzes health, renewal timing, contract value and account notes, then ranks the accounts most likely to churn and states why.", grad: "from-emerald-400 to-teal-700",
    features: f([["Ranked churn risk","Every analysis returns your highest priority accounts, rated high, medium or low risk."],["Stated reasoning","Each rating names the signals behind it, so leaders can challenge and trust the call."],["Revenue context","Contract value and renewal date are weighed together, so attention follows the money."]]),
    steps: ["Add your accounts with value, health and renewal date","Run a Sage portfolio analysis","Work the ranked list from the top"],
    faq: [["How is risk assessed?","Sage is an AI model that reasons over the records in your workspace. Treat its ratings as expert assessments to review, not guarantees."],["Where does the data come from?","From the account records your team enters in SuccessDesk."]] },
  { slug: "action-engine", name: "Action engine", eyebrow: "Platform", headline: "Turn every risk signal into an owned next action", intro: "Sage decides what should happen next on each priority account and creates the tasks, with due dates, the moment you approve them.", grad: "from-fuchsia-500 to-purple-800",
    features: f([["Recommended actions","A specific next step for each priority account, grounded in its record."],["One-step task creation","Approve the plan and Sage writes the tasks and due dates."],["Execution tracking","Open and completed work stays linked to the account it protects."]]),
    steps: ["Review the recommended actions","Approve them to create tasks","Close them out and run the next analysis"],
    faq: [["Does Sage act without approval?","No. Sage proposes the plan and your team approves it before any task is created."],["Can tasks be edited?","You can complete or delete any task, and add your own."]] },
  { slug: "ask-sage", name: "Ask Sage", eyebrow: "Platform", headline: "Get portfolio answers in seconds, not in spreadsheets", intro: "Ask a business question in plain language. Sage answers from your own accounts and open tasks, using totals the platform calculates.", grad: "from-violet-500 to-cyan-600",
    features: f([["Grounded answers","Sage works only from your workspace records and says when they cannot answer."],["Calculated figures","Revenue, health and renewal totals are computed by the platform, not guessed by the model."],["Question history","Recent answers are saved for your next review."]]),
    steps: ["Ask your question","Review the answer and the accounts it names","Move to action"],
    faq: [["Can other companies see my data?","No. Every workspace is isolated at the database level."],["Are analyses limited?","Each plan includes a set number of Sage analyses."]] },
  { slug: "revenue-dashboard", name: "Revenue dashboard", eyebrow: "Platform", headline: "See recurring revenue, health and renewals in one view", intro: "A live command view of your portfolio: total ARR, average health, upcoming renewals and the accounts that need intervention.", grad: "from-orange-400 to-rose-700",
    features: f([["Portfolio metrics","Accounts, ARR, average health and renewals due in 60 days."],["Health distribution","See how much of the book is healthy, on watch or at risk."],["Search and export","Filter by name or status and export any view to CSV."]]),
    steps: ["Add accounts","Monitor the overview","Export for your operating review"],
    faq: [["Is the data live?","Yes. The dashboard reads the same records your team edits."]] },
];

export const solutionPages: Page[] = [
  { slug: "churn-reduction", name: "Churn reduction", eyebrow: "Solutions", headline: "Protect recurring revenue with earlier intervention", intro: "Sage surfaces weakening accounts with the reason attached, so your team acts while the outcome can still change.", grad: "from-emerald-400 to-teal-700",
    features: f([["Early warning","At-risk accounts are flagged on the overview."],["Prioritized effort","Teams spend time where contract value is most exposed."],["Clear next step","Every priority account leaves the analysis with an action."]]),
    steps: ["Load your book of business","Run the analysis","Intervene on high risk first"], faq: [["Who is this for?","Customer success, account management and revenue leaders at B2B companies."]] },
  { slug: "renewals", name: "Renewal execution", eyebrow: "Solutions", headline: "Walk into every renewal with a plan already running", intro: "Track renewal dates against health and value, and let Sage schedule the preparation work before the deadline arrives.", grad: "from-sky-400 to-indigo-700",
    features: f([["Renewal visibility","Renewals due in the next 60 days sit on the overview."],["Exposure in dollars","Know how much ARR is up for renewal, not just how many logos."],["Scheduled preparation","Sage turns the plan into dated tasks."]]),
    steps: ["Record renewal dates","Ask Sage what is exposed","Approve the preparation tasks"], faq: [["How far ahead can I see?","The overview highlights 60 days. Any date can be recorded and asked about."]] },
  { slug: "account-teams", name: "Account teams", eyebrow: "Solutions", headline: "Raise the coverage of every account manager", intro: "Sage does the reading and triage, so managers spend their hours on decisions and customer conversations.", grad: "from-orange-400 to-rose-700",
    features: f([["Faster preparation","Brief on any account with one question."],["Consistent triage","The same signals are weighed for every account."],["Visible follow-through","Actions are recorded against the account they serve."]]),
    steps: ["Centralize account records","Triage with Sage","Execute from the task list"], faq: [["Does it replace account managers?","No. It removes analysis time and leaves judgment with your team."]] },
];

export const guides: { title: string; steps: string[] }[] = [
  { title: "Set up your portfolio", steps: ["Create your account and confirm your email.","Open Accounts and add each customer with its annual recurring revenue, health score from 0 to 100 and renewal date.","Add context in the notes field: usage changes, sponsor changes and open issues. Sage reads these notes."] },
  { title: "Run a Sage portfolio analysis", steps: ["Open Sage AI in your workspace and choose Analyze portfolio.","Review the ranked accounts, the risk rating and the reason for each.","Choose Create tasks to turn the recommended actions into dated work."] },
  { title: "Manage your plan", steps: ["Open Billing to see your plan, account usage and Sage analyses used.","Choose a paid plan to continue to secure Stripe checkout.","Your plan activates once Stripe confirms the payment."] },
];

export const navMenus: Record<"Platform" | "Solutions", { label: string; href: string }[]> = {
  Platform: productPages.map((p) => ({ label: p.name, href: `/product/${p.slug}` })),
  Solutions: solutionPages.map((p) => ({ label: p.name, href: `/solutions/${p.slug}` })),
};
