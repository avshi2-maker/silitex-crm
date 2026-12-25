"use client";
// OwnerQ.tsx (src/components/desk/OwnerQ.tsx) · updated 25.12.2026 17:50 (Asia/Jerusalem) — v1.95.0 🤝 badge: shared between Federica and Eleonora · updated 23.12.2026 12:00 (Asia/Jerusalem) — v1.94.0 📎 files on the question, on every follow-up, and in the reply form · updated 15.12.2026 16:10 (Asia/Jerusalem) — v1.83.0 🔗 web addresses are clickable links · updated 15.12.2026 07:30 (Asia/Jerusalem) — v1.77.0 🎯 the reply / follow-up form chooses who gets it: Federica, Eleonora or both · updated 15.12.2026 07:10 (Asia/Jerusalem) — v1.75.0 ✨ reply with AI: one Hebrew line → an English reply in the same thread (token meter + export bar); the button is now 'reply / follow-up' · updated 13.12.2026 12:10 (Asia/Jerusalem) — v1.64.0 🧵 the whole thread on one card (earlier rounds + the waiting follow-up) · ↪ follow-up question in the same thread · ✅ close the issue (time stamp) · 🔁 send again · 👁 read stamp · closed issue shows its stamp + reopen · updated 12.12.2026 07:40 (Asia/Jerusalem) — v1.59.0 💶 "Add to price list" on an answer that holds a price → price list quote reader pre-filled (with the #SPR) · updated 11.12.2026 11:40 (Asia/Jerusalem) — v1.53.2 file links open through fileHref (PDF 401 fix) · updated 09.12.2026 06:30 (Asia/Jerusalem) — v1.51.1 question keeps its paragraphs · 09.12.2026 05:55 — v1.50.0 🔗 links shown · 09.12.2026 05:40 — v1.49.0 waiting question: ☐ tick box (bulk remove on the page) · ✏️ edit text / for whom / topic · 🗑 remove (two clicks; kept and restorable) · removed card shows ↩ restore · 06.12.2026 19:20 — v1.32.2 all texts through tr() (English when the CRM is in English) · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 one question on Avshi's side: NEW (amber) / pending (grey) / answered (green), date-stamp ticker, the answer + files + "saved to the knowledge base"; an answer that arrived by e-mail (e.g. from Eleonora) can be typed in here and is filed the same way.
import { fileHref } from "@/lib/desk-types";
import LinkText from "./LinkText";
import { useLang } from "@/i18n";
import { useState } from "react";
import Ticker from "./Ticker";
import LinkChips from "./LinkChips";
import FileChips from "./FileChips";
import FileEditor from "./FileEditor";
import type { FqFile } from "@/lib/fq-types";
import { isPending, stamp, type DeskQ } from "@/lib/desk-types";
import { inputCls, btnGhost, btnPrimary } from "@/components/ui";
import { CATS } from "@/lib/fq-types";
import { FOR_WHO, whoOf } from "@/lib/desk-types";
import TokenMeter from "@/components/TokenMeter";
import ExportBar from "@/components/ExportBar";
import type { Usage } from "@/lib/types";
export default function OwnerQ({ q, onChange, picked, onPick }: { q: DeskQ; onChange: (q: DeskQ) => void; picked?: boolean; onPick?: (on: boolean) => void }) {
  const { t: tr, lang } = useLang(); void lang;
  const [open, setOpen] = useState(false); const [text, setText] = useState(""); const [by, setBy] = useState("Federica (e-mail)"); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const pend = isPending(q); const closed = q.status === "closed"; const finished = closed && !!q.closed_at;
  const [fu, setFu] = useState(false); const [fq, setFq] = useState(""); const [fh, setFh] = useState(""); const [note, setNote] = useState(""); const [ff, setFf] = useState<FqFile[]>([]); const [upl, setUpl] = useState(false);
  const seen = Object.entries(q.seen || {});
  const [usage, setUsage] = useState<Usage | null>(null); const [drafting, setDrafting] = useState(false);
  const draft = async () => { setDrafting(true); setErr(""); try { const r = await fetch("/api/desk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "draft", id: q.id, he: fh }) }); const j = await r.json(); if (!r.ok || !j.text) throw new Error(j.error || tr("שגיאה")); setFq(String(j.text)); setUsage((j.usage as Usage) || null); } catch (e: unknown) { setErr(e instanceof Error ? e.message : tr("שגיאה")); } finally { setDrafting(false); } };
  const [to, setTo] = useState<string>(whoOf(q.who));
  const sendFollow = async () => { if (await post({ action: "followup", id: q.id, q: fq, he: fh, who: to, files: ff })) { setFu(false); setFf([]); setFq(""); setFh(""); } };
  const resend = async () => { setNote(""); if (await post({ action: "resend", id: q.id })) setNote("✓ " + tr("נשלחה שוב")); };
  const [edit, setEdit] = useState(false); const [eq, setEq] = useState(q.follow?.q || q.q); const [ew, setEw] = useState(q.who); const [ec, setEc] = useState(q.cat); const [sure, setSure] = useState(false);
  const post = async (body: Record<string, unknown>) => { setBusy(true); setErr(""); try { const r = await fetch("/api/desk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const j = await r.json(); if (!r.ok) throw new Error(j.error || tr("לא נשמר")); const it = (j.item || (j.items || [])[0]) as DeskQ | undefined; if (it) onChange(it); return true; } catch (e: unknown) { setErr(e instanceof Error ? e.message : tr("שגיאה")); return false; } finally { setBusy(false); setSure(false); } };
  const saveEdit = async () => { if (await post({ action: "edit", id: q.id, q: eq, who: ew, cat: ec })) setEdit(false); };
  const save = async () => { setBusy(true); setErr(""); try { const r = await fetch("/api/desk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "answer", id: q.id, answer: text, by }) }); const j = await r.json(); if (!r.ok || !j.item) throw new Error(j.error || tr("לא נשמר")); setOpen(false); setText(""); onChange(j.item as DeskQ); } catch (e: unknown) { setErr(e instanceof Error ? e.message : tr("שגיאה")); } finally { setBusy(false); } };
  const tone = finished ? "border-slate-300 bg-slate-50" : closed ? "border-slate-200 bg-slate-50 opacity-70" : !pend ? "border-emerald-400 bg-emerald-50/40" : q.fresh ? "border-amber-500 bg-amber-50" : "border-slate-300 bg-white";
  return (
    <div className={"rounded-xl border-2 p-3 space-y-2 " + tone}>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {pend && onPick && <input type="checkbox" className="w-5 h-5 accent-red-600" checked={!!picked} onChange={(e) => onPick(e.target.checked)} aria-label={tr("לבחור להסרה")} />}
        {finished ? <span className="px-2 py-0.5 rounded-full bg-slate-700 text-white font-bold">✅ {tr("סגורה")} <span dir="ltr">{stamp(q.closed_at)}</span></span> : closed ? <span className="px-2 py-0.5 rounded-full bg-slate-400 text-white font-bold">{tr("הוסרה")}</span> : !pend ? <span className="px-2 py-0.5 rounded-full bg-emerald-700 text-white font-bold">{tr("נענתה")}</span> : q.fresh ? <span className="px-2 py-0.5 rounded-full bg-amber-500 text-ink-900 font-extrabold">{tr("חדשה")}</span> : <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 font-bold">{tr("ממתינה (ישנה)")}</span>}
        {q.prio === "blocker" && pend && <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-800 font-bold">{tr("🔴 חוסם")}</span>}
        <span className="px-2 py-0.5 rounded-full border bg-white" dir="ltr">{q.cat} · {q.who}</span>
        {q.product && <span className="px-2 py-0.5 rounded-full border bg-white" dir="ltr">{q.product}</span>}
        {q.project && <span className="px-2 py-0.5 rounded-full border bg-white" dir="ltr">#{q.project}</span>}
        {q.fwd && pend && <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-900 font-bold">{tr("הועברה ל-")}{q.fwd.to} {tr("במייל")}</span>}
        {q.share && <span className="px-2 py-0.5 rounded-full bg-violet-100 text-violet-900 font-bold" title={q.share.note || undefined}>🤝 {tr("שותפה עם")} <span dir="ltr">{q.share.to} · {stamp(q.share.at)}</span></span>}
        {q.kb && <span className="px-2 py-0.5 rounded-full bg-ink-900 text-amber-300 font-bold">{tr("נשמרה במאגר")}</span>}
        {q.thread.length > 0 && <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-900 font-bold">🧵 {tr("שרשור")} · <span dir="ltr">{q.thread.length + 1}</span></span>}
        {pend && (seen.length ? seen.map(([who, at]) => <span key={who} className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-900 font-bold">👁 {tr("נקראה")} · <span dir="ltr">{who.charAt(0).toUpperCase() + who.slice(1)} {stamp(at)}</span></span>) : <span className="px-2 py-0.5 rounded-full border bg-white text-slate-600">{tr("טרם נקראה")}</span>)}
      </div>
      {q.he && <div className="font-bold">{q.he}</div>}
      {(!edit || !!q.follow) && <div dir="ltr" className={"text-left whitespace-pre-line " + (q.he ? "text-sm text-slate-600" : "font-semibold")}><LinkText text={q.q} /></div>}
      <FileChips files={q.qfiles} />
      {q.thread.map((r, i) => (<div key={i} className="space-y-1">
        {i > 0 && <div dir="ltr" className="text-left text-sm font-semibold whitespace-pre-line">↪ {r.q}{r.he ? <span className="block font-normal text-slate-500" dir="rtl">{r.he}</span> : null}</div>}
        <FileChips files={r.qfiles} />
        <div dir="ltr" className="text-left rounded-lg bg-white border p-2 text-sm whitespace-pre-wrap">{r.a}<div className="text-xs text-slate-500 mt-1">— {r.by}, {stamp(r.answered_at)}</div></div>
      </div>))}
      {q.follow && !edit && <div className="rounded-lg border-2 border-indigo-300 bg-indigo-50 p-2"><div className="text-xs font-bold text-indigo-900">↪ {tr("שאלת המשך")} · <span dir="ltr">{stamp(q.follow.at)}</span></div>{q.follow.he && <div className="font-bold">{q.follow.he}</div>}<div dir="ltr" className="text-left whitespace-pre-line font-semibold"><LinkText text={q.follow.q} /></div><FileChips files={q.follow.files} /></div>}
      {edit && <EditBox eq={eq} setEq={setEq} ew={ew} setEw={setEw} ec={ec} setEc={setEc} busy={busy} onSave={saveEdit} onCancel={() => { setEdit(false); setEq(q.follow?.q || q.q); setEw(q.who); setEc(q.cat); }} tr={tr} />}
      <LinkChips links={q.links} />
      {q.note && <div className="text-xs text-slate-500" dir="auto">📝 {q.note}</div>}
      {q.share?.note && <div dir="ltr" className="text-left text-xs text-violet-900">🤝 {q.share.by} → {q.share.to}: “{q.share.note}”</div>}
      <Ticker q={q} he={lang === "he"} />
      {!pend && !!q.answer && <div dir="ltr" className="text-left rounded-lg bg-white border p-3 text-[15px] whitespace-pre-wrap"><LinkText text={q.answer} /><div className="text-xs text-slate-500 mt-1">— {q.by || "Silitex"}, {stamp(q.answered_at)}</div>{q.files.length > 0 && <div className="flex flex-wrap gap-2 mt-1">{q.files.map((f) => <a key={f.url} href={fileHref(f.url)} target="_blank" rel="noopener" className="text-sm underline text-brand-700">📎 {f.name}</a>)}</div>}</div>}
      {!pend && !closed && /€|\beur\b|\/\s?kg/i.test(q.answer) && <a href={"/pricelist?desk=" + encodeURIComponent(q.id) + (q.project ? "&ref=" + encodeURIComponent(q.project) : "")} className={btnGhost + " inline-block"}>💶 {tr("הוסף למחירון")}</a>}
      {q.status === "answered" && !fu && <div className="flex flex-wrap items-center gap-2"><button type="button" className={btnGhost} disabled={busy} onClick={() => setFu(true)}>↪ {tr("תשובה / שאלת המשך באותו שרשור")}</button><button type="button" className={btnGhost} disabled={busy} onClick={() => post({ action: "done", id: q.id })}>✅ {tr("התשובה סוגרת את הנושא")}</button>{err && <span className="text-sm text-red-700">⚠ {err}</span>}</div>}
      {q.status === "answered" && fu && <div className="space-y-2 rounded-lg border bg-white p-2">
        <div className="flex flex-wrap items-center gap-2"><input className={inputCls + " flex-1 min-w-[14rem]"} dir="auto" placeholder={tr("מה לענות? שורה אחת בעברית — ה-AI ינסח באנגלית (השורה עצמה לא נשלחת)")} value={fh} onChange={(e) => setFh(e.target.value)} aria-label={tr("מה לענות? שורה אחת בעברית — ה-AI ינסח באנגלית (השורה עצמה לא נשלחת)")} /><button type="button" className={btnGhost} disabled={drafting || busy || fh.trim().length < 3} onClick={draft}>{drafting ? tr("מנסח…") : "✨ " + tr("נסח תשובה באנגלית")}</button></div>
        <textarea className={inputCls} dir="ltr" rows={fq.length > 200 ? 7 : 3} placeholder="Your reply / follow-up question, in English (Federica / Eleonora read it as written)" value={fq} onChange={(e) => setFq(e.target.value)} aria-label={tr("שאלת המשך באנגלית")} />
        <FileEditor id={q.id} files={ff} setFiles={setFf} onBusy={setUpl} />
        {usage && <TokenMeter usage={usage} sessionTokens={usage.input_tokens + usage.output_tokens} sessionCost={usage.cost_usd} busy={drafting} />}
        {usage && fq.trim() && <ExportBar title={"Reply to Silitex"} text={fq} filename={"reply_to_silitex_" + q.id + ".txt"} />}
        <div className="flex flex-wrap items-center gap-2"><label className="flex items-center gap-2 text-sm font-semibold">{tr("לשלוח אל")}<select className={inputCls + " !w-56"} value={to} onChange={(e) => setTo(e.target.value)}>{FOR_WHO.map((w) => <option key={w} value={w}>{w === FOR_WHO[2] ? tr("שתיהן") + " — Federica + Eleonora" : w}</option>)}</select></label><button type="button" className={btnPrimary} disabled={busy || upl || fq.trim().length < 8} onClick={sendFollow}>{busy ? tr("שולח…") : "↪ " + tr("שלח ל-Silitex")}</button><button type="button" className={btnGhost} onClick={() => setFu(false)}>{tr("ביטול")}</button>{err && <span className="text-sm text-red-700">⚠ {err}</span>}</div>
      </div>}
      {pend && !open && !edit && <div className="flex flex-wrap items-center gap-2"><button type="button" className={btnGhost} onClick={() => setOpen(true)}>{tr("✉️ התשובה הגיעה במייל — להזין כאן")}</button><button type="button" className={btnGhost} onClick={() => setEdit(true)}>{tr("✏️ לערוך")}</button><button type="button" className={btnGhost} disabled={busy} onClick={resend}>🔁 {tr("שלח שוב")}</button>{note && <span className="text-sm text-emerald-700">{note}</span>}{!sure ? <button type="button" className={btnGhost + " text-red-700"} onClick={() => setSure(true)}>{tr("🗑 להסיר — לא נחוץ")}</button> : <button type="button" className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-sm font-bold" disabled={busy} onClick={() => post({ action: "close", ids: [q.id] })}>{tr("לאשר הסרה?")}</button>}{err && <span className="text-sm text-red-700">⚠ {err}</span>}</div>}
      {closed && <div className="flex items-center gap-2"><button type="button" className={btnGhost} disabled={busy} onClick={() => post({ action: "reopen", ids: [q.id] })}>{finished ? "↩ " + tr("לפתוח מחדש") : tr("↩ להחזיר לרשימה")}</button>{err && <span className="text-sm text-red-700">⚠ {err}</span>}</div>}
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
