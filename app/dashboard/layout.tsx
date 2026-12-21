import { redirect } from "next/navigation";
import Sidebar from "@/components/dashboard/Sidebar";
import { createClient } from "@/lib/supabase/server";
import { isConfigured } from "@/lib/supabase/config";
import { planOf } from "@/lib/plans";
import { signOut } from "./actions";
export const dynamic = "force-dynamic";
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (!isConfigured()) return <main className="p-10 text-amber-300">Supabase environment variables are not set, so the dashboard is unavailable.</main>;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles").select("plan").eq("id", user.id).maybeSingle();
  return (
    <div className="flex min-h-screen flex-col bg-[#04141a] md:flex-row">
      <Sidebar email={user.email ?? ""} plan={planOf(profile?.plan).name} signOut={signOut} />
      <main className="min-w-0 flex-1 p-5 md:p-10">{children}</main>
    </div>
  );
}
