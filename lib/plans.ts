export type PlanId = "free" | "growth" | "scale" | "enterprise";
export type Plan = { name: string; price: string; accountLimit: number; aiLimit: number; blurb: string; link?: string };

export const PLANS: Record<PlanId, Plan> = {
  free: { name: "Free", price: "$0", accountLimit: 25, aiLimit: 10, blurb: "Prove the value on your first accounts." },
  growth: { name: "Starter", price: "$47", accountLimit: 500, aiLimit: 200, blurb: "For teams scaling a recurring revenue book.", link: process.env.NEXT_PUBLIC_STRIPE_LINK_47 },
  scale: { name: "Plus", price: "$57", accountLimit: 5000, aiLimit: 1000, blurb: "For operators running large portfolios.", link: process.env.NEXT_PUBLIC_STRIPE_LINK_57 },
  enterprise: { name: "Pro", price: "$97", accountLimit: Infinity, aiLimit: 5000, blurb: "For businesses with no ceiling on accounts.", link: process.env.NEXT_PUBLIC_STRIPE_LINK_97 },
};
export const PLAN_IDS = Object.keys(PLANS) as PlanId[];
export const isPlanId = (v: unknown): v is PlanId => typeof v === "string" && (PLAN_IDS as string[]).includes(v);
export const planOf = (p: string | null | undefined) => PLANS[isPlanId(p) ? p : "free"];
export const planFeatures = (p: Plan) => [
  p.accountLimit === Infinity ? "Unlimited accounts" : `${p.accountLimit.toLocaleString("en-US")} accounts`,
  `${p.aiLimit.toLocaleString("en-US")} Sage analyses included`,
  "Churn risk analysis and next actions",
  "Portfolio dashboard, tasks and CSV export",
];
export const statusOf = (h: number) => (h >= 70 ? "Healthy" : h >= 40 ? "Watch" : "At risk");
export const statusTone: Record<string, string> = { Healthy: "bg-emerald-400/20 text-emerald-300", Watch: "bg-amber-400/20 text-amber-300", "At risk": "bg-rose-400/20 text-rose-300" };
