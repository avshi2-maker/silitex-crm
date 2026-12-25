"use client";
// ShareBox.tsx (src/components/desk/ShareBox.tsx) · created 25.12.2026 17:50 (Asia/Jerusalem) — v1.95.0 🤝 an item Avshi sent to only one of them (question, article, note): Federica / Eleonora passes it on to her colleague with an optional short message, sees that it is shared, or takes it back. The colleague sees who shared it. Partner side never Hebrew.
import { useState } from "react";
import { useLang } from "@/i18n";
import { colleagueOf, stamp } from "@/lib/desk-types";
import type { DeskShare } from "@/lib/fq-types";
const btn = "min-h-[44px] px-4 rounded-xl border border-ink-900 bg-white text-sm hover:bg-slate-50 disabled:opacity-40";
/** solo = the one person it was sent to · me = who is signed in ("" = Avshi's preview: the button is shown, switched off) */
export default function ShareBox({ solo, me, share, onSend }: { solo: string; me: string; share?: DeskShare | null; onSend: (on: boolean, note: string) => Promise<string> }) {
  const { t: tr } = useLang();
  const [open, setOpen] = useState(false); const [note, setNote] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  if (!solo) return null;
  const other = colleagueOf(solo); const mine = me.toLowerCase() === solo.toLowerCase();
  const go = async (on: boolean) => { setBusy(true); setErr(""); const e = await onSend(on, on ? note.trim() : ""); setBusy(false); if (e) setErr(e); else { setOpen(false); setNote(""); } };
  if (share) return (
    <div className="rounded-xl border-2 border-violet-300 bg-violet-50 px-3 py-2 text-sm text-violet-950">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1"><b>🤝 {me.toLowerCase() === share.to.toLowerCase() ? share.by + " " + tr("shared this with you") : tr("Shared with") + " " + share.to}</b><span className="text-xs text-violet-800">{stamp(share.at)}</span>
        {mine && <button type="button" className="min-h-[36px] underline text-violet-900 disabled:opacity-40" disabled={busy} onClick={() => go(false)}>{busy ? tr("Saving…") : tr("Stop sharing")}</button>}</div>
      {share.note && <div className="whitespace-pre-line">“{share.note}”</div>}
      {err && <div className="text-red-700">⚠ {tr(err)}</div>}
    </div>);
  if (me && !mine) return null;
  if (!open) return <button type="button" className={btn + " border-violet-700 text-violet-900 font-semibold"} disabled={!me} title={me ? undefined : tr("Switched off in the preview")} onClick={() => setOpen(true)}>🤝 {tr("Share with")} {other}</button>;
  return (
    <div className="rounded-xl border-2 border-violet-300 bg-violet-50 p-3 space-y-2">
      <label className="block text-sm font-semibold text-violet-950">{tr("Short message for")} {other} <span className="font-normal">({tr("optional; Avshi sees it too")})</span><textarea className="mt-1 w-full border rounded-xl p-3 text-base font-normal bg-white" rows={2} maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} /></label>
      <div className="flex flex-wrap items-center gap-2"><button type="button" className="min-h-[44px] px-5 rounded-xl bg-violet-800 text-white text-sm font-bold disabled:opacity-40" disabled={busy} onClick={() => go(true)}>{busy ? tr("Saving…") : "🤝 " + tr("Share with") + " " + other}</button><button type="button" className={btn} disabled={busy} onClick={() => setOpen(false)}>{tr("Cancel")}</button></div>
      {err && <div className="text-sm text-red-700">⚠ {tr(err)}</div>}
    </div>);
}
