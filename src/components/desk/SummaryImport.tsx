"use client";
// SummaryImport.tsx (src/components/desk/SummaryImport.tsx) · created 09.12.2026 16:05 (Asia/Jerusalem) — v1.53.0 📋 CALL SUMMARY → DESK QUESTIONS: paste a Teams / call summary e-mail; every bullet or numbered line becomes a row (requests to Silitex pre-ticked: please / send / confirm / price / TDS / sample / "?"), editable, for whom (Eleonora named → Eleonora), #SPR-… picked up; lines already waiting on the Desk are skipped. "Add N to the Desk" creates them — nothing lives only in an e-mail again. No AI, no cost.
import { useState } from "react";
import { useLang } from "@/i18n";
import { inputCls, btnGhost, btnPrimary } from "@/components/ui";
import { FOR_WHO, type DeskQ } from "@/lib/desk-types";
type Row = { on: boolean; q: string; who: string; project: string; dup: boolean };
const ASK = /\b(please|send|confirm|provide|share|check|price|quote|offer|tds|sds|msds|coa|sample|could you|can you|let us know|status)\b|\?/i;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
function parse(text: string, waiting: DeskQ[]): Row[] {
  const have = new Set(waiting.map((q) => norm(q.q)));
  return text.split(/\r?\n/).map((l) => l.trim()).filter((l) => /^([•\-*–·▪●]|\d{1,2}[.)])\s+/.test(l)).map((l) => l.replace(/^([•\-*–·▪●]|\d{1,2}[.)])\s+/, "").trim()).filter((l) => l.length >= 15).map((q) => {
    const low = q.toLowerCase(); const e = low.includes("eleonora"); const f = low.includes("federica");
    const dup = have.has(norm(q)) || [...have].some((h) => h.length > 20 && (h.includes(norm(q)) || norm(q).includes(h)));
    return { on: ASK.test(q) && !dup, q, who: e && f ? FOR_WHO[2] : e ? FOR_WHO[1] : FOR_WHO[0], project: (q.match(/SPR-\d{3,}/i)?.[0] || "").toUpperCase(), dup };
  });
}
export default function SummaryImport({ waiting, onCreated }: { waiting: DeskQ[]; onCreated: (q: DeskQ) => void }) {
  const { t: tr } = useLang();
  const [open, setOpen] = useState(false); const [text, setText] = useState(""); const [rows, setRows] = useState<Row[] | null>(null); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState("");
  const set = (i: number, p: Partial<Row>) => setRows((r) => (r || []).map((x, j) => (j === i ? { ...x, ...p } : x)));
  const picked = (rows || []).filter((r) => r.on && r.q.trim().length >= 8);
  const add = async () => {
    setBusy(true); setMsg(""); let n = 0;
    for (const r of picked) { try { const res = await fetch("/api/desk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "create", q: r.q.trim(), project: r.project, who: r.who, cat: /tds|sds|coa|sample|grade|cst|fluid|product/i.test(r.q) ? "Products & grades" : /price|quote|offer|order/i.test(r.q) ? "Commercial & prices" : "Products & grades" }) }); const j = await res.json(); if (res.ok && j.item) { onCreated(j.item as DeskQ); n++; } } catch {} }
    setBusy(false); setMsg(n === picked.length ? "✓ " + n + " " + tr("נוספו לדסק") : "⚠ " + n + "/" + picked.length + " " + tr("נוספו — נסו שוב את השאר")); if (n === picked.length) { setRows(null); setText(""); }
  };
  if (!open) return <button type="button" className={btnGhost + " !py-2"} onClick={() => setOpen(true)}>📋 {tr("סיכום שיחה → שאלות בדסק")}</button>;
  return (
    <div className="rounded-2xl border-2 border-violet-300 bg-violet-50/50 p-3 space-y-2">
      <div className="flex items-center gap-2"><h3 className="font-bold flex-1">📋 {tr("סיכום שיחה → שאלות בדסק")}</h3><button type="button" className={btnGhost} onClick={() => { setOpen(false); setRows(null); }}>{tr("סגור")}</button></div>
      <div className="text-sm text-slate-600">{tr("הדביקו את מייל הסיכום (Teams / שיחה). כל שורת תבליט או מספור הופכת לשורה; בקשות ל-Silitex מסומנות מראש. שורות שכבר ממתינות בדסק מדולגות.")}</div>
      {!rows && <><textarea className={inputCls} dir="ltr" rows={6} value={text} onChange={(e) => setText(e.target.value)} placeholder="• #SPR-0003 Ari Levi — please send the price for fluid 20 cSt in 25 kg canisters, with the TDS." />
        <button type="button" className={btnPrimary} disabled={text.trim().length < 15} onClick={() => setRows(parse(text, waiting))}>{tr("🔍 לפרק לשורות")}</button></>}
      {rows && !rows.length && <div className="text-sm text-amber-800">{tr("לא נמצאו שורות תבליט או מספור בטקסט.")} <button type="button" className="underline" onClick={() => setRows(null)}>{tr("חזרה")}</button></div>}
      {rows && rows.length > 0 && (<>
        {rows.map((r, i) => (
          <div key={i} className={"flex flex-wrap items-start gap-2 rounded-lg border bg-white p-2 " + (r.on ? "" : "opacity-60")}>
            <input type="checkbox" className="w-5 h-5 mt-2 accent-violet-700" checked={r.on} onChange={(e) => set(i, { on: e.target.checked })} aria-label={tr("להוסיף לדסק")} />
            <textarea className={inputCls + " flex-[1_1_420px]"} dir="ltr" rows={2} value={r.q} onChange={(e) => set(i, { q: e.target.value })} />
            <select className={inputCls + " !w-48"} value={r.who} onChange={(e) => set(i, { who: e.target.value })} aria-label={tr("למי")}>{FOR_WHO.map((w) => <option key={w}>{w}</option>)}</select>
            <div className="text-xs text-slate-500 w-full ps-7">{r.project && "#" + r.project + " · "}{r.dup ? tr("כבר ממתינה בדסק") : ""}</div>
          </div>))}
        <div className="flex flex-wrap items-center gap-2"><button type="button" className={btnPrimary} disabled={busy || !picked.length} onClick={add}>{busy ? tr("שולח…") : "📬 " + tr("להוסיף") + " " + picked.length + " " + tr("לדסק")}</button><button type="button" className={btnGhost} onClick={() => setRows(null)}>{tr("חזרה לטקסט")}</button>{msg && <span className="text-sm">{msg}</span>}</div>
      </>)}
      {!rows && msg && <div className="text-sm">{msg}</div>}
    </div>
  );
}
