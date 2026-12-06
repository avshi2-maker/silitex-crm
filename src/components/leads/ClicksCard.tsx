"use client";
// ClicksCard.tsx (src/components/leads/ClicksCard.tsx) · created 06.12.2026 11:00 (Asia/Jerusalem) — v1.27.0 contact clicks on www.sapirim.com: last 7 days vs the week before (WhatsApp · call · mail · form opened · form sent · match report sent). Data: /api/portal/click (owner only).
import { useEffect, useState } from "react";
import { Card } from "@/components/ui";
import { useLang } from "@/i18n";
type N = Record<string, number>;
const ROW: [string, string][] = [["whatsapp", "💬 WhatsApp"], ["call", "📞"], ["mail", "✉️"], ["form_open", "📝"], ["form_sent", "✅ 📝"], ["match_sent", "🎁"]];
export default function ClicksCard() {
  const { t: tr } = useLang();
  const [d, setD] = useState<{ week: N; prev: N } | null>(null);
  useEffect(() => { fetch("/api/portal/click").then((r) => r.json()).then((j) => { if (j.week) setD(j); }).catch(() => {}); }, []);
  if (!d) return null;
  const sum = (n: N) => Object.values(n).reduce((a, b) => a + b, 0);
  return (
    <Card className="text-sm">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <b>{tr("קליקים על יצירת קשר באתר — 7 ימים")}: {sum(d.week)}</b>
        {ROW.map(([k, icon]) => <span key={k} title={k} className="whitespace-nowrap">{icon} <b>{d.week[k] || 0}</b> <span className="text-xs text-slate-400">({d.prev[k] || 0})</span></span>)}
        <span className="text-xs text-slate-400">{tr("בסוגריים: השבוע הקודם")} · {sum(d.prev)}</span>
      </div>
    </Card>
  );
}
