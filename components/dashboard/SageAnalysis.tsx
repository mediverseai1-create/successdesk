"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createSageTasks } from "@/app/dashboard/actions";

type Item = { accountId: string; name: string; arr: number; risk: "High" | "Medium" | "Low"; reason: string; action: string; dueInDays: number };
const tone = { Low: "bg-emerald-400/20 text-emerald-300", Medium: "bg-amber-400/20 text-amber-300", High: "bg-rose-400/20 text-rose-300" };

export default function SageAnalysis() {
  const router = useRouter();
  const [busy, setBusy] = useState<"" | "analyze" | "create">("");
  const [error, setError] = useState(""), [done, setDone] = useState("");
  const [result, setResult] = useState<{ summary: string; items: Item[] } | null>(null);

  async function analyze() {
    setBusy("analyze"); setError(""); setDone(""); setResult(null);
    try {
      const res = await fetch("/api/sage/analyze", { method: "POST", signal: AbortSignal.timeout(95000) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) setError(json.error ?? "Something went wrong. Please try again."); else { setResult(json); router.refresh(); }
    } catch { setError("The analysis did not finish. Please try again."); }
    setBusy("");
  }
  async function create() {
    if (!result) return;
    setBusy("create"); setError("");
    try {
      const { created } = await createSageTasks(result.items.map(({ accountId, action, dueInDays }) => ({ accountId, action, dueInDays })));
      setDone(created ? `${created} ${created === 1 ? "task" : "tasks"} created. Open Tasks to track them.` : "These actions are already on your task list.");
    } catch { setError("The tasks could not be created. Please try again."); }
    setBusy("");
  }
  return (
    <section className="rounded-xl border border-[#1b3a40] bg-[#0a1f24] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h2 style={{ fontSize: "1.2rem" }}>Portfolio analysis</h2><p className="mt-1 text-sm text-slate-400">Predict churn risk and set the next action for your priority accounts.</p></div>
        <button onClick={analyze} disabled={!!busy} className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black disabled:opacity-50">{busy === "analyze" ? "Analyzing" : "Analyze portfolio"}</button>
      </div>
      {error && <p role="alert" className="mt-4 rounded-lg bg-rose-400/10 p-3 text-sm text-rose-300">{error}</p>}
      {result && (
        <div className="mt-5">
          <p className="text-sm">{result.summary}</p>
          <ul className="mt-4 divide-y divide-[#1b3a40] text-sm">
            {result.items.map((i) => (
              <li key={i.accountId} className="py-3">
                <div className="flex flex-wrap items-center gap-3"><span className="font-medium">{i.name}</span><span className={`rounded-full px-3 py-0.5 text-xs ${tone[i.risk]}`}>{i.risk} risk</span><span className="text-slate-400">${i.arr.toLocaleString("en-US")} ARR</span></div>
                <p className="mt-1 text-slate-400">{i.reason}</p>
                <p className="mt-1">{i.action} <span className="text-slate-500">Due in {i.dueInDays} days.</span></p>
              </li>
            ))}
          </ul>
          {done ? <p role="status" className="mt-3 text-sm text-emerald-300">{done}</p> : <button onClick={create} disabled={!!busy} className="mt-4 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black disabled:opacity-50">{busy === "create" ? "Creating" : "Create tasks"}</button>}
        </div>
      )}
    </section>
  );
}
