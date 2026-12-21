export type Feature = { title: string; body: string };
export type Page = { slug: string; name: string; eyebrow: string; headline: string; intro: string; grad: string; features: Feature[]; steps: string[]; faq: [string, string][] };

export const productPages: Page[] = [
  { slug: "collaboration", name: "Collaboration", eyebrow: "Product", headline: "Shared plans your customers actually open", intro: "Give every account a living workspace where your team and the customer agree on goals, owners and next steps.", grad: "from-sky-400 to-indigo-700",
    features: [["Shared workspaces","Each customer gets a plan with tasks, files and notes both sides can edit."],["Templates","Start from onboarding, adoption or renewal templates and tailor them per account."],["Live feedback","Send short surveys from inside the workspace and route answers to the account owner."],["Meeting notes","Capture agendas, decisions and follow-ups next to the account history."],["Permissions","Choose what customers can see and change, field by field."],["Activity trail","See who did what and when, for every shared item."]].map(([title, body]) => ({ title, body })),
    steps: ["Pick a template or start blank","Invite customer contacts","Track tasks to completion together"],
    faq: [["Can customers edit workspaces?","Yes, within the permissions you set for each contact."],["Do customers need an account?","They can join with a secure invite link."]] },
  { slug: "health-scores", name: "Health scores", eyebrow: "Product", headline: "See trouble before your customers say a word", intro: "Combine product usage, support activity and commercial data into a score you define and can explain.", grad: "from-emerald-400 to-teal-700",
    features: [["Custom scoring","Choose the signals and weights that match how your customers succeed."],["Segments","Slice accounts by plan, region, owner, lifecycle stage or any custom trait."],["Trend lines","Watch score movement over weeks and months, not just a snapshot."],["Risk alerts","Notify owners when a key account drops below a threshold."],["Account timeline","One chronological view of every meaningful event."],["Bulk views","Work through lists of accounts with saved filters."]].map(([title, body]) => ({ title, body })),
    steps: ["Connect your data sources","Define signals and weights","Act on accounts that need attention"],
    faq: [["Can I have several scores?","Yes. Create separate scores per segment or product."],["Is the score explainable?","Every score shows the signals that moved it."]] },
  { slug: "playbooks", name: "Playbooks", eyebrow: "Product", headline: "Turn repeat work into automatic routines", intro: "Build playbooks that create tasks, send nudges and update fields when accounts reach the moments that matter.", grad: "from-fuchsia-500 to-purple-800",
    features: [["Triggers","Start a playbook from a score change, date, field update or milestone."],["Task sequences","Assign steps with due dates and owners automatically."],["Onboarding flows","Standardise kick-off, training and go-live."],["Renewal runs","Begin renewal prep on schedule, well before the date."],["Approvals","Add review steps for sensitive actions."],["Run history","Audit what ran, for which account, and the result."]].map(([title, body]) => ({ title, body })),
    steps: ["Choose a trigger","Add steps and owners","Turn it on and monitor runs"],
    faq: [["Can I test a playbook first?","Yes. Run it against a single account before enabling it broadly."],["Can playbooks message customers?","They can create tasks and drafts; sending stays under your control."]] },
  { slug: "analytics", name: "Analytics", eyebrow: "Product", headline: "Dashboards built from the data your team already works in", intro: "Report on retention, expansion, workload and engagement without exporting a single spreadsheet.", grad: "from-orange-400 to-rose-700",
    features: [["Retention & expansion","Follow net revenue movement by cohort, segment or owner."],["Workload","See account load per manager and spot gaps."],["Custom dashboards","Arrange charts and tables for each audience."],["Scheduled reports","Email a dashboard to leadership every Monday."],["Exports","Download any view as CSV."],["Shareable links","Share a read-only view with stakeholders."]].map(([title, body]) => ({ title, body })),
    steps: ["Pick a metric","Slice by segment","Share or schedule"],
    faq: [["Is the data live?","Dashboards read the same live records your team edits."],["Can I export?","Any table exports to CSV."]] },
  { slug: "sage-ai", name: "Sage AI", eyebrow: "Product", headline: "Ask a question, get an answer grounded in your accounts", intro: "Sage reads the records your workspace already holds and helps you summarise, prioritise and prepare.", grad: "from-violet-500 to-cyan-600",
    features: [["Account summaries","Get a plain-language briefing before any call."],["Portfolio questions","Ask which accounts renew soon with falling usage."],["Draft follow-ups","Generate a first draft from meeting notes for you to edit."],["Cited answers","Every answer points back to the records it used."],["Permission aware","Sage only sees what you can see."],["Usage limits","Track AI usage against your plan."]].map(([title, body]) => ({ title, body })),
    steps: ["Ask in plain language","Review the cited answer","Act on it in one click"],
    faq: [["Does Sage invent numbers?","Figures come from calculated records; Sage explains them rather than creating them."],["Is my data used for training?","No. Your workspace data stays yours."]] },
];

export const solutionPages: Page[] = [
  { slug: "onboarding", name: "Onboarding", eyebrow: "Solutions", headline: "Get new customers live faster", intro: "Run consistent kick-offs, track every milestone and keep customers informed from signature to go-live.", grad: "from-sky-400 to-indigo-700",
    features: [["Kick-off templates","Repeatable plans per segment."],["Milestone tracking","Know exactly where each customer stands."],["Shared checklists","Customers tick off their part."],["Time-to-value metrics","Measure days to first success."]].map(([title, body]) => ({ title, body })),
    steps: ["Launch a plan on signature","Track milestones","Hand off to ongoing success"], faq: [["Can I have different plans per tier?","Yes, templates can vary by segment."]] },
  { slug: "renewals", name: "Renewals", eyebrow: "Solutions", headline: "Make renewals a routine, not a scramble", intro: "Forecast upcoming renewals, prepare early and surface risk while there is still time to act.", grad: "from-emerald-400 to-teal-700",
    features: [["Renewal calendar","Every upcoming date in one place."],["Forecasting","Roll up expected retention by owner."],["Early-warning alerts","Flag falling accounts ahead of time."],["Prep playbooks","Auto-create tasks 90, 60 and 30 days out."]].map(([title, body]) => ({ title, body })),
    steps: ["Import renewal dates","Start prep automatically","Review risk weekly"], faq: [["Does it sync with my CRM?","CRM fields can be mapped into account records."]] },
  { slug: "support-teams", name: "Support teams", eyebrow: "Solutions", headline: "Give support the full customer picture", intro: "Show ticket history, health and open tasks alongside each conversation so every reply is informed.", grad: "from-fuchsia-500 to-purple-800",
    features: [["Ticket context","See recent tickets inside the account."],["Escalation paths","Route risky accounts to the owner."],["Satisfaction trends","Track sentiment over time."],["Shared notes","Keep support and success aligned."]].map(([title, body]) => ({ title, body })),
    steps: ["Connect your helpdesk","Surface context on accounts","Escalate with one click"], faq: [["Which helpdesks work?","Zendesk and Intercom are supported through integrations."]] },
  { slug: "account-management", name: "Account management", eyebrow: "Solutions", headline: "Grow the accounts you already have", intro: "Spot expansion signals, plan stakeholder coverage and keep a clear record of every relationship.", grad: "from-orange-400 to-rose-700",
    features: [["Expansion signals","Highlight accounts nearing plan limits."],["Stakeholder maps","Know who you know at each customer."],["Opportunity tracking","Link tasks to revenue goals."],["Portfolio views","Compare accounts side by side."]].map(([title, body]) => ({ title, body })),
    steps: ["Segment your book","Flag expansion signals","Plan outreach"], faq: [["Can I track expansion revenue?","Yes, through analytics dashboards."]] },
];

export const resourceSections: Record<string, { name: string; intro: string; items: [string, string][] }> = {
  blog: { name: "Blog", intro: "Ideas and lessons for customer teams.", items: [["Building a health score you can defend","Choose signals, set weights, and explain every change."],["A calmer way to run renewals","Start early, share context, avoid the last-minute rush."],["What to put in a shared success plan","Goals, owners and dates both sides agree on."]] },
  guides: { name: "Guides", intro: "Step-by-step walkthroughs.", items: [["Set up your first workspace","Create an account, invite teammates, import customers."],["Write your first playbook","From trigger to task in ten minutes."],["Connect your CRM","Map fields and sync on a schedule."]] },
  "help-centre": { name: "Help centre", intro: "Answers to common questions.", items: [["Managing your plan","Upgrade, downgrade and view billing."],["Roles and permissions","Control who sees and edits what."],["Troubleshooting imports","Fix common CSV and sync issues."]] },
  changelog: { name: "Changelog", intro: "What's new in SuccessDesk.", items: [["Sage account briefings","Summaries before every call."],["Scheduled dashboard emails","Send reports on a cadence."],["Playbook approvals","Add review steps to sensitive automations."]] },
};

export const navMenus: Record<string, { label: string; href: string }[]> = {
  Product: productPages.map((p) => ({ label: p.name, href: `/product/${p.slug}` })),
  Solutions: solutionPages.map((p) => ({ label: p.name, href: `/solutions/${p.slug}` })),
  Resources: Object.entries(resourceSections).map(([s, r]) => ({ label: r.name, href: `/resources/${s}` })),
};
