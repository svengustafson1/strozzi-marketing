"use client";
import { useState, useCallback } from "react";
import { SplashScreen } from "@/components/splash-screen";
import { WaitlistForm } from "@/components/waitlist-form";

function Navbar() {
  return (
    <nav className="fixed top-0 z-40 w-full border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <span className="text-lg font-bold tracking-tight text-slate-900" style={{letterSpacing:"-0.04em"}}>Strozzi</span>
        <a href="#waitlist" className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 transition-colors">Join waitlist</a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white pt-16">
      <div className="mx-auto max-w-4xl px-6 py-24">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.05] tracking-tight" style={{letterSpacing:"-0.03em"}}>
          The Medicis built<br/>the bank.
          <span className="block mt-2 text-slate-400">We do not need it<br/>anymore.</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg text-slate-500 leading-relaxed">
          Strozzi is an AI financial advisor built for the Bitcoin era. Your goals. Your keys. Your financial life assembled around your intent — not a bank's product catalog.
        </p>
        <div id="waitlist" className="mt-10">
          <WaitlistForm className="max-w-lg" />
        </div>
      </div>
    </section>
  );
}

function History() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-mono text-slate-400 tracking-widest uppercase">1434</span>
          <p className="mt-6 text-xl text-slate-600 leading-relaxed">
            The Medici family consolidated control of Florence and, with it, the architecture of Western finance. Centralized. Intermediated. Permission-based. You approach the institution. You ask to participate. The ledger belongs to them.
          </p>
          <p className="mt-6 text-xl font-medium text-slate-900 leading-relaxed">
            That system is 600 years old. It is ending.
          </p>
        </div>
      </div>
    </section>
  );
}

function PhaseOne() {
  const cols = [
    { title: "Your life, not their products", body: "Strozzi understands your income, obligations, goals, and timeline. It builds a Bitcoin strategy around your actual life — not a standardized product it was paid to sell you." },
    { title: "Non-custodial, always", body: "Your keys stay yours. No exceptions. The moment a company holds your Bitcoin, you have rebuilt the Medici bank. Strozzi never touches your coins." },
    { title: "Aligned incentives", body: "Subscription only. No commissions. No products to sell. The only way Strozzi succeeds is if you find it valuable enough to keep paying for it." },
  ];
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-16">
          <span className="text-xs font-mono text-slate-400 tracking-widest uppercase">Phase 1</span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 tracking-tight" style={{letterSpacing:"-0.02em"}}>Intelligence</h2>
          <p className="mt-4 text-slate-500 max-w-lg">A conversational Bitcoin financial advisor. Tell Strozzi what you are building. It tells you exactly what to do.</p>
          <p className="mt-6 text-2xl font-bold text-slate-900">$29 / month</p>
        </div>
        <div className="grid gap-12 md:grid-cols-3">
          {cols.map(c => (
            <div key={c.title}>
              <div className="h-px w-10 bg-slate-300 mb-5" />
              <h3 className="font-semibold text-slate-900 mb-3">{c.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PhaseTwo() {
  const items = [
    "Lightning Network for daily spending",
    "Non-custodial wallet layer",
    "Goal-based financial structures",
    "Automated DCA execution",
    "Full financial narrative — past, present, future",
  ];
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-mono text-slate-400 tracking-widest uppercase">Phase 2</span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 tracking-tight" style={{letterSpacing:"-0.02em"}}>Operating System</h2>
          <p className="mt-4 text-slate-500">Coming after Phase 1 proves itself. The intelligence layer becomes the execution layer.</p>
          <ul className="mt-8 space-y-3">
            {items.map(i => (
              <li key={i} className="flex items-center gap-3 text-slate-600 text-sm">
                <span className="h-px w-6 bg-slate-300 shrink-0" />
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  const quotes = [
    "Your keys. Your coins. Always.",
    "The bank was a necessary intermediary for a world without Bitcoin. That world is ending.",
    "Advice you can trust because the incentives are aligned.",
  ];
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="space-y-16">
          {quotes.map((q, i) => (
            <blockquote key={i} className={`font-bold tracking-tight text-slate-900 leading-tight ${i===0 ? "text-4xl sm:text-5xl" : i===1 ? "text-2xl sm:text-3xl text-slate-700" : "text-xl sm:text-2xl text-slate-500"}`} style={{letterSpacing:"-0.02em"}}>
              {q}
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-3xl font-bold text-slate-900 mb-3 tracking-tight" style={{letterSpacing:"-0.02em"}}>Be among the first.</h2>
        <p className="text-slate-500 mb-8 max-w-md">Phase 1 opens to a small group. Join the waitlist to be considered.</p>
        <WaitlistForm className="max-w-lg" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white py-12">
      <div className="mx-auto max-w-5xl px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="font-bold text-slate-900 tracking-tight" style={{letterSpacing:"-0.03em"}}>Strozzi</p>
          <p className="text-sm text-slate-400 mt-1">The rival that should have won.</p>
        </div>
        <p className="text-sm text-slate-400">© {new Date().getFullYear()} Strozzi</p>
      </div>
    </footer>
  );
}

export default function Home() {
  const [splash, setSplash] = useState(true);
  const done = useCallback(() => setSplash(false), []);
  return (
    <>
      {splash && <SplashScreen onComplete={done} />}
      <main style={{opacity: splash ? 0 : 1, transition: "opacity 0.6s ease"}}>
        <Navbar />
        <Hero />
        <History />
        <PhaseOne />
        <PhaseTwo />
        <Philosophy />
        <FinalCTA />
        <Footer />
      </main>
    </>
  );
}
