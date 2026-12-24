"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { planOf } from "@/lib/plans";

async function ctx() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return { supabase, user };
}
const str = (f: FormData, k: string, max = 200) => String(f.get(k) ?? "").trim().slice(0, max);
const back = (path: string, error: string): never => redirect(`${path}?error=${encodeURIComponent(error)}`);

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

export async function addAccount(f: FormData) {
  const { supabase, user } = await ctx();
  const name = str(f, "name", 120), email = str(f, "contact_email");
  const arr = Number(f.get("arr") || 0), health = Number(f.get("health") || 70);
  const renewal = str(f, "renewal_date");
  if (!name) back("/dashboard/accounts", "Account name is required.");
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) back("/dashboard/accounts", "Contact email looks invalid.");
  if (!Number.isFinite(arr) || arr < 0) back("/dashboard/accounts", "ARR must be zero or more.");
  if (!Number.isInteger(health) || health < 0 || health > 100) back("/dashboard/accounts", "Health must be a whole number from 0 to 100.");
  const [{ data: profile }, { count }] = await Promise.all([
    supabase.from("profiles").select("plan").eq("id", user.id).single(),
    supabase.from("accounts").select("id", { count: "exact", head: true }),
  ]);
  const plan = planOf(profile?.plan);
  if ((count ?? 0) >= plan.accountLimit) back("/dashboard/accounts", `Your ${plan.name} plan allows ${plan.accountLimit} accounts. Upgrade on the Billing page to add more.`);
  const { error } = await supabase.from("accounts").insert({ name, contact_email: email || null, arr, health, renewal_date: renewal || null, notes: str(f, "notes", 1000) || null });
  if (error) back("/dashboard/accounts", error.message);
  revalidatePath("/dashboard", "layout");
  redirect("/dashboard/accounts");
}
export async function deleteAccount(f: FormData) {
  const { supabase } = await ctx();
  await supabase.from("accounts").delete().eq("id", str(f, "id", 64));
  revalidatePath("/dashboard", "layout");
}
export async function addTask(f: FormData) {
  const { supabase } = await ctx();
  const title = str(f, "title");
  if (!title) back("/dashboard/tasks", "Task title is required.");
  const { error } = await supabase.from("tasks").insert({ title, due_date: str(f, "due_date") || null, account_id: str(f, "account_id", 64) || null });
  if (error) back("/dashboard/tasks", error.message);
  revalidatePath("/dashboard", "layout");
  redirect("/dashboard/tasks");
}
export async function toggleTask(f: FormData) {
  const { supabase } = await ctx();
  await supabase.from("tasks").update({ done: f.get("done") === "true" }).eq("id", str(f, "id", 64));
  revalidatePath("/dashboard", "layout");
}
export async function deleteTask(f: FormData) {
  const { supabase } = await ctx();
  await supabase.from("tasks").delete().eq("id", str(f, "id", 64));
  revalidatePath("/dashboard", "layout");
}
export async function updateProfile(f: FormData) {
  const { supabase, user } = await ctx();
  const { error } = await supabase.from("profiles").update({ full_name: str(f, "full_name", 120), company: str(f, "company", 120) }).eq("id", user.id);
  if (error) back("/dashboard/settings", error.message);
  revalidatePath("/dashboard", "layout");
  redirect("/dashboard/settings?saved=1");
}

/** Turns an approved Sage analysis into tasks. Skips accounts not in this workspace and duplicates. */
export async function createSageTasks(items: { accountId: string; action: string; dueInDays: number }[]) {
  const { supabase } = await ctx();
  const list = (Array.isArray(items) ? items : []).slice(0, 8);
  const [{ data: accounts }, { data: open }] = await Promise.all([
    supabase.from("accounts").select("id").in("id", list.map((i) => String(i.accountId))),
    supabase.from("tasks").select("account_id,title").eq("done", false),
  ]);
  const owned = new Set((accounts ?? []).map((a) => a.id)), existing = new Set((open ?? []).map((t) => `${t.account_id}|${t.title}`));
  const rows = list.flatMap((i) => {
    const title = String(i.action ?? "").trim().slice(0, 200);
    if (!owned.has(i.accountId) || !title || existing.has(`${i.accountId}|${title}`)) return [];
    const days = Math.min(60, Math.max(1, Math.round(Number(i.dueInDays)) || 7));
    return [{ account_id: i.accountId, title, due_date: new Date(Date.now() + days * 864e5).toISOString().slice(0, 10) }];
  });
  if (rows.length) {
    const { error } = await supabase.from("tasks").insert(rows);
    if (error) throw new Error("insert failed");
    revalidatePath("/dashboard", "layout");
  }
  return { created: rows.length };
}
