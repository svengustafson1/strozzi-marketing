"use client";
import { useState } from "react";

export function WaitlistForm({ className = "" }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({email}) });
      if (!res.ok) throw new Error();
      setStatus("success"); setEmail("");
    } catch { setStatus("error"); }
  }

  if (status==="success") return (
    <div className={className}>
      <p className="text-sm text-slate-500 border border-slate-200 rounded px-4 py-3 inline-block">You are on the list.</p>
    </div>
  );

  return (
    <form onSubmit={submit} className={`flex flex-col sm:flex-row gap-3 ${className}`}>
      <input type="email" required placeholder="your@email.com" value={email} onChange={e=>setEmail(e.target.value)} disabled={status==="loading"}
        className="flex-1 h-12 px-4 border border-slate-300 rounded text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:border-slate-900 bg-white" />
      <button type="submit" disabled={status==="loading"}
        className="h-12 px-8 bg-slate-900 text-white text-sm font-medium rounded hover:bg-slate-700 disabled:opacity-50 transition-colors whitespace-nowrap">
        {status==="loading" ? "..." : "Join the waitlist"}
      </button>
      {status==="error" && <p className="text-sm text-slate-500 sm:absolute sm:mt-14">Something went wrong. Try again.</p>}
    </form>
  );
}
