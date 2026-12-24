import AuthForm from "@/components/auth/AuthForm";
import { isConfigured } from "@/lib/supabase/config";
export const dynamic = "force-dynamic";
export const metadata = { title: "Create account" };
export default async function Page({ searchParams }: { searchParams: Promise<{ plan?: string; notice?: string }> }) {
  const { plan, notice } = await searchParams;
  return <AuthForm mode="signup" configured={isConfigured()} plan={plan} notice={notice} />;
}
