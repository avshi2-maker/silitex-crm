"use client";
// page.tsx (src/app/desk/page.tsx) · updated 07.12.2026 10:15 (Asia/Jerusalem) — v1.33.0 + 📰 Articles card · 06.12.2026 18:40 — v1.32.0 + 🎯 Focus map card · 06.12.2026 17:45 — v1.30.1 + direct buttons: equivalents, catalogue, Ask AI, website knowledge · created 06.12.2026 17:30 — v1.30.0 📬 SILITEX DESK — Federica's side (partner login; the owner sees the same page as a preview): strip "at your own pace", NEW questions first (amber), then PENDING (grey), then answered (green); date-stamp ticker on each; her own question to Avshi; link to the prospect review.
import { useEffect, useState } from "react";
import Link from "next/link";
import QCard from "@/components/desk/QCard";
import AskAvshi from "@/components/desk/AskAvshi";
import { isPending, type DeskQ } from "@/lib/desk-types";
const OPEN = [
  { href: "/offsets", icon: "🌍", t: "Global equivalents", d: "Competitor grade → Silitex equivalent, with INCI checks." },
  { href: "/products", icon: "📕", t: "Catalogue 2026", d: "Your sector catalogues, searchable; PDFs inside." },
  { href: "/ask", icon: "🔎", t: "Ask Silitex (AI)", d: "Answers with sources. No source = no answer." },
  { href: "/desk/knowledge", icon: "📚", t: "Website knowledge", d: "The silitex.it texts the AI answers from. Correct what is wrong." },
];
const openCls = "flex items-start gap-3 rounded-xl border-2 border-slate-200 p-3 min-h-[48px] hover:border-ink-900 hover:bg-amber-50";
export default function DeskPage() {
  const [items, setItems] = useState<DeskQ[] | null>(null); const [who, setWho] = useState(""); const [err, setErr] = useState(""); const [all, setAll] = useState(false);
  useEffect(() => { fetch("/api/desk").then((r) => r.json()).then((j) => { setItems(j.items || []); setWho(j.partner || ""); }).catch(() => setErr("The Desk could not be loaded. Please refresh.")); }, []);
  const change = (q: DeskQ) => setItems((x) => (x || []).map((y) => (y.id === q.id ? q : y)));
  const rank = (q: DeskQ) => (q.fresh ? 0 : 1) * 10 + (q.prio === "blocker" ? 0 : q.prio === "important" ? 1 : 2);
  const pending = (items || []).filter(isPending).sort((a, b) => rank(a) - rank(b) || a.asked_at.localeCompare(b.asked_at));
  const done = (items || []).filter((q) => q.status === "answered").sort((a, b) => (b.answered_at || "").localeCompare(a.answered_at || ""));
  const fresh = pending.filter((q) => q.fresh).length; const name = who ? who.charAt(0).toUpperCase() + who.slice(1) : "Federica";
  return (
    <div dir="ltr" className="space-y-4 text-left max-w-6xl">
      <div><div className="text-sm text-slate-500">Hello {name}{!who && " (owner preview — this is what Federica sees)"}</div>
        <h1 className="text-3xl font-extrabold text-ink-900">Silitex Desk — {items ? pending.length : "…"} {pending.length === 1 ? "question is" : "questions are"} waiting{fresh > 0 && <span className="ms-2 align-middle text-sm px-2.5 py-1 rounded-full bg-amber-500 text-ink-900 font-extrabold">{fresh} NEW</span>}</h1></div>
      <div className="rounded-2xl bg-ink-900 text-white px-5 py-4 text-base">✍️ <b className="text-amber-300">Federica, please fill and send at your own pace.</b> No deadline, one question at a time. A short answer is fine, in English or Italian. Nothing is sent by e-mail — Avshi sees each answer in his CRM, and it is kept so he never asks the same thing twice.</div>
      {err && <div className="text-red-700">{err}</div>}
      <div className="flex flex-wrap gap-5 items-start">
        <div className="flex-[999_1_560px] min-w-0 space-y-3">
          {items && !pending.length && <div className="rounded-2xl border bg-white p-5 text-lg">Nothing is waiting. Thank you!</div>}
          {pending.map((q) => <QCard key={q.id} q={q} onChange={change} />)}
          {done.length > 0 && <h2 className="text-xl font-bold pt-3">Your answers ({done.length})</h2>}
          {(all ? done : done.slice(0, 3)).map((q) => <QCard key={q.id} q={q} onChange={change} />)}
          {done.length > 3 && <button type="button" className="text-sm underline text-slate-600" onClick={() => setAll(!all)}>{all ? "Show fewer" : "Show all " + done.length + " answers"}</button>}
        </div>
        <div className="flex-[1_1_280px] min-w-0 space-y-3">
          <Link href="/desk/articles" className="block rounded-2xl border-2 border-emerald-600 bg-emerald-50 p-4 hover:bg-emerald-100"><div className="font-bold text-lg">📰 Articles for your review →</div><div className="text-sm text-slate-700">One technical article per industry. Tick, correct, add the Silitex products and data sheets.</div></Link>
          <Link href="/desk/focus" className="block rounded-2xl border-2 border-amber-500 bg-amber-50 p-4 hover:bg-amber-100"><div className="font-bold text-lg">🎯 Focus map →</div><div className="text-sm text-slate-700">Avshi&apos;s whole prospect list by industry. One tick per industry: where is Silitex strong?</div></Link>
          <Link href="/desk/prospects" className="block rounded-2xl border-2 border-ink-900 bg-white p-4 hover:bg-amber-50"><div className="font-bold text-lg">Prospect review →</div><div className="text-sm text-slate-600">Israeli customers Avshi would like your view on: where is Silitex strong?</div></Link>
          <AskAvshi />
          <div className="rounded-2xl border bg-white p-4 text-sm text-slate-600 space-y-2"><div className="font-bold text-ink-900">What you can open here</div>
            {OPEN.map((o) => <Link key={o.href} href={o.href} className={openCls}><span className="text-xl">{o.icon}</span><span><b className="block text-ink-900">{o.t}</b>{o.d}</span></Link>)}
            <div>Not visible to you: Avshi&apos;s prices to customers and his private notes.</div></div>
        </div>
      </div>
    </div>
  );
}
