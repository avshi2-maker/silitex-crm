"use client";
// page.tsx (src/app/products/page.tsx) · updated 12.12.2026 07:40 (Asia/Jerusalem) — v1.59.0 opens pre-searched from the jump box (?q=) · 26.10.2026 11:15 (Asia/Jerusalem) — v0.99.0 producer equivalents marked ⚠ unverified · 13.10.2026 06:10 (Asia/Jerusalem) — catalog filtered by industry + spec + INCI + certification
import { useEffect, useMemo, useState } from "react";
import { Unverified } from "@/components/TrustTag";
import { isVerifiedCode, isUnknown, splitCell } from "@/lib/offsets-trust";
import { PRODUCTS, INDUSTRIES, industriesOf, offsetForProduct } from "@/lib/data";
import { Card, H1, Badge, inputCls, certTone } from "@/components/ui";
import ExportBar from "@/components/ExportBar";
import ReachNote from "@/components/ReachNote";
import SiteCatalog from "@/components/SiteCatalog";
import Catalog2026 from "@/components/Catalog2026";
import type { Product } from "@/lib/types";
import { useLang } from "@/i18n";
const CATS = Array.from(new Set(PRODUCTS.map((p) => p.category_sector)));
const IONS = ["Non-ionic", "Cationic", "Anionic"];
export default function ProductsPage() {
  const { t: tr } = useLang();
  const [q, setQ] = useState(""); const [ind, setInd] = useState(""); const [cat, setCat] = useState(""); const [ion, setIon] = useState(""); const [cert, setCert] = useState(""); const [visc, setVisc] = useState("");
  useEffect(() => { try { const v = new URLSearchParams(window.location.search).get("q"); if (v) setQ(v); } catch {} }, []);
  const [sel, setSel] = useState<Product | null>(null);
  const list = useMemo(() => PRODUCTS.filter((p) => {
    if (ind && !industriesOf(p).includes(ind)) return false;
    if (cat && p.category_sector !== cat) return false;
    if (ion && !p.ionicity.toLowerCase().includes(ion.toLowerCase())) return false;
    if (visc && !p.viscosity.toLowerCase().startsWith(visc.toLowerCase())) return false;
    if (cert === "kosher" && !/kosher/i.test(p.food_grade_certifications)) return false;
    if (cert === "fda" && !/fda|e900/i.test(p.food_grade_certifications)) return false;
    if (cert === "eco" && !/eco|gots|bio|plant/i.test(p.food_grade_certifications + p.key_features)) return false;
    if (q) { const h = Object.values(p).join(" ").toLowerCase(); if (!h.includes(q.toLowerCase())) return false; }
    return true;
  }), [q, ind, cat, ion, cert, visc]);
  return (
    <div className="space-y-4">
      <H1 sub={tr("סינון לפי תעשייה · מפרט · INCI · אישורים")}>{tr("קטלוג Silitex — ")}{list.length} / {PRODUCTS.length}{tr(" מוצרים")}</H1>
      <ReachNote />
      <Catalog2026 />
      <SiteCatalog />
      <Card className="grid md:grid-cols-6 gap-2">
        <input className={inputCls + " md:col-span-2"} placeholder={tr("חיפוש חופשי: שם, INCI, יישום, מקבילה (Dow / Wacker…)")} value={q} onChange={(e) => setQ(e.target.value)} />
        <select className={inputCls} value={ind} onChange={(e) => setInd(e.target.value)}><option value="">{tr("כל התעשיות")}</option>{INDUSTRIES.map((i) => <option key={i.key} value={i.key}>{tr(i.he)}</option>)}</select>
        <select className={inputCls} value={cat} onChange={(e) => setCat(e.target.value)}><option value="">{tr("כל הקטגוריות")}</option>{CATS.map((c) => <option key={c} value={c}>{c}</option>)}</select>
        <select className={inputCls} value={ion} onChange={(e) => setIon(e.target.value)}><option value="">{tr("יוניות: הכל")}</option>{IONS.map((c) => <option key={c} value={c}>{c}</option>)}</select>
        <select className={inputCls} value={cert} onChange={(e) => setCert(e.target.value)}><option value="">{tr("אישורים: הכל")}</option><option value="kosher">{tr("כשר")}</option><option value="fda">FDA / E900</option><option value="eco">{tr("אקולוגי / ביו")}</option></select>
        <select className={inputCls} value={visc} onChange={(e) => setVisc(e.target.value)}><option value="">{tr("צמיגות: הכל")}</option><option value="ultra">Ultra-Low</option><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select>
      </Card>
      <div className="grid lg:grid-cols-[1fr_420px] gap-4 items-start">
        <div className="grid md:grid-cols-2 gap-3">
          {list.map((p) => (
            <button key={p.id} onClick={() => setSel(p)} className={"text-start border rounded-xl p-3 bg-white hover:border-brand-500 " + (sel?.id === p.id ? "border-brand-500 ring-2 ring-brand-100" : "")}>
              <div className="flex justify-between items-start gap-2"><div className="font-bold">{p.product_name}</div><Badge tone="slate">{p.id}</Badge></div>
              <div className="text-xs text-slate-500">{p.category_sector}</div>
              <div className="text-xs mt-1 line-clamp-2">{p.application_field}</div>
              <div className="flex flex-wrap gap-1 mt-2"><Badge tone="blue">{p.active_content_pct}</Badge><Badge>{p.ionicity}</Badge><Badge tone={certTone(p.food_grade_certifications)}>{p.food_grade_certifications.split(",")[0]}</Badge></div>
            </button>
          ))}
        </div>
        <Card className="sticky top-4">{sel ? <Detail p={sel} /> : <p className="text-sm text-slate-500">{tr("בחר מוצר להצגת מפרט, INCI ומקבילות.")}</p>}</Card>
      </div>
    </div>
  );
}
function Detail({ p }: { p: Product }) {
  const { t: tr } = useLang();
  const off = offsetForProduct(p);
  const rows: [string, string][] = [[tr("משפחה"), p.brand_family], ["INCI", p.inci_chemical_name], [tr("חומר פעיל"), p.active_matter_type], [tr("ריכוז"), p.active_content_pct], [tr("מראה"), p.appearance], [tr("צמיגות"), p.viscosity], [tr("יוניות"), p.ionicity], ["pH", p.ph_range], [tr("מסיסות"), p.dilution_solubility], [tr("אישורים"), p.food_grade_certifications], [tr("תכונות"), p.key_features], [tr("יישומים"), p.application_field], [tr("מקבילה Dow / אחרים"), p.dow_corning_offset_benchmark]];
  const text = rows.map(([k, v]) => k + ": " + v).join("\n") + (off ? tr("\n\nמקבילות עולמיות (") + off.category_id + "):\n" + Object.entries(off.offsets).filter(([, v]) => !isUnknown(v)).map(([k, v]) => k + " → " + splitCell(v).map((c) => c + (isVerifiedCode(k, c) ? " ✓" : " (unverified)")).join(" / ")).join("\n") : "");
  return (
    <div>
      <div className="font-bold text-lg">{p.product_name}</div>
      <div className="text-xs text-slate-500 mb-2">{p.id} · {p.category_sector}</div>
      <dl className="text-sm space-y-1">{rows.map(([k, v]) => (<div key={k} className="grid grid-cols-[110px_1fr] gap-1"><dt className="text-slate-500">{k}</dt><dd>{v}</dd></div>))}</dl>
      {off && (<div className="mt-3"><div className="font-medium text-sm mb-1">{tr("מקבילות יצרנים (")}{off.category_id})</div><div className="flex flex-wrap gap-1">{Object.entries(off.offsets).filter(([, v]) => !isUnknown(v)).slice(0, 12).map(([k, v]) => <span key={k} className="inline-flex items-center gap-1"><Badge>{k}: {v}</Badge>{!splitCell(v).every((c) => isVerifiedCode(k, c)) && <Unverified />}</span>)}</div></div>)}
      <ExportBar title={"Silitex " + p.product_name + tr(" — מפרט")} text={text} />
    </div>
  );
}
