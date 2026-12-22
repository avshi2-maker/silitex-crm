"use client";
// TechTable.tsx (src/portal/components/TechTable.tsx) · created 22.12.2026 08:35 (Asia/Jerusalem) — v1.92.0 🔬 the searchable table of /<lang>/tech-data: name / code / CAS / EC search, sector chips, "no PBT / vPvB" filter. A table on a computer, cards on a phone. /tech-data?q=541-02-6 opens with the search filled.
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { PLang } from "../config";
import { sectorName } from "../families";
import type { TRow } from "../tech-table";
export type TableText = { search: string; all: string; shown: string; clear: string; noPbt: string; none: string; product: string; cas: string; viscPh: string; density: string; haz: string; ship: string; shipOk: string; shipDg: string; notHaz: string; cyc: Record<string, string> };
export default function TechTable({ lang, rows, t }: { lang: PLang; rows: TRow[]; t: TableText }) {
  const [q, setQ] = useState(""); const [sector, setSector] = useState(""); const [clean, setClean] = useState(false);
  useEffect(() => { setQ(new URLSearchParams(window.location.search).get("q") || ""); }, []);
  const sectors = useMemo(() => Array.from(new Set(rows.map((r) => r.sector))), [rows]);
  const words = q.trim().toLowerCase().replace(/^cas\s*(no\.?|number)?\s*:?\s*/, "").split(/\s+/).filter(Boolean);
  const shown = rows.filter((r) => (!sector || r.sector === sector) && (!clean || r.cyclic === "none") && words.every((w) => r.find.includes(w)));
  const chip = (on: boolean) => "min-h-[40px] px-3 inline-flex items-center rounded-full text-sm border " + (on ? "bg-ink-900 text-white border-ink-900" : "bg-white border-slate-300 hover:border-brand-500");
  const th = "text-start p-2 font-bold"; const td = "block md:table-cell p-1 md:p-2 align-top";
  const lbl = (s: string) => <span className="md:hidden block text-xs text-slate-500">{s}</span>;
  return (
    <div className="space-y-4">
      <input type="search" dir={q ? "auto" : undefined} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} aria-label={t.search} className="w-full min-h-[52px] border-2 border-brand-500 rounded-md px-4 text-lg bg-white" />
      <div className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={!sector} onClick={() => setSector("")} className={chip(!sector)}>{t.all}</button>
        {sectors.map((s) => <button key={s} type="button" aria-pressed={sector === s} onClick={() => setSector(s)} className={chip(sector === s)}>{sectorName(s, lang)}</button>)}
        <button type="button" aria-pressed={clean} onClick={() => setClean(!clean)} className={chip(clean)}>{t.noPbt}</button>
      </div>
      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600" aria-live="polite"><span><b className="text-ink-900">{shown.length}</b> {t.shown}</span>{(q || sector || clean) && <button type="button" onClick={() => { setQ(""); setSector(""); setClean(false); }} className="underline text-brand-600">{t.clear}</button>}</div>
      {shown.length === 0 ? <div className="rounded-md border bg-white p-4">{t.none}</div> : (
        <table className="block md:table w-full text-sm bg-white border rounded-md">
          <thead className="hidden md:table-header-group bg-slate-100"><tr><th className={th}>{t.product}</th><th className={th}>{t.cas}</th><th className={th}>{t.viscPh}</th><th className={th}>{t.density}</th><th className={th}>{t.haz}</th><th className={th}>D4 / D5 / D6</th><th className={th}>{t.ship}</th></tr></thead>
          <tbody className="block md:table-row-group">{shown.map((r) => (
            <tr key={r.slug} className="block md:table-row border-t-4 md:border-t border-slate-200 p-3 md:p-0">
              <td className={td}><Link href={"/" + lang + "/products/" + r.slug} className="font-bold text-brand-700 underline text-base md:text-sm"><bdi>{r.product}</bdi></Link> <span className="text-xs text-slate-500">{r.code}</span>{r.grade && <div className="text-xs text-slate-500"><bdi>{r.grade}</bdi></div>}</td>
              <td className={td}>{lbl(t.cas)}{r.cas.length ? r.cas.map((c) => <div key={c.name}><span dir="ltr" className="font-mono whitespace-nowrap">{c.no}</span> <bdi className="text-xs text-slate-500">{c.name}</bdi></div>) : "—"}</td>
              <td className={td}>{lbl(t.viscPh)}{r.visc && <div><span dir="ltr">{r.visc}</span></div>}{r.ph && <div><span dir="ltr">pH {r.ph}</span></div>}{!r.visc && !r.ph && "—"}</td>
              <td className={td}>{lbl(t.density)}<span dir="ltr">{r.density || "—"}</span></td>
              <td className={td} title={r.hazText}>{lbl(t.haz)}{r.signal && <b>{r.signal} </b>}{r.haz.length ? <span dir="ltr">{r.haz.join(", ")}</span> : t.notHaz}</td>
              <td className={td}>{lbl("D4 / D5 / D6")}<span className={r.cyclic === "unstated" ? "inline-block border rounded px-1.5 py-0.5" : ""} style={r.cyclic === "unstated" ? { background: "#FEF3C7", borderColor: "#F59E0B" } : undefined}>{t.cyc[r.cyclic]}</span></td>
              <td className={td}>{lbl(t.ship)}{r.un ? <><b>{t.shipDg}</b><div className="text-xs"><span dir="ltr">{r.un.split(",")[0]}</span></div></> : t.shipOk}</td>
            </tr>))}</tbody>
        </table>)}
    </div>
  );
}
