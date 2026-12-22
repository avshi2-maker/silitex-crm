"use client";
// ProductBrowser.tsx (src/portal/components/ProductBrowser.tsx) · updated 22.12.2026 08:35 (Asia/Jerusalem) — v1.92.0 🔬 badge on the products with manufacturer data + a filter that shows only them (/products?data=1) · updated 15.12.2026 12:20 (Asia/Jerusalem) — v1.81.0 ⬇ TDS / SDS download buttons on the card when the product has published sheets; else the WhatsApp request; the catalogue link names its sector · updated 08.12.2026 12:35 (Asia/Jerusalem) — v1.41.0 sector / section / product type shown in the page language · created 08.12.2026 12:25 — v1.40.0 FAST FILTER for all catalogue products on /products: search box + family tabs (antifoams open a second row of tabs) + sector chips. Every row links to the product page, the sector catalogue PDF and a WhatsApp request for the TDS / SDS. /products?f=antifoam opens straight on the antifoams list.
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CONTACT, type PLang } from "../config";
import { FAMS, AF_SUBS, PF, sectorName, sectionName, typeName } from "../families";
export type PRow = { slug: string; product: string; code: string; sector: string; section: string; type: string; active: string; text: string; inci: string; pdf: string; fam: string; sub: string };
export type PDocs = Record<string, { id: string; kind: string }[]>;
export default function ProductBrowser({ lang, rows, docs = {}, facts = [], factText = { badge: "", filter: "" } }: { lang: PLang; rows: PRow[]; docs?: PDocs; facts?: string[]; factText?: { badge: string; filter: string } }) {
  const [q, setQ] = useState(""); const [fam, setFam] = useState(""); const [sub, setSub] = useState(""); const [sector, setSector] = useState(""); const [data, setData] = useState(false); const has = useMemo(() => new Set(facts), [facts]);
  useEffect(() => { const p = new URLSearchParams(window.location.search); const f = p.get("f") || ""; if (FAMS.some((x) => x.key === f)) setFam(f); const s = p.get("s") || ""; if (AF_SUBS.some((x) => x.key === s)) setSub(s); if (p.get("data") === "1") setData(true); }, []);
  const l = (k: string) => PF[k][lang];
  const sectors = useMemo(() => Array.from(new Set(rows.map((r) => r.sector))), [rows]);
  const base = useMemo(() => { const w = q.trim().toLowerCase(); return rows.filter((r) => (!data || has.has(r.slug)) && (!sector || r.sector === sector) && (!w || (r.product + " " + r.code + " " + r.inci + " " + r.text + " " + r.section + " " + sectionName(r.section, lang) + " " + typeName(r.type, lang)).toLowerCase().includes(w))); }, [rows, q, sector, data, has, lang]);
  const shown = base.filter((r) => (!fam || r.fam === fam) && (fam !== "antifoam" || !sub || r.sub === sub));
  const n = (f: string) => base.filter((r) => r.fam === f).length; const ns = (s: string) => base.filter((r) => r.fam === "antifoam" && r.sub === s).length;
  const tab = (on: boolean) => "min-h-[44px] px-4 inline-flex items-center gap-2 rounded-md font-bold text-sm border " + (on ? "bg-brand-500 text-white border-brand-500" : "bg-white border-slate-300 hover:border-brand-500");
  const chip = (on: boolean) => "min-h-[36px] px-3 inline-flex items-center gap-1.5 rounded-full text-sm border " + (on ? "bg-ink-900 text-white border-ink-900" : "bg-white border-slate-300 hover:border-brand-500");
  const pick = (f: string) => { setFam(f); setSub(""); };
  const wa = (name: string) => "https://wa.me/" + CONTACT.wa + "?text=" + encodeURIComponent(l("tdsText") + name);
  const dirty = !!(q || fam || sub || sector || data);
  return (
    <div className="space-y-4">
      <input type="search" dir={q ? "auto" : undefined} value={q} onChange={(e) => setQ(e.target.value)} placeholder={l("search")} aria-label={l("search")} className="w-full min-h-[52px] border-2 border-brand-500 rounded-md px-4 text-lg bg-white" />
      <div className="flex flex-wrap gap-2" role="tablist">
        <button type="button" onClick={() => pick("")} className={tab(!fam)}>{l("all")} <span className="opacity-70">{base.length}</span></button>
        {FAMS.filter((f) => n(f.key) > 0 || fam === f.key).map((f) => <button key={f.key} type="button" onClick={() => pick(f.key)} className={tab(fam === f.key)}>{f.name[lang]} <span className="opacity-70">{n(f.key)}</span></button>)}
      </div>
      {fam === "antifoam" && <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setSub("")} className={chip(!sub)}>{l("all")}</button>
        {AF_SUBS.filter((s) => ns(s.key) > 0 || sub === s.key).map((s) => <button key={s.key} type="button" onClick={() => setSub(s.key)} className={chip(sub === s.key)}>{s.name[lang]} <span className="opacity-70">{ns(s.key)}</span></button>)}
      </div>}
      <div className="flex flex-wrap items-center gap-2 text-sm"><span className="text-slate-600">{l("sector")}:</span>
        <button type="button" onClick={() => setSector("")} className={chip(!sector)}>{l("all")}</button>
        {sectors.map((s) => <button key={s} type="button" onClick={() => setSector(s)} className={chip(sector === s)}>{sectorName(s, lang)}</button>)}
        {facts.length > 0 && <button type="button" aria-pressed={data} onClick={() => setData(!data)} className={chip(data)}>🔬 {factText.filter} <span className="opacity-70">{facts.length}</span></button>}
      </div>
      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600" aria-live="polite"><b className="text-ink-900">{shown.length}</b> {l("shown")}{dirty && <button type="button" onClick={() => { setQ(""); setFam(""); setSub(""); setSector(""); setData(false); }} className="underline text-brand-600">{l("clear")}</button>}</div>
      {shown.length === 0 && <div className="rounded-md border bg-white p-4">{l("none")}</div>}
      <ul className="grid md:grid-cols-2 gap-3">{shown.map((r) => (
        <li key={r.slug} className="rounded-md border border-slate-200 bg-white p-3 flex flex-col gap-1">
          <div className="flex flex-wrap items-baseline gap-x-2"><Link dir="ltr" href={"/" + lang + "/products/" + r.slug} className="font-bold text-brand-700 underline">{r.product}</Link><span className="text-xs text-slate-500">{r.code}</span><span className="text-xs text-slate-500">{[typeName(r.type, lang), r.active && r.active + "% " + l("active")].filter(Boolean).join(" · ")}</span>{has.has(r.slug) && <Link href={"/" + lang + "/products/" + r.slug} className="text-xs font-bold rounded-full border border-brand-500 text-brand-700 px-2 py-0.5">🔬 {factText.badge}</Link>}</div>
          <div className="text-xs text-slate-500" dir="auto">{sectionName(r.section, lang)} · {sectorName(r.sector, lang)}</div>
          <div className="text-sm text-slate-700 line-clamp-2" dir="ltr">{r.text}</div>
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">{(docs[r.slug] || []).map((d) => <a key={d.id} href={"/" + lang + "/documents/file/" + d.id} download className="inline-flex items-center min-h-[32px] px-2.5 rounded-md bg-brand-500 text-white font-bold" dir="ltr">⬇ {d.kind}</a>)}{!(docs[r.slug] || []).length && <a href={wa(r.product)} target="_blank" rel="nofollow noopener" className="underline">{l("tds")}</a>}{r.pdf && <a href={"/catalogues/" + r.pdf} target="_blank" rel="nofollow noopener" className="underline text-slate-600">{l("cat").replace("{s}", sectorName(r.sector, lang))}</a>}</div>
        </li>))}</ul>
    </div>
  );
}
