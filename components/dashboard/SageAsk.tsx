"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
const examples = ["Which renewals in the next 60 days carry the most exposure?", "Which accounts need executive attention first?", "Give the board a five line portfolio summary."];
export default function SageAsk() {
  const router = useRouter();
  const [q, setQ] = useState(""), [busy, setBusy] = useState(false), [error, setError] = useState(""), [answer, setAnswer] = useState("");
  async function ask(text: string) {
    if (!text.trim() || busy) return;
    setBusy(true); setError(""); setAnswer("");
    try {
      const res = await fetch("/api/sage", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: text }) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) setError(json.error ?? "Something went wrong."); else { setAnswer(json.answer); setQ(""); router.refresh(); }
    } catch { setError("Network error. Please try again."); }
    setBusy(false);
  }
  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); ask(q); }} className="flex flex-col gap-3 sm:flex-row">
        <input value={q} onChange={(e) => setQ(e.target.value)} maxLength={1000} placeholder="Ask about revenue, risk or renewals" aria-label="Question for Sage" className="flex-1 rounded-lg border border-slate-600 bg-transparent px-4 py-3" />
        <button disabled={busy || !q.trim()} className="rounded-full bg-white px-6 py-3 font-semibold text-black disabled:opacity-50">{busy ? "Analyzing" : "Ask Sage"}</button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">{examples.map((e) => <button key={e} type="button" onClick={() => ask(e)} disabled={busy} className="rounded-full border border-[#1b3a40] px-3 py-1 text-xs text-slate-300 hover:bg-white/5 disabled:opacity-50">{e}</button>)}</div>
      {error && <p className="mt-4 rounded-lg bg-rose-400/10 p-3 text-sm text-rose-300">{error}</p>}
      {answer && <div className="mt-4 whitespace-pre-wrap rounded-xl border border-[#35d6c4]/40 bg-[#0a1f24] p-5 text-sm leading-relaxed">{answer}</div>}
    </div>
  );
}
