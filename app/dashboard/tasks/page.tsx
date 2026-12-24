import { createClient } from "@/lib/supabase/server";
import { addTask, deleteTask, toggleTask } from "../actions";
const field = "rounded-lg border border-slate-600 bg-transparent px-3 py-2 text-sm";
export const metadata = { title: "Tasks" };
export default async function Tasks({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const supabase = await createClient();
  const [{ data: tasks }, { data: accounts }] = await Promise.all([
    supabase.from("tasks").select("id,title,due_date,done,accounts(name)").order("done").order("due_date", { ascending: true, nullsFirst: false }),
    supabase.from("accounts").select("id,name").order("name"),
  ]);
  return (
    <div>
      <h1 style={{ fontSize: "1.9rem" }}>Tasks</h1>
      {error && <p className="mt-4 rounded-lg bg-rose-400/10 p-3 text-sm text-rose-300">{error}</p>}
      <form action={addTask} className="mt-6 flex flex-wrap gap-3 rounded-xl border border-[#1b3a40] bg-[#0a1f24] p-5">
        <input name="title" required placeholder="What needs doing?" className={`${field} min-w-60 flex-1`} />
        <input name="due_date" type="date" className={field} />
        <select name="account_id" className={`${field} bg-[#04141a]`}><option value="">No account</option>{(accounts ?? []).map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select>
        <button className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-black">Add task</button>
      </form>
      <ul className="mt-6 divide-y divide-[#1b3a40] rounded-xl border border-[#1b3a40] bg-[#0a1f24]">
        {(tasks ?? []).length === 0 && <li className="p-6 text-center text-slate-400">No tasks yet.</li>}
        {(tasks ?? []).map((t) => {
          const acc = Array.isArray(t.accounts) ? t.accounts[0] : t.accounts;
          return (
            <li key={t.id} className="flex items-center gap-3 p-4 text-sm">
              <form action={toggleTask}><input type="hidden" name="id" value={t.id} /><input type="hidden" name="done" value={String(!t.done)} />
                <button aria-label={t.done ? "Mark open" : "Mark done"} className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${t.done ? "border-[#35d6c4] bg-[#35d6c4] text-black" : "border-slate-500"}`}>{t.done ? "✓" : ""}</button></form>
              <span className={`flex-1 ${t.done ? "text-slate-500 line-through" : ""}`}>{t.title}{acc?.name && <span className="ml-2 text-xs text-slate-500">· {acc.name}</span>}</span>
              <span className="text-xs text-slate-400">{t.due_date ?? ""}</span>
              <form action={deleteTask}><input type="hidden" name="id" value={t.id} /><button className="text-xs text-slate-500 hover:text-rose-300">Delete</button></form>
            </li>);
        })}
      </ul>
    </div>
  );
}
