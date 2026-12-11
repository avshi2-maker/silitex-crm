"use client";
// OfferForm.tsx (src/components/offer/OfferForm.tsx) · updated 11.12.2026 12:25 (Asia/Jerusalem) — v1.54.2 ↻ Fill annex from the products (TDS / MSDS names from the price list) · created 11.12.2026 12:10 (Asia/Jerusalem) — v1.54.0 📄 offer settings: customer, lines, delivery days after payment, payment terms (pick a saved term or ➕ add a new one — kept for every future offer), validity date + subject to stock, notes, annex (TDS / MSDS / special instructions). Internal box (never printed): Silitex total, Sapirim commission credit.
import { useState } from "react";
import { inputCls, btnGhost, Card } from "@/components/ui";
import OfferLines from "./OfferLines";
import { PAYMENT_DEFAULT, eur, offerTotal, commissionTotal, r2, lineKg, annexFrom, type Offer } from "@/lib/offer";
export default function OfferForm({ o, set, terms, onTerm }: { o: Offer; set: (p: Partial<Offer>) => void; terms: string[]; onTerm: (t: string) => Promise<boolean> }) {
  const [nt, setNt] = useState(""); const [busy, setBusy] = useState(false);
  const all = Array.from(new Set([...PAYMENT_DEFAULT, ...terms, o.payment].filter(Boolean)));
  const L = "block text-xs text-slate-500";
  const silitex = r2(o.lines.reduce((s, l) => s + l.silitexEurKg * lineKg(l), 0));
  const fill = async () => { setBusy(true); try { const j = await (await fetch("/api/pricelist", { cache: "no-store" })).json(); set({ annex: { ...o.annex, ...annexFrom(o.lines, j.rows || []) } }); } catch {} setBusy(false); };
  const addTerm = async () => { setBusy(true); if (await onTerm(nt.trim())) { set({ payment: nt.trim() }); setNt(""); } setBusy(false); };
  return (
    <div className="space-y-4">
      <Card className="space-y-2"><b>👤 Customer</b>
        <div className="grid md:grid-cols-4 gap-2">{(["company", "contact", "email", "phone"] as const).map((k) => <label key={k} className={L}>{k[0].toUpperCase() + k.slice(1)}<input className={inputCls} dir="auto" value={o.customer[k]} onChange={(e) => set({ customer: { ...o.customer, [k]: e.target.value } })} /></label>)}</div>
      </Card>
      <Card className="space-y-2"><b>🧪 Products — EXW Silitex plant, customer's own forwarder</b><OfferLines lines={o.lines} onChange={(lines) => set({ lines })} /></Card>
      <Card className="space-y-3"><b>📋 Terms</b>
        <div className="grid md:grid-cols-3 gap-2">
          <label className={L}>Ready for collection — working days after payment<input className={inputCls} inputMode="numeric" value={o.delivery_days} onChange={(e) => set({ delivery_days: Math.max(0, Math.round(Number(e.target.value) || 0)) })} /></label>
          <label className={L}>Offer date<input type="date" className={inputCls} value={o.date} onChange={(e) => set({ date: e.target.value })} /></label>
          <label className={L}>Valid until<input type="date" className={inputCls} value={o.valid_until} onChange={(e) => set({ valid_until: e.target.value })} /></label>
        </div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={o.subject_to_stock} onChange={(e) => set({ subject_to_stock: e.target.checked })} /> Subject to stock availability</label>
        <label className={L}>Payment terms<select className={inputCls} value={o.payment} onChange={(e) => set({ payment: e.target.value })}>{all.map((t, i) => <option key={i} value={t}>{String.fromCharCode(97 + i)}. {t}</option>)}</select></label>
        <div className="flex flex-wrap gap-2 items-center"><input className={inputCls + " flex-1"} placeholder="➕ New payment term, e.g. 50% advance, 50% before collection — bank transfer to Silitex" value={nt} onChange={(e) => setNt(e.target.value)} /><button type="button" className={btnGhost} disabled={busy || nt.trim().length < 5} onClick={addTerm}>➕ Add to the list</button></div>
        <label className={L}>Delivery terms (Incoterm)<input className={inputCls} value={o.incoterm} onChange={(e) => set({ incoterm: e.target.value })} /></label>
        <label className={L}>Notes on the offer (optional)<textarea className={inputCls} rows={2} value={o.notes} onChange={(e) => set({ notes: e.target.value })} /></label>
      </Card>
      <Card className="space-y-2"><div className="flex items-center gap-2"><b className="flex-1">📎 Annex</b><button type="button" className={btnGhost} disabled={busy} onClick={fill}>↻ Fill from the products</button></div>
        <label className={L}>A — TDS (name of the attached file / short text)<input className={inputCls} value={o.annex.tds} onChange={(e) => set({ annex: { ...o.annex, tds: e.target.value } })} /></label>
        <label className={L}>B — MSDS (name of the attached file / short text)<input className={inputCls} value={o.annex.msds} onChange={(e) => set({ annex: { ...o.annex, msds: e.target.value } })} /></label>
        <label className={L}>C — Special instructions (storage, handling, labelling, documents for the forwarder…)<textarea className={inputCls} rows={4} value={o.annex.instructions} onChange={(e) => set({ annex: { ...o.annex, instructions: e.target.value } })} /></label>
      </Card>
      <Card className="space-y-1 !bg-amber-50 !border-amber-300 text-sm"><b>🔒 Internal — not printed, not in the mail</b>
        <div>Customer pays Silitex: <b>{eur(offerTotal(o))}</b> · Silitex price part: {eur(silitex)}</div>
        <div>Sapirim commission credit from Silitex after the customer's payment: <b className="text-emerald-800">{eur(commissionTotal(o))}</b></div>
        <div className="text-xs text-amber-900">The commission model (Silitex invoices the customer at the offer price and credits Sapirim the difference) needs Silitex's written agreement before the first offer goes out.</div>
      </Card>
    </div>
  );
}
