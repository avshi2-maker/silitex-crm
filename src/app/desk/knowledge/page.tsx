"use client";
// page.tsx (src/app/desk/knowledge/page.tsx) · updated 08.12.2026 09:20 (Asia/Jerusalem) — v1.35.0 partner side in EN / IT / RU, never Hebrew · created 06.12.2026 17:45 (Asia/Jerusalem) — v1.30.1 📬 WEBSITE KNOWLEDGE — Federica's side (read-only): every silitex.it page and note the AI answers from, searchable; "This is wrong / outdated" on each one sends her correction to Avshi (visible Send button).
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useLang } from "@/i18n";
import { stamp } from "@/lib/desk-types";
type Page = { id: string; title: string; kind: string; added: string | null; text: string };
function Item({ p }: { p: Page }) {
  const { t: tr } = useLang();
  const [open, setOpen] = useState(false); const [fix, setFix] = useState(false); const [m, setM] = useState(""); const [st, setSt] = useState<"" | "busy" | "ok" | "err">("");
  const send = async () => { setSt("busy"); try { const r = await fetch("/api/desk/knowledge", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: p.id, title: p.title, message: m }) }); if (!r.ok) throw new Error(); setM(""); setFix(false); setSt("ok"); } catch { setSt("err"); } };
  return (
    <div className="rounded-xl border bg-white">
      <button type="button" className="w-full text-left px-4 py-3 flex flex-wrap items-center gap-2 min-h-[48px]" onClick={() => setOpen(!open)} aria-expanded={open}><b className="text-[15px]">{p.title}</b><span className="text-xs px-2 py-0.5 rounded-full border bg-slate-50 text-slate-600">{tr(p.kind)}</span><span className="ms-auto text-xs font-mono text-slate-400">{p.added ? tr("added") + " " + stamp(p.added.slice(0, 10)) : ""} {open ? "▲" : "▼"}</span></button>
      {open && (
        <div className="px-4 pb-4 space-y-2 border-t">
          <div className="text-sm whitespace-pre-wrap pt-3 text-slate-800">{p.text || tr("No text stored for this page.")}</div>
          {!fix && <button type="button" className="px-3 py-2 rounded-lg border-2 border-ink-900 text-sm font-bold bg-white hover:bg-amber-50" onClick={() => { setFix(true); setSt(""); }}>✏️ {tr("This is wrong / outdated")}</button>}
          {fix && (
            <div className="space-y-2">
              <textarea className="w-full border rounded-lg p-2 text-sm" rows={3} aria-label={tr("What should it say?")} placeholder={tr("What is wrong, and what should it say? English or Italian.")} value={m} onChange={(e) => setM(e.target.value)} />
              <div className="flex gap-2"><button type="button" className="px-4 py-2 rounded-lg bg-brand-500 text-white text-sm font-bold disabled:opacity-40" disabled={st === "busy" || m.trim().length < 3} onClick={send}>{st === "busy" ? tr("Sending…") : tr("Send correction to Avshi")}</button><button type="button" className="px-3 py-2 rounded-lg border text-sm" onClick={() => setFix(false)}>{tr("Cancel")}</button></div>
            </div>)}
          {st === "ok" && <div className="text-sm text-emerald-700">{tr("✓ Sent. Avshi corrects the knowledge base; the AI then answers with your text.")}</div>}
          {st === "err" && <div className="text-sm text-red-700">{tr("Not sent — please try again.")}</div>}
        </div>)}
    </div>
  );
}
export default function DeskKnowledge() {
  const { t: tr } = useLang();
  const [items, setItems] = useState<Page[] | null>(null); const [s, setS] = useState(""); const [err, setErr] = useState("");
  useEffect(() => { fetch("/api/desk/knowledge").then((r) => r.json()).then((j) => setItems(j.items || [])).catch(() => setErr("The list could not be loaded. Please refresh.")); }, []);
  const hits = useMemo(() => { const t = s.trim().toLowerCase(); return (items || []).filter((p) => !t || (p.title + " " + p.text).toLowerCase().includes(t)); }, [items, s]);
  return (
    <div dir="ltr" className="space-y-4 text-left max-w-4xl">
      <div><Link href="/desk" className="text-sm underline text-slate-600">← Silitex Desk</Link><h1 className="text-3xl font-extrabold text-ink-900">{tr("Website knowledge")} — {items ? items.length : "…"} {tr("pages")}</h1>
        <div className="text-slate-600 text-sm">{tr("This is the text the AI answers from: your silitex.it product and family pages, plus a few notes. Read-only. If something is wrong or outdated, open it and press:")} <b>{tr("This is wrong / outdated")}</b></div></div>
      <input className="w-full border-2 rounded-xl px-4 py-3 text-base bg-white" placeholder={tr("Search a product, INCI name or word")} aria-label={tr("Search")} value={s} onChange={(e) => setS(e.target.value)} />
      {err && <div className="text-red-700">{tr(err)}</div>}
      {items && <div className="text-sm text-slate-500">{hits.length} {tr("shown")}</div>}
      <div className="space-y-2">{hits.slice(0, 200).map((p) => <Item key={p.id} p={p} />)}</div>
    </div>
  );
}
