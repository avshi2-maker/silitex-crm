"use client";
// ProjectOffers.tsx (src/components/projects/ProjectOffers.tsx) · created 11.12.2026 12:40 (Asia/Jerusalem) — v1.55.0 📄 offers on the project card: each official price offer with its status — draft / ✓ sent dd/mm/yyyy · 🔔 follow-up dd/mm/yyyy (task in Sapirim Hub) · total; 📄 build a new one.
import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, btnPrimary } from "@/components/ui";
import { useLang } from "@/i18n";
import { dmy, eur, offerTotal, type Offer } from "@/lib/offer";
export default function ProjectOffers({ projectId }: { projectId: string }) {
  const { t: tr } = useLang();
  const [offers, setOffers] = useState<Offer[] | null>(null);
  useEffect(() => { fetch("/api/offers?project=" + encodeURIComponent(projectId), { cache: "no-store" }).then((r) => r.json()).then((j) => setOffers(j.offers || [])).catch(() => setOffers([])); }, [projectId]);
  return (
    <Card className="space-y-2">
      <div className="flex flex-wrap items-center gap-3"><b className="flex-1">📄 {tr("הצעת מחיר רשמית — EXW, משלח של הלקוח")}</b><Link href={"/offer?project=" + projectId} className={btnPrimary}>{tr("📄 בניית הצעה")}</Link></div>
      {offers && !offers.length && <div className="text-sm text-slate-500">{tr("עוד אין הצעה בפרויקט הזה.")}</div>}
      {(offers || []).map((o) => (
        <Link key={o.id} href={"/offer?project=" + projectId + "&id=" + encodeURIComponent(o.id)} dir="ltr" className="flex flex-wrap items-center gap-3 rounded-lg border p-2 text-sm hover:bg-slate-50">
          <span className="font-mono font-bold">{o.id}</span><span>{eur(offerTotal(o))}</span>
          {o.status === "sent" ? <span className="px-2 py-0.5 rounded-full bg-emerald-700 text-white font-bold">✓ {tr("נשלחה")} {dmy((o.sent_at || "").slice(0, 10))}</span> : <span className="px-2 py-0.5 rounded-full bg-slate-200 font-bold">{tr("טיוטה")}</span>}
          {o.follow_up && <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold">🔔 {tr("מעקב")} {dmy(o.follow_up)}</span>}
          <span className="text-slate-500">{tr("בתוקף עד")} {dmy(o.valid_until)}</span>
        </Link>))}
    </Card>
  );
}
