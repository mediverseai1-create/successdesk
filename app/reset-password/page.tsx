import AuthForm from "@/components/auth/AuthForm";
import { isConfigured } from "@/lib/supabase/config";
export const dynamic = "force-dynamic";
export const metadata = { title: "New password" };
export default async function Page({ searchParams }: { searchParams: Promise<{ plan?: string; notice?: string }> }) {
  const { plan, notice } = await searchParams;
  return <AuthForm mode="reset" configured={isConfigured()} plan={plan} notice={notice} />;
}
