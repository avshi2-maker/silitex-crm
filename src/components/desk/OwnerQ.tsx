"use client";
// OwnerQ.tsx (src/components/desk/OwnerQ.tsx) · updated 06.12.2026 19:20 (Asia/Jerusalem) — v1.32.2 all texts through tr() (English when the CRM is in English) · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 one question on Avshi's side: NEW (amber) / pending (grey) / answered (green), date-stamp ticker, the answer + files + "saved to the knowledge base"; an answer that arrived by e-mail (e.g. from Eleonora) can be typed in here and is filed the same way.
import { useLang } from "@/i18n";
import { useState } from "react";
import Ticker from "./Ticker";
import { isPending, stamp, type DeskQ } from "@/lib/desk-types";
import { inputCls, btnGhost, btnPrimary } from "@/components/ui";
export default function OwnerQ({ q, onChange }: { q: DeskQ; onChange: (q: DeskQ) => void }) {
  const { t: tr, lang } = useLang(); void lang;
  const [open, setOpen] = useState(false); const [text, setText] = useState(""); const [by, setBy] = useState("Federica (e-mail)"); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const pend = isPending(q);
  const save = async () => { setBusy(true); setErr(""); try { const r = await fetch("/api/desk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "answer", id: q.id, answer: text, by }) }); const j = await r.json(); if (!r.ok || !j.item) throw new Error(j.error || tr("לא נשמר")); setOpen(false); setText(""); onChange(j.item as DeskQ); } catch (e: unknown) { setErr(e instanceof Error ? e.message : tr("שגיאה")); } finally { setBusy(false); } };
  const tone = !pend ? "border-emerald-400 bg-emerald-50/40" : q.fresh ? "border-amber-500 bg-amber-50" : "border-slate-300 bg-white";
  return (
    <div className={"rounded-xl border-2 p-3 space-y-2 " + tone}>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {!pend ? <span className="px-2 py-0.5 rounded-full bg-emerald-700 text-white font-bold">{tr("נענתה")}</span> : q.fresh ? <span className="px-2 py-0.5 rounded-full bg-amber-500 text-ink-900 font-extrabold">{tr("חדשה")}</span> : <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 font-bold">{tr("ממתינה (ישנה)")}</span>}
        {q.prio === "blocker" && pend && <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-800 font-bold">{tr("🔴 חוסם")}</span>}
        <span className="px-2 py-0.5 rounded-full border bg-white" dir="ltr">{q.cat} · {q.who}</span>
        {q.product && <span className="px-2 py-0.5 rounded-full border bg-white" dir="ltr">{q.product}</span>}
        {q.project && <span className="px-2 py-0.5 rounded-full border bg-white" dir="ltr">#{q.project}</span>}
        {q.fwd && pend && <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-900 font-bold">{tr("הועברה ל-")}{q.fwd.to} {tr("במייל")}</span>}
        {q.kb && <span className="px-2 py-0.5 rounded-full bg-ink-900 text-amber-300 font-bold">{tr("נשמרה במאגר")}</span>}
      </div>
      {q.he && <div className="font-bold">{q.he}</div>}
      <div dir="ltr" className={"text-left " + (q.he ? "text-sm text-slate-600" : "font-semibold")}>{q.q}</div>
      {q.note && <div className="text-xs text-slate-500" dir="auto">📝 {q.note}</div>}
      <Ticker q={q} he={lang === "he"} />
      {!pend && <div dir="ltr" className="text-left rounded-lg bg-white border p-3 text-[15px] whitespace-pre-wrap">{q.answer}<div className="text-xs text-slate-500 mt-1">— {q.by || "Silitex"}, {stamp(q.answered_at)}</div>{q.files.length > 0 && <div className="flex flex-wrap gap-2 mt-1">{q.files.map((f) => <a key={f.url} href={f.url} target="_blank" rel="noopener" className="text-sm underline text-brand-700">📎 {f.name}</a>)}</div>}</div>}
      {pend && !open && <button type="button" className={btnGhost} onClick={() => setOpen(true)}>{tr("✉️ התשובה הגיעה במייל — להזין כאן")}</button>}
      {pend && open && (
        <div className="space-y-2">
          <textarea className={inputCls} dir="ltr" rows={3} placeholder="Paste the answer as it was written" value={text} onChange={(e) => setText(e.target.value)} />
          <div className="flex flex-wrap items-center gap-2"><select className={inputCls + " !w-56"} value={by} onChange={(e) => setBy(e.target.value)} aria-label={tr("מי ענה")}><option>Federica (e-mail)</option><option>Eleonora (e-mail)</option><option>Silitex lab (e-mail)</option></select><button type="button" className={btnPrimary} disabled={busy || text.trim().length < 2} onClick={save}>{busy ? tr("שומר…") : tr("💾 שמור תשובה ותייק")}</button><button type="button" className={btnGhost} onClick={() => setOpen(false)}>{tr("ביטול")}</button>{err && <span className="text-sm text-red-700">⚠ {err}</span>}</div>
        </div>)}
    </div>
  );
}
