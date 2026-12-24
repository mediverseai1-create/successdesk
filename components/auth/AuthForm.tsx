"use client";
import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/Logo";
import { createClient } from "@/lib/supabase/client";

type Mode = "login" | "signup" | "forgot" | "reset";
const copy: Record<Mode, { title: string; lead: string; button: string }> = {
  login: { title: "Sign in", lead: "Access your revenue intelligence workspace.", button: "Sign in" },
  signup: { title: "Create account", lead: "Put Sage to work on your customer portfolio.", button: "Create account" },
  forgot: { title: "Reset your password", lead: "We will email a secure reset link to your work address.", button: "Send reset link" },
  reset: { title: "Set a new password", lead: "Choose a password of at least 8 characters.", button: "Update password" },
};
const UNAVAILABLE = "The service is temporarily unavailable. Please try again shortly.";
const withTimeout = <T,>(p: Promise<T>) => Promise.race([p, new Promise<never>((_, reject) => setTimeout(() => reject(new Error("This is taking too long. Check your connection and try again.")), 15000))]);

export default function AuthForm({ mode, configured, plan, notice }: { mode: Mode; configured: boolean; plan?: string; notice?: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(notice === "reset-expired" ? "That reset link has expired or was opened in a different browser. Request a new one." : "");
  const [info, setInfo] = useState(notice === "confirmed" ? "Sign in to continue. If you just confirmed your email, your account is ready." : "");
  const input = "w-full rounded-lg border border-slate-600 bg-transparent px-4 py-3";
  const next = plan ? `/checkout?plan=${encodeURIComponent(plan)}` : "/dashboard";
  const planQuery = plan ? `?plan=${encodeURIComponent(plan)}` : "";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError(""); setInfo("");
    if (!configured) return setError(UNAVAILABLE);
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? "").trim(), password = String(f.get("password") ?? "");
    if (mode !== "reset" && !email) return setError("Enter your work email.");
    if (mode !== "forgot" && !password) return setError("Enter your password.");
    if ((mode === "signup" || mode === "reset") && password.length < 8) return setError("Password must be at least 8 characters.");
    setBusy(true);
    const supabase = createClient();
    const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || window.location.origin;
    try {
      if (mode === "login") {
        const { error } = await withTimeout(supabase.auth.signInWithPassword({ email, password }));
        if (error) throw error;
        window.location.assign(next); return;
      }
      if (mode === "signup") {
        const { data, error } = await withTimeout(supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`, data: { full_name: String(f.get("name") ?? "").trim() } } }));
        if (error) throw error;
        if (data.session) { window.location.assign(next); return; }
        setInfo("Check your inbox and open the confirmation link to activate your account.");
      } else if (mode === "forgot") {
        const { error } = await withTimeout(supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }));
        if (error) throw error;
        setInfo("If that email has an account, a reset link is on its way.");
      } else {
        const { error } = await withTimeout(supabase.auth.updateUser({ password }));
        if (error) throw error;
        window.location.assign("/dashboard"); return;
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "";
      setError(!message || /failed to fetch|network/i.test(message) ? UNAVAILABLE : message);
    }
    setBusy(false);
  }
  return (
    <main className="hero-glow flex min-h-screen items-center justify-center px-6 py-10">
      <div className="flex w-full max-w-sm flex-col gap-4">
        <Logo className="mb-4" />
        <h1 style={{ fontSize: "1.9rem" }}>{copy[mode].title}</h1>
        <p className="text-sm text-slate-400">{copy[mode].lead}</p>
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          {mode === "signup" && <input name="name" placeholder="Full name" autoComplete="name" aria-label="Full name" className={input} />}
          {mode !== "reset" && <input name="email" type="email" placeholder="Work email" autoComplete="email" aria-label="Work email" className={input} />}
          {mode !== "forgot" && <input name="password" type="password" placeholder={mode === "reset" ? "New password" : "Password"} aria-label="Password" autoComplete={mode === "login" ? "current-password" : "new-password"} className={input} />}
          <button disabled={busy} className="rounded-full bg-white py-3 font-semibold text-black disabled:opacity-50">{busy ? "Please wait" : copy[mode].button}</button>
        </form>
        {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
        {info && <p role="status" className="text-sm text-emerald-300">{info}</p>}
        <div className="flex flex-wrap justify-between gap-2 text-sm text-slate-400">
          {mode === "login" && <><Link href={`/signup${planQuery}`}>New to SuccessDesk? Sign up</Link><Link href="/forgot-password">Forgot password?</Link></>}
          {mode === "signup" && <Link href={`/login${planQuery}`}>Already have an account? Sign in</Link>}
          {mode === "forgot" && <Link href="/login">Back to sign in</Link>}
        </div>
      </div>
    </main>
  );
}
