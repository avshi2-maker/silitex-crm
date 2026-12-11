"use client";
// OfferLines.tsx (src/components/offer/OfferLines.tsx) · updated 11.12.2026 12:20 (Asia/Jerusalem) — v1.54.1 INCI field (filled from the price list) · created 11.12.2026 12:10 (Asia/Jerusalem) — v1.54.0 📄 product lines of an offer: pick from the Silitex price list (fills product, code, pack, kg and Silitex €/kg) or type; packs × kg; Silitex €/kg + Sapirim commission €/kg → customer €/kg. The split is internal (screen only).
import { useEffect, useState } from "react";
import { inputCls, btnGhost } from "@/components/ui";
import { eur, lineKg, linePriceKg, lineTotal, type OfferLine } from "@/lib/offer";
type PriceRow = { product: string; code: string; inci?: string; po_ref?: string; packs: { label: string; kg: number; eur_kg: number }[] };
export const emptyLine = (): OfferLine => ({ product: "", code: "", inci: "", pack: "25 kg canister", packKg: 25, packs: 1, silitexEurKg: 0, commissionEurKg: 0 });
export default function OfferLines({ lines, onChange }: { lines: OfferLine[]; onChange: (l: OfferLine[]) => void }) {
  const [rows, setRows] = useState<PriceRow[]>([]);
  useEffect(() => { fetch("/api/pricelist", { cache: "no-store" }).then((r) => r.json()).then((j) => setRows(((j.rows || []) as PriceRow[]).filter((r) => r.packs?.some((p) => p.eur_kg > 0)))).catch(() => {}); }, []);
  const set = (i: number, p: Partial<OfferLine>) => onChange(lines.map((l, j) => (j === i ? { ...l, ...p } : l)));
  const pick = (i: number, v: string) => { const [ri, pi] = v.split(":").map(Number); const r = rows[ri]; const p = r?.packs[pi]; if (r && p) set(i, { product: r.product, code: r.code, inci: r.inci || "", pack: p.label, packKg: p.kg || 25, silitexEurKg: p.eur_kg }); };
  const num = (v: string) => Math.max(0, Number(v.replace(",", ".")) || 0);
  return (
    <div className="space-y-2">
      {lines.map((l, i) => (
        <div key={i} className="rounded-lg border bg-white p-2 space-y-2">
          <div className="flex flex-wrap gap-2 items-center">
            <select className={inputCls + " !w-80"} value="" onChange={(e) => pick(i, e.target.value)} aria-label="From the price list"><option value="">📒 From the price list…</option>{rows.map((r, ri) => r.packs.map((p, pi) => p.eur_kg > 0 && <option key={ri + ":" + pi} value={ri + ":" + pi}>{r.product}{r.code ? " · " + r.code : ""} · {p.label} · €{p.eur_kg}/kg</option>))}</select>
            {lines.length > 1 && <button type="button" className={btnGhost + " text-red-700"} onClick={() => onChange(lines.filter((_, j) => j !== i))}>✕ Remove line</button>}
          </div>
          <div className="grid md:grid-cols-8 gap-2 text-xs text-slate-500">
            <label className="md:col-span-2">Product<input className={inputCls} value={l.product} onChange={(e) => set(i, { product: e.target.value })} /></label>
            <label>Code<input className={inputCls} value={l.code} onChange={(e) => set(i, { code: e.target.value })} /></label>
            <label className="md:col-span-2">INCI<input className={inputCls} value={l.inci || ""} placeholder="e.g. Dimethicone" onChange={(e) => set(i, { inci: e.target.value })} /></label>
            <label>Pack<input className={inputCls} value={l.pack} onChange={(e) => set(i, { pack: e.target.value })} /></label>
            <label>kg per pack<input className={inputCls} inputMode="decimal" value={l.packKg} onChange={(e) => set(i, { packKg: num(e.target.value) })} /></label>
            <label>Number of packs<input className={inputCls} inputMode="numeric" value={l.packs} onChange={(e) => set(i, { packs: Math.max(1, Math.round(num(e.target.value))) })} /></label>
          </div>
          <div className="grid md:grid-cols-4 gap-2 items-end text-xs">
            <label className="text-amber-800">🔒 Silitex €/kg (internal)<input className={inputCls + " !bg-amber-50"} inputMode="decimal" value={l.silitexEurKg} onChange={(e) => set(i, { silitexEurKg: num(e.target.value) })} /></label>
            <label className="text-amber-800">🔒 Sapirim commission €/kg (internal)<input className={inputCls + " !bg-amber-50"} inputMode="decimal" value={l.commissionEurKg} onChange={(e) => set(i, { commissionEurKg: num(e.target.value) })} /></label>
            <div className="text-sm"><div className="text-xs text-slate-500">Customer price (printed)</div><b>{eur(linePriceKg(l))}/kg</b></div>
            <div className="text-sm"><div className="text-xs text-slate-500">{lineKg(l)} kg · line total</div><b>{eur(lineTotal(l))}</b></div>
          </div>
        </div>))}
      <button type="button" className={btnGhost} onClick={() => onChange([...lines, emptyLine()])}>➕ Add product line</button>
    </div>
  );
}
