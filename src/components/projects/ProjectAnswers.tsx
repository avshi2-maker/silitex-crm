"use client";
// ProjectAnswers.tsx (src/components/projects/ProjectAnswers.tsx) · created 13.12.2026 12:50 (Asia/Jerusalem) — v1.65.0 🇮🇹 project card: ALL Silitex Desk answers of this project in one list (question, answer, who, when, files) + what still waits + ✨ "sample order from all the answers" (AI → a pre-filled sample order; its screen gives the English order to Silitex and the Hebrew mail to the customer). Token meter + export bar.
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, Badge, btnPrimary } from "@/components/ui";
import TokenMeter from "@/components/TokenMeter";
import ExportBar from "@/components/ExportBar";
import { useLang } from "@/i18n";
import { fileHref, stamp } from "@/lib/desk-types";
import type { Usage } from "@/lib/types";
import type { ProjAnswers } from "@/lib/project-answers";
export default function ProjectAnswers({ projectId }: { projectId: string }) {
  const { t: tr } = useLang(); const router = useRouter();
  const [data, setData] = useState<ProjAnswers | null>(null); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false); const [usage, setUsage] = useState<Usage | null>(null);
  useEffect(() => { fetch("/api/projects/answers?project=" + encodeURIComponent(projectId), { cache: "no-store" }).then((r) => r.json()).then((j) => { if (j.error) setErr(String(j.error)); else setData(j as ProjAnswers); }).catch(() => setErr("network")); }, [projectId]);
  const sample = async () => {
    setBusy(true); setErr("");
    try {
      const r = await fetch("/api/projects/answers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ project: projectId }) }); const j = await r.json();
      if (j.usage) setUsage(j.usage as Usage);
      if (j.order?.id) { router.push("/orders/" + j.order.id); return; }
      setErr(String(j.error || "error"));
    } catch { setErr("network"); }
    setBusy(false);
  };
  if (!data && !err) return <Card className="text-sm text-slate-500">🇮🇹 ⏳</Card>;
  const n = data?.answered.length || 0; const w = data?.waiting.length || 0; const tok = usage ? usage.input_tokens + usage.output_tokens : 0;
  return (
    <Card className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <b className="flex-1">🇮🇹 {tr("תשובות Silitex בפרויקט")} (<span dir="ltr">{n}</span>)</b>
        {w > 0 && <Badge tone="amber">{w} {tr("ממתינות")}</Badge>}
        {n > 0 && <button type="button" className={btnPrimary + " min-h-[44px]"} disabled={busy} onClick={sample}>{busy ? "⏳" : "🧪"} {tr("הזמנת דוגמאות מכל התשובות")}</button>}
      </div>
      {n > 0 && <p className="text-xs text-slate-500">{tr("ה-AI קורא את כל התשובות ופותח הזמנת דוגמאות מוכנה. במסך ההזמנה: הזמנה באנגלית ל-Silitex ומייל בעברית ללקוח. בודקים ומתקנים לפני שליחה.")}</p>}
      {err && <div className="text-sm text-red-700">⚠ {err}</div>}
      {data && n === 0 && <div className="text-sm text-slate-500">{tr("אין עדיין תשובות של Silitex בפרויקט הזה.")}</div>}
      {data?.answered.map((x, i) => (
        <details key={x.id} className="rounded-lg border bg-white p-2" open={n <= 3}>
          <summary className="cursor-pointer text-sm font-semibold" dir="ltr">{i + 1}. {x.q.split("\n")[0].slice(0, 140)}{x.rounds > 1 ? " · 🧵" + x.rounds : ""}{x.closed_at ? " · ✅" : ""}</summary>
          <div dir="ltr" className="text-left mt-2 space-y-1">
            {x.q.includes("\n") && <div className="text-sm whitespace-pre-line text-slate-600">{x.q}</div>}
            <div className="text-[15px] whitespace-pre-wrap">{x.a}</div>
            <div className="text-xs text-slate-500">— {x.by}, {stamp(x.answered_at)}</div>
            {x.files.length > 0 && <div className="flex flex-wrap gap-2">{x.files.map((f) => <a key={f.url} href={fileHref(f.url)} target="_blank" rel="noopener" className="text-sm underline text-brand-700">📎 {f.name}</a>)}</div>}
          </div>
        </details>))}
      {data && w > 0 && <details className="text-sm"><summary className="cursor-pointer font-semibold">{tr("עדיין ממתינות")} (<span dir="ltr">{w}</span>)</summary><ul className="mt-1 space-y-1" dir="ltr">{data.waiting.map((q) => <li key={q.id} className="text-left">• {q.q.slice(0, 200)} <span className="text-xs text-slate-500">— {q.who}, {stamp(q.asked_at)}</span></li>)}</ul></details>}
      {usage && <TokenMeter usage={usage} sessionTokens={tok} sessionCost={usage.cost_usd} busy={busy} />}
      {data && n > 0 && <ExportBar title={"Silitex answers · #" + projectId} text={data.text} filename={"silitex_answers_" + projectId + ".txt"} />}
    </Card>
  );
}
