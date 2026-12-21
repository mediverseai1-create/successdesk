import AuthForm from "@/components/auth/AuthForm";
import { isConfigured } from "@/lib/supabase/config";
export const dynamic = "force-dynamic";
export default function Page() { return <AuthForm mode="forgot" configured={isConfigured()} />; }
