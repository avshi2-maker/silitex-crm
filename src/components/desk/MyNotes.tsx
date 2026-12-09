"use client";
// MyNotes.tsx (src/components/desk/MyNotes.tsx) · created 09.12.2026 15:45 (Asia/Jerusalem) — v1.52.0 💬 Federica's / Eleonora's side of the Desk: her notes to Avshi and his replies (newest first), so a reply is in the portal, not only by e-mail. Partner side never Hebrew.
import { useEffect, useState } from "react";
import { useLang } from "@/i18n";
import { stamp } from "@/lib/desk-types";
type Note = { id: number; at: string; message: string; reply: string | null; replied_at: string | null };
export default function MyNotes() {
  const { t: tr } = useLang();
  const [notes, setNotes] = useState<Note[]>([]); const [all, setAll] = useState(false);
  useEffect(() => { fetch("/api/desk/notes", { cache: "no-store" }).then((r) => r.json()).then((j) => { if (j.partner) setNotes(j.notes || []); }).catch(() => {}); }, []);
  if (!notes.length) return null;
  const shown = all ? notes : notes.slice(0, 3);
  return (
    <div className="rounded-2xl border bg-white p-4 space-y-3">
      <div className="font-bold text-ink-900">💬 {tr("Your notes to Avshi")}</div>
      {shown.map((n) => (
        <div key={n.id} className="space-y-1 border-t pt-2 first:border-t-0 first:pt-0">
          <div className="text-xs text-slate-500">{stamp(n.at)}</div>
          <div className="text-sm whitespace-pre-line">{n.message.replace(/\n{3,}/g, "\n\n")}</div>
          {n.reply ? <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2 text-sm whitespace-pre-line"><b>{tr("Avshi's reply")}:</b> {n.reply}<div className="text-xs text-slate-500">{stamp(n.replied_at)}</div></div> : <div className="text-xs font-semibold text-amber-700">{tr("Waiting for Avshi's reply")}</div>}
        </div>))}
      {notes.length > 3 && <button type="button" className="text-sm underline text-slate-600" onClick={() => setAll(!all)}>{all ? tr("Show fewer") : tr("Show all") + " (" + notes.length + ")"}</button>}
    </div>
  );
}
