"use client";
// FedProspect.tsx (src/components/desk/FedProspect.tsx) · updated 08.12.2026 09:20 (Asia/Jerusalem) — v1.35.0 partner side in EN / IT / RU, never Hebrew · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 one potential customer as Federica sees it: website, short explanation, proposed product, Avshi's stars; she sets Strong / Possible / Not for us, her stars, a note and a known competitor price — visible Save button, date stamps.
import { useState } from "react";
import Stars from "./Stars";
import { useLang } from "@/i18n";
import { MARKS, stamp, type Mark, type Prospect } from "@/lib/desk-types";
const url = (w: string) => (/^https?:\/\//i.test(w) ? w : "https://" + w);
export default function FedProspect({ p, onChange }: { p: Prospect; onChange: (p: Prospect) => void }) {
  const { t: tr } = useLang();
  const [mark, setMark] = useState<Mark>(p.mark || ""); const [stars, setStars] = useState(p.stars_fed || 0); const [note, setNote] = useState(p.fed_note || ""); const [price, setPrice] = useState(p.comp_price || ""); const [st, setSt] = useState<"" | "busy" | "ok" | "err">("");
  const save = async () => { setSt("busy"); try { const r = await fetch("/api/desk/prospects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lead_id: p.lead_id, mark, stars_fed: stars, fed_note: note, comp_price: price }) }); const j = await r.json(); if (!r.ok || !j.item) throw new Error(); onChange(j.item as Prospect); setSt("ok"); } catch { setSt("err"); } };
  const inp = "w-full border rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500";
  return (
    <div className={"rounded-2xl border-2 bg-white p-4 grid md:grid-cols-2 gap-4 " + (p.fed_at ? "border-emerald-400" : "border-amber-500")}>
      <div className="space-y-2 min-w-0">
        <div className="flex flex-wrap items-center gap-2"><span className="text-xl font-extrabold">{p.name}</span>{!p.fed_at && <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500 text-ink-900 font-extrabold">{tr("WAITING FOR YOU")}</span>}</div>
        <div className="text-sm text-slate-600">{[tr(p.industry), p.city].filter(Boolean).join(" · ")}</div>
        {p.website && <a href={url(p.website)} target="_blank" rel="noopener" className="text-sm underline text-brand-700 break-all">{p.website}</a>}
        {p.blurb && <p className="text-[15px] leading-relaxed">{p.blurb}</p>}
        {p.product && <div className="text-sm"><b>{tr("Proposed Silitex product:")}</b> {p.product}</div>}
        {p.competitor && <div className="text-sm"><b>{tr("Uses today:")}</b> {p.competitor}</div>}
        <div className="text-sm flex items-center gap-2"><b>{tr("Avshi's grade:")}</b> <Stars value={p.stars_owner} label="Avshi's grade" /></div>
        <div className="text-[11px] font-mono text-slate-500">🕓 {tr("shared")} {stamp(p.shared_at)}{p.fed_at && " · " + tr("your view") + " " + stamp(p.fed_at)}</div>
      </div>
      <div className="space-y-2">
        <div className="text-xs font-bold text-slate-500">{tr("YOUR VIEW")}</div>
        <div className="flex flex-wrap gap-2">{MARKS.map((m) => <button key={m.k} type="button" onClick={() => setMark(mark === m.k ? "" : m.k)} className={"min-h-[44px] px-4 rounded-xl border text-sm font-bold " + (mark === m.k ? m.cls : "bg-white border-ink-900")}>{tr(m.en)}</button>)}</div>
        <div className="flex items-center gap-2 text-sm"><span>{tr("Your grade:")}</span><Stars value={stars} onChange={setStars} label="Your grade" /></div>
        <label className="block text-sm">{tr("A better product, a tip, what to offer")}<textarea className={inp + " mt-1"} rows={2} value={note} onChange={(e) => setNote(e.target.value)} /></label>
        <label className="block text-sm">{tr("Known competitor price (optional)")}<input className={inp + " mt-1"} value={price} onChange={(e) => setPrice(e.target.value)} placeholder={tr("e.g. about 6 €/kg in drums")} /></label>
        <div className="flex items-center gap-3"><button type="button" className="min-h-[44px] px-6 rounded-xl bg-brand-500 text-white font-bold disabled:opacity-40" disabled={st === "busy" || (!mark && !stars && !note.trim() && !price.trim())} onClick={save}>{st === "busy" ? tr("Saving…") : tr("Save my view")}</button>{st === "ok" && <span className="text-sm text-emerald-700">{tr("✓ Saved — Avshi was told.")}</span>}{st === "err" && <span className="text-sm text-red-700">{tr("Not saved — please try again.")}</span>}</div>
      </div>
    </div>
  );
}
