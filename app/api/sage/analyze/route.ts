import { NextResponse } from "next/server";
import { SAGE_RULES, SageError, sageContext } from "@/lib/sage";

const schema = {
  type: "OBJECT",
  properties: {
    summary: { type: "STRING" },
    items: { type: "ARRAY", items: { type: "OBJECT", properties: {
      accountId: { type: "STRING" }, risk: { type: "STRING", enum: ["High", "Medium", "Low"] },
      reason: { type: "STRING" }, action: { type: "STRING" }, dueInDays: { type: "INTEGER" },
    }, required: ["accountId", "risk", "reason", "action", "dueInDays"] } },
  },
  required: ["summary", "items"],
};

export async function POST() {
  try {
    const sage = await sageContext();
    const raw = await sage.generate(
      `${SAGE_RULES}\nPredict churn risk and decide the next action. Return up to 8 accounts, most urgent first, weighing health, renewal timing, contract value, notes and open tasks. "reason" is one sentence citing the signals. "action" is one imperative sentence under 120 characters. "dueInDays" is 1 to 60. "summary" is two sentences.`,
      `Workspace data:\n${JSON.stringify({ facts: sage.facts, accounts: sage.accounts, openTasks: sage.tasks })}`,
      { responseMimeType: "application/json", responseSchema: schema },
    );
    let parsed: { summary?: unknown; items?: unknown };
    try { parsed = JSON.parse(raw); } catch { throw new SageError("Sage could not complete the analysis. Please try again.", 502); }
    const byId = new Map(sage.accounts.map((a) => [a.id, a]));
    const items = (Array.isArray(parsed.items) ? parsed.items : []).flatMap((i) => {
      const account = byId.get(i?.accountId);
      if (!account || !["High", "Medium", "Low"].includes(i.risk)) return [];
      byId.delete(account.id);
      return [{ accountId: account.id, name: account.name, arr: account.arr, risk: i.risk as string, reason: String(i.reason ?? "").slice(0, 300), action: String(i.action ?? "").slice(0, 160), dueInDays: Math.min(60, Math.max(1, Math.round(Number(i.dueInDays)) || 7)) }];
    }).slice(0, 8);
    if (items.length === 0) throw new SageError("Sage could not complete the analysis. Please try again.", 502);
    const summary = String(parsed.summary ?? "").slice(0, 600);
    await sage.record("Portfolio analysis", [summary, ...items.map((i) => `- ${i.name} (${i.risk} risk): ${i.reason} Next: ${i.action}`)].join("\n"));
    return NextResponse.json({ summary, items });
  } catch (e) {
    if (e instanceof SageError) return NextResponse.json({ error: e.message }, { status: e.status });
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
