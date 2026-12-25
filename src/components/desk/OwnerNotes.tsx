"use client";
// OwnerNotes.tsx (src/components/desk/OwnerNotes.tsx) · updated 25.12.2026 17:50 (Asia/Jerusalem) — v1.95.0 🤝 badge on a shared note · updated 09.12.2026 15:50 (Asia/Jerusalem) — v1.52.1 reply box also in 'make it a Desk question' mode (pre-filled, editable) · ✓ Done (no reply) for test / old notes · created 09.12.2026 15:45 (Asia/Jerusalem) — v1.52.0 💬 Avshi's side of /mydesk: notes from Federica / Eleonora (💬 Ask Sapirim / "Your question to Avshi") with a reply box — the reply shows on her Desk and a short mail goes to the shared Silitex mailbox. "📬 Make it a Desk question" turns a request into a Desk question she can answer (project #SPR-… picked up from the text). Open notes on top, answered folded.
import { useEffect, useState } from "react";
import { useLang } from "@/i18n";
import { inputCls, btnGhost, btnPrimary } from "@/components/ui";
import { stamp, type DeskQ } from "@/lib/desk-types";
type Note = { shared?: { by: string; to: string; at: string; note?: string } | null; id: number; at: string; partner: string; page: string; topic: string | null; message: string; reply: string | null; replied_at: string | null };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const DEF = "Sorry, it was only in the call summary. I have now added it to your Desk as a question, so you can answer it there and attach the TDS. Thank you!";
export default function OwnerNotes({ onQuestion }: { onQuestion: (q: DeskQ) => void }) {
  const { t: tr } = useLang();
  const [notes, setNotes] = useState<Note[] | null>(null); const [old, setOld] = useState(false);
  useEffect(() => { fetch("/api/desk/notes", { cache: "no-store" }).then((r) => r.json()).then((j) => setNotes(j.notes || [])).catch(() => setNotes([])); }, []);
  if (!notes || !notes.length) return null;
  const open = notes.filter((n) => !n.replied_at); const done = notes.filter((n) => n.replied_at);
  const put = (n: Note) => setNotes((x) => (x || []).map((y) => (y.id === n.id ? n : y)));
  return (
    <div className="rounded-2xl border-2 border-sky-400 bg-sky-50/50 p-3 space-y-3">
      <h2 className="text-lg font-bold">💬 {tr("הודעות מפדריקה / אלאונורה")} <span className="text-sm font-normal text-slate-600">· {open.length} {tr("ממתינות לתשובה שלך")}</span></h2>
      {open.map((n) => <NoteCard key={n.id} n={n} onDone={put} onQuestion={onQuestion} />)}
      {!open.length && <div className="text-sm text-slate-600">{tr("אין הודעות שממתינות לך ✓")}</div>}
      {done.length > 0 && <button type="button" className="text-sm underline text-slate-600" onClick={() => setOld(!old)}>{old ? tr("להסתיר") : tr("הודעות שנענו (") + done.length + ")"}</button>}
      {old && done.map((n) => <NoteCard key={n.id} n={n} onDone={put} onQuestion={onQuestion} />)}
    </div>
  );
}
function NoteCard({ n, onDone, onQuestion }: { n: Note; onDone: (n: Note) => void; onQuestion: (q: DeskQ) => void }) {
  const { t: tr } = useLang();
  const proj = ((n.topic || "") + " " + n.message).match(/SPR-\d{3,}/i)?.[0]?.toUpperCase() || "";
  const [text, setText] = useState(""); const [mode, setMode] = useState<"" | "q">(""); const [q, setQ] = useState(n.message.replace(/^(good morning|hello|hi)[,!.\s]*/i, "").replace(/I am sorry I cannot find\s*/i, "").replace(/^[•\s]+/, "").trim());
  const [busy, setBusy] = useState(false); const [msg, setMsg] = useState("");
  const done = async () => { setBusy(true); try { const r = await fetch("/api/partner/feedback", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: n.id, replied: true }) }); if (!r.ok) throw new Error(); onDone({ ...n, replied_at: new Date().toISOString() }); } catch { setMsg("⚠ " + tr("לא נשמר")); } finally { setBusy(false); } };
  const post = async (body: Record<string, unknown>) => { setBusy(true); setMsg(""); try { const r = await fetch("/api/desk/notes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: n.id, ...body }) }); const j = await r.json(); if (!r.ok) throw new Error(j.error || tr("לא נשמר")); if (j.item) onQuestion(j.item as DeskQ); if (j.note) onDone(j.note as Note); setMsg(j.mailed ? tr("✓ נשלח — מופיע בדסק שלה + מייל לתיבה המשותפת") : tr("✓ נשמר — מופיע בדסק שלה")); setText(""); setMode(""); } catch (e: unknown) { setMsg("⚠ " + (e instanceof Error ? e.message : tr("שגיאה"))); } finally { setBusy(false); } };
  return (
    <div className={"rounded-xl border-2 p-3 space-y-2 bg-white " + (n.replied_at ? "border-slate-200" : "border-sky-300")}>
      <div className="flex flex-wrap items-center gap-2 text-xs"><span className="px-2 py-0.5 rounded-full bg-sky-700 text-white font-bold">{cap(n.partner)}</span><span className="text-slate-500" dir="ltr">{stamp(n.at)} · {n.page}{n.topic ? " · " + n.topic.trim() : ""}</span>{n.shared && <span className="px-2 py-0.5 rounded-full bg-violet-100 text-violet-900 font-bold" title={n.shared.note || undefined}>🤝 {tr("שותפה עם")} <span dir="ltr">{n.shared.to} · {stamp(n.shared.at)}</span></span>}</div>
      <div dir="ltr" className="text-left whitespace-pre-line font-semibold">{n.message.replace(/\n{3,}/g, "\n\n")}</div>
      {n.reply && <div dir="ltr" className="text-left rounded-lg bg-emerald-50 border border-emerald-200 p-2 text-sm whitespace-pre-line">↩ {n.reply}<div className="text-xs text-slate-500">— Avshi, {stamp(n.replied_at)}</div></div>}
      {!n.replied_at && mode === "" && (<>
        <textarea className={inputCls} dir="ltr" rows={2} placeholder={tr("התשובה שלך (באנגלית) — תופיע בדסק שלה")} value={text} onChange={(e) => setText(e.target.value)} />
        <div className="flex flex-wrap items-center gap-2"><button type="button" className={btnPrimary} disabled={busy || text.trim().length < 2} onClick={() => post({ action: "reply", text })}>{busy ? tr("שולח…") : tr("↩ לשלוח תשובה")}</button><button type="button" className={btnGhost} onClick={() => { setMode("q"); if (!text.trim()) setText(DEF); }}>📬 {tr("להפוך לשאלה בדסק")}</button><button type="button" className={btnGhost + " text-slate-600"} disabled={busy} onClick={done}>✓ {tr("סגור בלי תשובה")}</button>{msg && <span className="text-sm">{msg}</span>}</div>
      </>)}
      {!n.replied_at && mode === "q" && (
        <div className="space-y-2 rounded-lg border bg-slate-50 p-2">
          <div className="text-xs text-slate-600">{tr("השאלה שתופיע בדסק שלה (אפשר לתקן)")}{proj && " · #" + proj}</div>
          <textarea className={inputCls} dir="ltr" rows={2} value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="text-xs text-slate-600">{tr("התשובה שלך אליה (אפשר לתקן)")}</div>
          <textarea className={inputCls} dir="ltr" rows={2} value={text} onChange={(e) => setText(e.target.value)} />
          <div className="flex flex-wrap items-center gap-2"><button type="button" className={btnPrimary} disabled={busy || q.trim().length < 8} onClick={() => post({ action: "toq", q, who: cap(n.partner), project: proj, reply: text })}>{busy ? tr("שולח…") : tr("📬 להוסיף לדסק שלה + לענות")}</button><button type="button" className={btnGhost} onClick={() => setMode("")}>{tr("ביטול")}</button>{msg && <span className="text-sm">{msg}</span>}</div>
        </div>)}
      {n.replied_at && msg && <div className="text-sm">{msg}</div>}
    </div>
  );
}
