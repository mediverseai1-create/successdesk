"use client";
import { useState } from "react";
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const json = await res.json().catch(() => ({}));
    if (res.ok) { setState("ok"); (e.target as HTMLFormElement).reset(); } else { setState("error"); setMsg(json.error ?? "Something went wrong."); }
  }
  const f = "w-full rounded-lg border border-slate-600 bg-transparent px-4 py-3";
  return (
    <form onSubmit={submit} className="mx-auto mt-10 flex max-w-lg flex-col gap-4">
      <input name="name" required placeholder="Your name" className={f} />
      <input name="email" type="email" required placeholder="Work email" className={f} />
      <textarea name="message" required rows={5} placeholder="How can we help?" className={f} />
      <button disabled={state === "sending"} className="rounded-full bg-white py-3 font-semibold text-black disabled:opacity-50">{state === "sending" ? "Sending…" : "Send message"}</button>
      {state === "ok" && <p className="text-emerald-300">Thanks — your message was sent.</p>}
      {state === "error" && <p className="text-rose-300">{msg}</p>}
    </form>
  );
}
