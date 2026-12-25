"use client";
// MyNotes.tsx (src/components/desk/MyNotes.tsx) · updated 25.12.2026 17:50 (Asia/Jerusalem) — v1.95.0 🤝 a note + Avshi's reply can be shared with the colleague; shared ones show here too · created 09.12.2026 15:45 (Asia/Jerusalem) — v1.52.0 💬 Federica's / Eleonora's side of the Desk: her notes to Avshi and his replies (newest first), so a reply is in the portal, not only by e-mail. Partner side never Hebrew.
import { useEffect, useState } from "react";
import { useLang } from "@/i18n";
import { soloOf, stamp } from "@/lib/desk-types";
import type { DeskShare } from "@/lib/fq-types";
import ShareBox from "./ShareBox";
type Note = { partner: string; shared?: DeskShare | null; id: number; at: string; message: string; reply: string | null; replied_at: string | null };
export default function MyNotes() {
  const { t: tr } = useLang();
  const [notes, setNotes] = useState<Note[]>([]); const [all, setAll] = useState(false); const [me, setMe] = useState("");
  useEffect(() => { fetch("/api/desk/notes", { cache: "no-store" }).then((r) => r.json()).then((j) => { if (j.partner) { setMe(j.partner); setNotes(j.notes || []); } }).catch(() => {}); }, []);
  if (!notes.length) return null;
  const share = (id: number) => async (on: boolean, note: string): Promise<string> => { try { const r = await fetch("/api/desk/notes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: on ? "share" : "unshare", id, note }) }); const j = await r.json(); if (!r.ok || !j.note) return j.error || "not saved"; setNotes((x) => x.map((y) => (y.id === id ? j.note as Note : y))); return ""; } catch { return "not saved"; } };
  const when = (n: Note) => (n.partner !== me && n.shared ? n.shared.at : n.at); const sorted = [...notes].sort((a, b) => when(b).localeCompare(when(a)));
  const shown = all ? sorted : sorted.slice(0, 3);
  return (
    <div className="rounded-2xl border bg-white p-4 space-y-3">
      <div className="font-bold text-ink-900">💬 {tr("Your notes to Avshi")}</div>
      {shown.map((n) => (
        <div key={n.id} className="space-y-1 border-t pt-2 first:border-t-0 first:pt-0">
          <div className="text-xs text-slate-500">{stamp(n.at)}</div>
          <div className="text-sm whitespace-pre-line">{n.message.replace(/\n{3,}/g, "\n\n")}</div>
          {n.reply ? <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2 text-sm whitespace-pre-line"><b>{tr("Avshi's reply")}:</b> {n.reply}<div className="text-xs text-slate-500">{stamp(n.replied_at)}</div></div> : <div className="text-xs font-semibold text-amber-700">{tr("Waiting for Avshi's reply")}</div>}
          <ShareBox solo={soloOf(n.partner)} me={me} share={n.shared} onSend={share(n.id)} />
        </div>))}
      {notes.length > 3 && <button type="button" className="text-sm underline text-slate-600" onClick={() => setAll(!all)}>{all ? tr("Show fewer") : tr("Show all") + " (" + notes.length + ")"}</button>}
    </div>
  );
}
