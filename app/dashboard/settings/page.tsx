import { createClient } from "@/lib/supabase/server";
import { updateProfile } from "../actions";
const field = "w-full rounded-lg border border-slate-600 bg-transparent px-4 py-3";
export const metadata = { title: "Settings" };
export default async function Settings({ searchParams }: { searchParams: Promise<{ error?: string; saved?: string }> }) {
  const { error, saved } = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: p } = await supabase.from("profiles").select("full_name,company").eq("id", user!.id).maybeSingle();
  return (
    <div className="max-w-lg">
      <h1 style={{ fontSize: "1.9rem" }}>Settings</h1>
      {error && <p className="mt-4 rounded-lg bg-rose-400/10 p-3 text-sm text-rose-300">{error}</p>}
      {saved && <p className="mt-4 rounded-lg bg-emerald-400/10 p-3 text-sm text-emerald-300">Profile saved.</p>}
      <form action={updateProfile} className="mt-6 flex flex-col gap-4">
        <label className="text-sm text-slate-400">Email<input disabled value={user!.email ?? ""} className={`${field} mt-1 opacity-60`} /></label>
        <label className="text-sm text-slate-400">Full name<input name="full_name" defaultValue={p?.full_name ?? ""} className={`${field} mt-1`} /></label>
        <label className="text-sm text-slate-400">Company<input name="company" defaultValue={p?.company ?? ""} className={`${field} mt-1`} /></label>
        <button className="self-start rounded-full bg-white px-6 py-3 font-semibold text-black">Save changes</button>
      </form>
    </div>
  );
}
