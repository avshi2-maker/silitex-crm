"use client";
// QCard.tsx (src/components/desk/QCard.tsx) · updated 25.12.2026 17:50 (Asia/Jerusalem) — v1.95.0 🤝 share with the colleague · updated 23.12.2026 12:00 (Asia/Jerusalem) — v1.94.0 📎 files that came with the question / follow-up · updated 15.12.2026 16:10 (Asia/Jerusalem) — v1.83.0 🔗 web addresses in a question / follow-up / answer are clickable links · updated 15.12.2026 07:10 (Asia/Jerusalem) — v1.75.0 🎤 answer by voice (VoiceAnswer): the text lands in the answer box, the recording is attached · updated 13.12.2026 12:10 (Asia/Jerusalem) — v1.64.0 🧵 a follow-up question shows the earlier questions and answers of the same thread above it · updated 11.12.2026 11:40 (Asia/Jerusalem) — v1.53.2 file links open through fileHref (PDF 401 fix) · updated 09.12.2026 06:30 (Asia/Jerusalem) — v1.51.1 question keeps its paragraphs · 09.12.2026 05:55 — v1.50.0 🔗 question links as buttons · updated 08.12.2026 10:20 (Asia/Jerusalem) — v1.37.0 items "For Federica / Eleonora / both": own items on top, the rest folded; morning mail split by person + articles · updated 08.12.2026 09:20 (Asia/Jerusalem) — v1.35.0 partner side in EN / IT / RU, never Hebrew · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 ONE question on Federica's desk: NEW (amber) or PENDING (grey) colour, date-stamp ticker, answer box, attach file, "ask a colleague" (e-mail to Eleonora), "we don't have this", visible Send button. Answered = green, can be corrected.
import { fileHref } from "@/lib/desk-types";
import ShareBox from "./ShareBox";
import LinkChips from "./LinkChips";
import FileChips from "./FileChips";
import LinkText from "./LinkText";
import { useRef, useState } from "react";
import Ticker from "./Ticker";
import { useLang } from "@/i18n";
import { uploadDeskFile } from "./upload";
import VoiceAnswer from "./VoiceAnswer";
import { isPending, soloOf, stamp, type DeskQ } from "@/lib/desk-types";
import type { FqFile } from "@/lib/fq-types";
const btn = "min-h-[44px] px-4 rounded-xl border border-ink-900 bg-white text-sm hover:bg-slate-50 disabled:opacity-40";
export default function QCard({ q, onChange, me = "" }: { q: DeskQ; onChange: (q: DeskQ) => void; me?: string }) {
  const { t: tr } = useLang();
  const [text, setText] = useState(""); const [files, setFiles] = useState<FqFile[]>([]); const [busy, setBusy] = useState(""); const [err, setErr] = useState(""); const [edit, setEdit] = useState(false);
  const pick = useRef<HTMLInputElement>(null); const open = isPending(q);
  const post = async (body: Record<string, unknown>, label: string) => {
    setBusy(label); setErr("");
    try { const r = await fetch("/api/desk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: q.id, ...body }) }); const j = await r.json(); if (!r.ok || !j.item) throw new Error(j.error || "not saved"); setText(""); setFiles([]); setEdit(false); onChange(j.item as DeskQ); }
    catch (e: unknown) { setErr(e instanceof Error ? e.message : "error"); } finally { setBusy(""); }
  };
  const share = async (on: boolean, note: string): Promise<string> => { try { const r = await fetch("/api/desk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: on ? "share" : "unshare", id: q.id, note }) }); const j = await r.json(); if (!r.ok || !j.item) return j.error || "not saved"; onChange(j.item as DeskQ); return ""; } catch { return "not saved"; } };
  const attach = async (list: FileList | null) => { if (!list?.length) return; setBusy("file"); setErr(""); try { const add: FqFile[] = []; for (const f of Array.from(list).slice(0, 4)) add.push(await uploadDeskFile(q.id, f)); setFiles((x) => [...x, ...add]); } catch (e: unknown) { setErr(e instanceof Error ? e.message : "upload failed"); } finally { setBusy(""); if (pick.current) pick.current.value = ""; } };
  const tone = !open ? "border-emerald-400 bg-emerald-50/40" : q.fresh ? "border-amber-500 bg-amber-50" : "border-slate-300 bg-white";
  return (
    <div className={"rounded-2xl border-2 p-4 space-y-3 " + tone}>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {!open ? <span className="px-2.5 py-1 rounded-full bg-emerald-700 text-white font-bold">{tr("ANSWERED")}</span> : q.fresh ? <span className="px-2.5 py-1 rounded-full bg-amber-500 text-ink-900 font-extrabold tracking-wide">{tr("NEW")}</span> : <span className="px-2.5 py-1 rounded-full bg-slate-200 text-slate-700 font-bold">{tr("PENDING")}</span>}
        {q.prio === "blocker" && open && <span className="px-2.5 py-1 rounded-full bg-red-100 text-red-800 font-bold">{tr("Urgent for a customer")}</span>}
        <span className="px-2.5 py-1 rounded-full border bg-white">{tr(q.cat)}</span>
        {q.who && <span className="px-2.5 py-1 rounded-full border bg-white font-semibold">{tr("For")} {q.who}</span>}
        {q.product && <span className="px-2.5 py-1 rounded-full border bg-white">{tr("Product")} · {q.product}</span>}
        {q.project && <span className="px-2.5 py-1 rounded-full border bg-white">{tr("Project")} · #{q.project}</span>}
        {q.fwd && open && <span className="px-2.5 py-1 rounded-full bg-sky-100 text-sky-900 font-bold">{tr("With")} {q.fwd.to} {tr("(e-mail)")}</span>}
      </div>
      <div className={"leading-snug whitespace-pre-line " + (q.follow ? "text-base font-semibold text-slate-700" : q.fresh && open ? "text-xl font-bold text-ink-900" : "text-lg font-semibold text-slate-800")}><LinkText text={q.q} /></div>
      <FileChips files={q.qfiles} />
      {q.thread.map((r, i) => (<div key={i} className="space-y-1">
        {i > 0 && <div className="text-sm font-semibold whitespace-pre-line text-slate-700">↪ <LinkText text={r.q} /></div>}
        <FileChips files={r.qfiles} />
        <div className="rounded-xl bg-white border p-2 text-sm whitespace-pre-wrap">{r.a}<div className="text-xs text-slate-500 mt-1">— {r.by}, {stamp(r.answered_at)}</div></div>
      </div>))}
      {q.follow && <div className="rounded-xl border-2 border-amber-400 bg-amber-50 p-3"><div className="text-xs font-bold text-amber-900">↪ {tr("Follow-up question")} · {stamp(q.follow.at)}</div><div className={"leading-snug whitespace-pre-line " + (open ? "text-xl font-bold text-ink-900" : "text-lg font-semibold text-slate-800")}><LinkText text={q.follow.q} /></div><FileChips files={q.follow.files} /></div>}
      <LinkChips links={q.links} />
      <Ticker q={q} />
      <ShareBox solo={soloOf(q.who)} me={me} share={q.share} onSend={share} />
      {!open && !edit && (
        <div className="space-y-2">
          <div className="rounded-xl bg-white border p-3 text-[15px] whitespace-pre-wrap"><LinkText text={q.answer} /><div className="text-xs text-slate-500 mt-1">— {q.by || "Silitex"}, {stamp(q.answered_at)}{q.kb && " · " + tr("saved to the knowledge base")}</div></div>
          {q.files.length > 0 && <div className="flex flex-wrap gap-2">{q.files.map((f) => <a key={f.url} href={fileHref(f.url)} target="_blank" rel="noopener" className="text-sm underline text-brand-700">📎 {f.name}</a>)}</div>}
          <button type="button" className="text-sm underline text-slate-600" onClick={() => { setText(q.answer); setEdit(true); }}>{tr("Correct this answer")}</button>
        </div>)}
      {(open || edit) && (
        <div className="space-y-2">
          {open && <VoiceAnswer qid={q.id} disabled={!!busy} onDone={(t, f) => { setText((x) => (x.trim() ? x.trim() + "\n\n" : "") + t); setFiles((x) => [...x, f]); }} />}
          <label className="block text-sm font-semibold">{tr("Your answer")}<textarea className="mt-1 w-full border rounded-xl p-3 text-base font-normal bg-white focus:outline-none focus:ring-2 focus:ring-brand-500" rows={3} placeholder={tr("Type here, in English or Italian. A short answer is fine.")} value={text} onChange={(e) => setText(e.target.value)} /></label>
          {files.length > 0 && <div className="flex flex-wrap gap-2 text-sm">{files.map((f) => <span key={f.url} className="px-2 py-1 rounded-lg bg-white border">📎 {f.name}</span>)}</div>}
          <input ref={pick} type="file" multiple className="hidden" onChange={(e) => attach(e.target.files)} />
          <div className="flex flex-wrap gap-2 items-center">
            <button type="button" className={btn} disabled={!!busy} onClick={() => pick.current?.click()}>{busy === "file" ? tr("Uploading…") : tr("📎 Attach a file (TDS, SDS, price list)")}</button>
            {open && <button type="button" className={btn} disabled={!!busy} onClick={() => post({ action: "forward" }, "fwd")}>{busy === "fwd" ? tr("Sending…") : tr("✉️ Ask Eleonora by e-mail")}</button>}
            {open && <button type="button" className={btn} disabled={!!busy} onClick={() => post({ action: "answer", none: true, answer: text, files }, "none")}>{tr("We don't have this")}</button>}
            {edit && <button type="button" className={btn} onClick={() => setEdit(false)}>{tr("Cancel")}</button>}
            <button type="button" className="ms-auto min-h-[44px] px-6 rounded-xl bg-brand-500 text-white font-bold hover:bg-brand-600 disabled:opacity-40" disabled={!!busy || (!text.trim() && !files.length)} onClick={() => post({ action: "answer", answer: text, files }, "send")}>{busy === "send" ? tr("Sending…") : tr("Send answer")}</button>
          </div>
          {err && <div className="text-sm text-red-700">⚠ {err}</div>}
        </div>)}
    </div>
  );
}
