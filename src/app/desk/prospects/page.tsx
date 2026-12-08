"use client";
// page.tsx (src/app/desk/prospects/page.tsx) · updated 08.12.2026 09:20 (Asia/Jerusalem) — v1.35.0 partner side in EN / IT / RU, never Hebrew · updated 07.12.2026 11:45 (Asia/Jerusalem) — v1.34.0 FedTabs on top · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 PROSPECT REVIEW — Federica's side: only the potential customers Avshi shared (a few at a time), waiting ones first.
import FedTabs from "@/components/desk/FedTabs";
import { useLang } from "@/i18n";
import { useEffect, useState } from "react";
import Link from "next/link";
import FedProspect from "@/components/desk/FedProspect";
import type { Prospect } from "@/lib/desk-types";
export default function DeskProspects() {
  const { t: tr } = useLang();
  const [items, setItems] = useState<Prospect[] | null>(null); const [who, setWho] = useState("");
  useEffect(() => { fetch("/api/desk/prospects").then((r) => r.json()).then((j) => { setItems(((j.items || []) as Prospect[]).filter((p) => p.shared)); setWho(j.partner || ""); }).catch(() => setItems([])); }, []);
  const list = (items || []).slice().sort((a, b) => Number(!!a.fed_at) - Number(!!b.fed_at) || (b.shared_at || "").localeCompare(a.shared_at || ""));
  const wait = list.filter((p) => !p.fed_at).length;
  return (
    <div dir="ltr" className="space-y-4 text-left max-w-6xl">
      <FedTabs on="p" />
      <div><h1 className="text-3xl font-extrabold text-ink-900">{tr("Prospect review — where is Silitex strong?")}</h1>
        <p className="text-slate-600 mt-1">{!who && tr("(owner preview)") + " "}{tr("Israeli potential customers, a few at a time.")} {items ? wait + " " + tr("waiting for your view.") : ""} {tr("Mark each one, add what you know, and save — at your own pace.")}</p></div>
      {items && !list.length && <div className="rounded-2xl border bg-white p-5 text-lg">{tr("Avshi has not shared prospects yet.")}</div>}
      {list.map((p) => <FedProspect key={p.lead_id + (p.fed_at || "")} p={p} onChange={(n) => setItems((x) => (x || []).map((y) => (y.lead_id === n.lead_id ? n : y)))} />)}
    </div>
  );
}
