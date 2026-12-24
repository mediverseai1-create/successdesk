import { NextResponse } from "next/server";
import { SAGE_RULES, SageError, sageContext } from "@/lib/sage";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const question = String(body?.question ?? "").trim();
  if (!question || question.length > 1000) return NextResponse.json({ error: "Ask a question of up to 1,000 characters." }, { status: 400 });
  try {
    const sage = await sageContext();
    const data = { facts: sage.facts, accounts: sage.accounts.map(({ id: _id, ...a }) => a), openTasks: sage.tasks };
    const answer = await sage.generate(`${SAGE_RULES}\nIf the data cannot answer the question, say so. Be concise and name the accounts you rely on. Start list items with "- ".`, `Workspace data:\n${JSON.stringify(data)}\n\nQuestion: ${question}`);
    await sage.record(question, answer);
    return NextResponse.json({ answer });
  } catch (e) {
    if (e instanceof SageError) return NextResponse.json({ error: e.message }, { status: e.status });
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
