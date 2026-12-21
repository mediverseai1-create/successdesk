"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Mode = "login" | "signup" | "forgot" | "reset";
const copy: Record<Mode, { title: string; button: string }> = {
  login: { title: "Sign in", button: "Sign in" },
  signup: { title: "Sign up", button: "Create account" },
  forgot: { title: "Reset your password", button: "Send reset link" },
  reset: { title: "Choose a new password", button: "Update password" },
};
export default function AuthForm({ mode, configured }: { mode: Mode; configured: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const input = "rounded-lg border border-slate-600 bg-transparent px-4 py-3";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError(""); setInfo("");
    if (!configured) return setError("Authentication isn't configured yet. Add the Supabase environment variables.");
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? "").trim(), password = String(f.get("password") ?? "");
    if (mode !== "reset" && !email) return setError("Enter your email.");
    if (mode !== "forgot" && password.length < 8) return setError("Password must be at least 8 characters.");
    setBusy(true);
    const supabase = createClient(); const origin = window.location.origin;
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push("/dashboard"); router.refresh();
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${origin}/auth/callback`, data: { full_name: String(f.get("name") ?? "").trim() } } });
        if (error) throw error;
        if (data.session) { router.push("/dashboard"); router.refresh(); } else setInfo("Check your inbox to confirm your email, then sign in.");
      } else if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` });
        if (error) throw error;
        setInfo("If that email has an account, a reset link is on its way.");
      } else {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        router.push("/dashboard"); router.refresh();
      }
    } catch (err) { setError(err instanceof Error ? err.message : "Something went wrong."); }
    setBusy(false);
  }
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-4 px-6">
      <Link href="/" className="mb-4 text-lg font-semibold">← SuccessDesk</Link>
      <h1 style={{ fontSize: "2rem" }}>{copy[mode].title}</h1>
      <form onSubmit={submit} className="flex flex-col gap-4">
        {mode === "signup" && <input name="name" placeholder="Full name" className={input} />}
        {mode !== "reset" && <input name="email" type="email" placeholder="Email" autoComplete="email" className={input} />}
        {mode !== "forgot" && <input name="password" type="password" placeholder={mode === "reset" ? "New password" : "Password"} autoComplete={mode === "login" ? "current-password" : "new-password"} className={input} />}
        <button disabled={busy} className="rounded-full bg-white py-3 font-semibold text-black disabled:opacity-50">{busy ? "Please wait…" : copy[mode].button}</button>
      </form>
      {error && <p className="text-sm text-rose-300">{error}</p>}
      {info && <p className="text-sm text-emerald-300">{info}</p>}
      {!configured && <p className="text-xs text-amber-300">Setup needed: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are not set.</p>}
      <div className="flex justify-between text-sm text-slate-400">
        {mode === "login" && <><Link href="/signup">New here? Sign up</Link><Link href="/forgot-password">Forgot password?</Link></>}
        {mode === "signup" && <Link href="/login">Have an account? Sign in</Link>}
        {mode === "forgot" && <Link href="/login">Back to sign in</Link>}
      </div>
    </main>
  );
}
