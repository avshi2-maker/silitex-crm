"use client";
// OwnerQ.tsx (src/components/desk/OwnerQ.tsx) · updated 12.12.2026 07:40 (Asia/Jerusalem) — v1.59.0 💶 "Add to price list" on an answer that holds a price → price list quote reader pre-filled (with the #SPR) · updated 11.12.2026 11:40 (Asia/Jerusalem) — v1.53.2 file links open through fileHref (PDF 401 fix) · updated 09.12.2026 06:30 (Asia/Jerusalem) — v1.51.1 question keeps its paragraphs · 09.12.2026 05:55 — v1.50.0 🔗 links shown · 09.12.2026 05:40 — v1.49.0 waiting question: ☐ tick box (bulk remove on the page) · ✏️ edit text / for whom / topic · 🗑 remove (two clicks; kept and restorable) · removed card shows ↩ restore · 06.12.2026 19:20 — v1.32.2 all texts through tr() (English when the CRM is in English) · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 one question on Avshi's side: NEW (amber) / pending (grey) / answered (green), date-stamp ticker, the answer + files + "saved to the knowledge base"; an answer that arrived by e-mail (e.g. from Eleonora) can be typed in here and is filed the same way.
import { fileHref } from "@/lib/desk-types";
import { useLang } from "@/i18n";
import { useState } from "react";
import Ticker from "./Ticker";
import LinkChips from "./LinkChips";
import { isPending, stamp, type DeskQ } from "@/lib/desk-types";
import { inputCls, btnGhost, btnPrimary } from "@/components/ui";
import { CATS } from "@/lib/fq-types";
import { FOR_WHO } from "@/lib/desk-types";
export default function OwnerQ({ q, onChange, picked, onPick }: { q: DeskQ; onChange: (q: DeskQ) => void; picked?: boolean; onPick?: (on: boolean) => void }) {
  const { t: tr, lang } = useLang(); void lang;
  const [open, setOpen] = useState(false); const [text, setText] = useState(""); const [by, setBy] = useState("Federica (e-mail)"); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const pend = isPending(q); const closed = q.status === "closed";
  const [edit, setEdit] = useState(false); const [eq, setEq] = useState(q.q); const [ew, setEw] = useState(q.who); const [ec, setEc] = useState(q.cat); const [sure, setSure] = useState(false);
  const post = async (body: Record<string, unknown>) => { setBusy(true); setErr(""); try { const r = await fetch("/api/desk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const j = await r.json(); if (!r.ok) throw new Error(j.error || tr("לא נשמר")); const it = (j.item || (j.items || [])[0]) as DeskQ | undefined; if (it) onChange(it); return true; } catch (e: unknown) { setErr(e instanceof Error ? e.message : tr("שגיאה")); return false; } finally { setBusy(false); setSure(false); } };
  const saveEdit = async () => { if (await post({ action: "edit", id: q.id, q: eq, who: ew, cat: ec })) setEdit(false); };
  const save = async () => { setBusy(true); setErr(""); try { const r = await fetch("/api/desk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "answer", id: q.id, answer: text, by }) }); const j = await r.json(); if (!r.ok || !j.item) throw new Error(j.error || tr("לא נשמר")); setOpen(false); setText(""); onChange(j.item as DeskQ); } catch (e: unknown) { setErr(e instanceof Error ? e.message : tr("שגיאה")); } finally { setBusy(false); } };
  const tone = closed ? "border-slate-200 bg-slate-50 opacity-70" : !pend ? "border-emerald-400 bg-emerald-50/40" : q.fresh ? "border-amber-500 bg-amber-50" : "border-slate-300 bg-white";
  return (
    <div className={"rounded-xl border-2 p-3 space-y-2 " + tone}>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {pend && onPick && <input type="checkbox" className="w-5 h-5 accent-red-600" checked={!!picked} onChange={(e) => onPick(e.target.checked)} aria-label={tr("לבחור להסרה")} />}
        {closed ? <span className="px-2 py-0.5 rounded-full bg-slate-400 text-white font-bold">{tr("הוסרה")}</span> : !pend ? <span className="px-2 py-0.5 rounded-full bg-emerald-700 text-white font-bold">{tr("נענתה")}</span> : q.fresh ? <span className="px-2 py-0.5 rounded-full bg-amber-500 text-ink-900 font-extrabold">{tr("חדשה")}</span> : <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 font-bold">{tr("ממתינה (ישנה)")}</span>}
        {q.prio === "blocker" && pend && <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-800 font-bold">{tr("🔴 חוסם")}</span>}
        <span className="px-2 py-0.5 rounded-full border bg-white" dir="ltr">{q.cat} · {q.who}</span>
        {q.product && <span className="px-2 py-0.5 rounded-full border bg-white" dir="ltr">{q.product}</span>}
        {q.project && <span className="px-2 py-0.5 rounded-full border bg-white" dir="ltr">#{q.project}</span>}
        {q.fwd && pend && <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-900 font-bold">{tr("הועברה ל-")}{q.fwd.to} {tr("במייל")}</span>}
        {q.kb && <span className="px-2 py-0.5 rounded-full bg-ink-900 text-amber-300 font-bold">{tr("נשמרה במאגר")}</span>}
      </div>
      {q.he && <div className="font-bold">{q.he}</div>}
      {!edit && <div dir="ltr" className={"text-left whitespace-pre-line " + (q.he ? "text-sm text-slate-600" : "font-semibold")}>{q.q}</div>}
      {edit && <EditBox eq={eq} setEq={setEq} ew={ew} setEw={setEw} ec={ec} setEc={setEc} busy={busy} onSave={saveEdit} onCancel={() => { setEdit(false); setEq(q.q); setEw(q.who); setEc(q.cat); }} tr={tr} />}
      <LinkChips links={q.links} />
      {q.note && <div className="text-xs text-slate-500" dir="auto">📝 {q.note}</div>}
      <Ticker q={q} he={lang === "he"} />
      {!pend && <div dir="ltr" className="text-left rounded-lg bg-white border p-3 text-[15px] whitespace-pre-wrap">{q.answer}<div className="text-xs text-slate-500 mt-1">— {q.by || "Silitex"}, {stamp(q.answered_at)}</div>{q.files.length > 0 && <div className="flex flex-wrap gap-2 mt-1">{q.files.map((f) => <a key={f.url} href={fileHref(f.url)} target="_blank" rel="noopener" className="text-sm underline text-brand-700">📎 {f.name}</a>)}</div>}</div>}
      {!pend && !closed && /€|\beur\b|\/\s?kg/i.test(q.answer) && <a href={"/pricelist?desk=" + encodeURIComponent(q.id) + (q.project ? "&ref=" + encodeURIComponent(q.project) : "")} className={btnGhost + " inline-block"}>💶 {tr("הוסף למחירון")}</a>}
      {pend && !open && !edit && <div className="flex flex-wrap items-center gap-2"><button type="button" className={btnGhost} onClick={() => setOpen(true)}>{tr("✉️ התשובה הגיעה במייל — להזין כאן")}</button><button type="button" className={btnGhost} onClick={() => setEdit(true)}>{tr("✏️ לערוך")}</button>{!sure ? <button type="button" className={btnGhost + " text-red-700"} onClick={() => setSure(true)}>{tr("🗑 להסיר — לא נחוץ")}</button> : <button type="button" className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-sm font-bold" disabled={busy} onClick={() => post({ action: "close", ids: [q.id] })}>{tr("לאשר הסרה?")}</button>}{err && <span className="text-sm text-red-700">⚠ {err}</span>}</div>}
      {closed && <div className="flex items-center gap-2"><button type="button" className={btnGhost} disabled={busy} onClick={() => post({ action: "reopen", ids: [q.id] })}>{tr("↩ להחזיר לרשימה")}</button>{err && <span className="text-sm text-red-700">⚠ {err}</span>}</div>}
      {pend && open && (
        <div className="space-y-2">
          <textarea className={inputCls} dir="ltr" rows={3} placeholder="Paste the answer as it was written" value={text} onChange={(e) => setText(e.target.value)} />
          <div className="flex flex-wrap items-center gap-2"><select className={inputCls + " !w-56"} value={by} onChange={(e) => setBy(e.target.value)} aria-label={tr("מי ענה")}><option>Federica (e-mail)</option><option>Eleonora (e-mail)</option><option>Silitex lab (e-mail)</option></select><button type="button" className={btnPrimary} disabled={busy || text.trim().length < 2} onClick={save}>{busy ? tr("שומר…") : tr("💾 שמור תשובה ותייק")}</button><button type="button" className={btnGhost} onClick={() => setOpen(false)}>{tr("ביטול")}</button>{err && <span className="text-sm text-red-700">⚠ {err}</span>}</div>
        </div>)}
    </div>
  );
}
function EditBox(p: { eq: string; setEq: (v: string) => void; ew: string; setEw: (v: string) => void; ec: string; setEc: (v: string) => void; busy: boolean; onSave: () => void; onCancel: () => void; tr: (s: string) => string }) {
  const cats = CATS.includes(p.ec) ? CATS : [p.ec, ...CATS];
  return (
    <div className="space-y-2 rounded-lg border bg-white p-2">
      <textarea className={inputCls} dir="ltr" rows={3} value={p.eq} onChange={(e) => p.setEq(e.target.value)} aria-label={p.tr("נוסח השאלה")} />
      <div className="flex flex-wrap items-center gap-2">
        <select className={inputCls + " !w-52"} value={p.ew} onChange={(e) => p.setEw(e.target.value)} aria-label={p.tr("למי")}>{FOR_WHO.map((w) => <option key={w}>{w}</option>)}</select>
        <select className={inputCls + " !w-60"} value={p.ec} onChange={(e) => p.setEc(e.target.value)} aria-label={p.tr("נושא")}>{cats.map((c) => <option key={c}>{c}</option>)}</select>
        <button type="button" className={btnPrimary} disabled={p.busy || p.eq.trim().length < 8} onClick={p.onSave}>{p.busy ? p.tr("שומר…") : p.tr("💾 לשמור שינוי")}</button>
        <button type="button" className={btnGhost} onClick={p.onCancel}>{p.tr("ביטול")}</button>
      </div>
    </div>
  );
}
