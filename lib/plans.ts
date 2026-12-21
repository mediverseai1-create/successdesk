export type PlanId = "free" | "growth" | "scale" | "enterprise";
export const PLANS: Record<PlanId, { name: string; price: string; accountLimit: number; aiLimit: number; link?: string }> = {
  free: { name: "Starter", price: "Free", accountLimit: 25, aiLimit: 10 },
  growth: { name: "Growth", price: "$47/mo", accountLimit: 500, aiLimit: 200, link: process.env.NEXT_PUBLIC_STRIPE_LINK_47 },
  scale: { name: "Scale", price: "$57/mo", accountLimit: 5000, aiLimit: 1000, link: process.env.NEXT_PUBLIC_STRIPE_LINK_57 },
  enterprise: { name: "Enterprise", price: "$97/mo", accountLimit: Infinity, aiLimit: 5000, link: process.env.NEXT_PUBLIC_STRIPE_LINK_97 },
};
export const planOf = (p: string | null | undefined) => PLANS[(p as PlanId) in PLANS ? (p as PlanId) : "free"];
export const statusOf = (h: number) => (h >= 70 ? "Healthy" : h >= 40 ? "Watch" : "At risk");
export const statusTone: Record<string, string> = { Healthy: "bg-emerald-400/20 text-emerald-300", Watch: "bg-amber-400/20 text-amber-300", "At risk": "bg-rose-400/20 text-rose-300" };
