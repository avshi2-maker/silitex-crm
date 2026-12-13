"use client";
// page.tsx (src/app/publish/page.tsx) · updated 13.12.2026 07:10 (Asia/Jerusalem) — v1.63.0 📰 rows carry their article (ArticleBox in each card) · updated 12.12.2026 07:40 (Asia/Jerusalem) — v1.59.0 ✨ Prepare all (one run over every answer not prepared yet, with progress, stop and the token meter) + "not for the public" filter · created 12.12.2026 07:00 (Asia/Jerusalem) — v1.58.0 🌐 PUBLISH TO WEBSITE: every answered Silitex Desk question waits here. Nothing reaches www.sapirim.com without Avshi's Publish click.
// Flow: Desk answer (already in the knowledge base) → ✨ public version in EN / HE / IT / RU (no prices, names, project numbers, food) → edit → ✅ publish → site FAQ + the site's AI helper.
import { useEffect, useRef, useState } from "react";
import { Card, H1, btnPrimary, btnGhost } from "@/components/ui";
import PublishCard from "@/components/publish/PublishCard";
import TokenMeter from "@/components/TokenMeter";
import { useLang } from "@/i18n";
import type { Usage } from "@/lib/types";
import type { PublishRow, SiteAnswer } from "@/lib/site-answers-types";
import type { SiteArticle } from "@/lib/site-articles-types";
type Filter = "all" | "none" | "draft" | "live" | "skip";
const FILTERS: Filter[] = ["all", "none", "draft", "live", "skip"];
const stateOf = (r: PublishRow): Filter => (!r.site ? "none" : r.site.status);
const LABEL: Record<Filter, string> = { all: "הכל", none: "לא הוכן", draft: "טיוטה", live: "באתר", skip: "לא לציבור" };
export default function PublishPage() {
  const { t: tr } = useLang();
  const [rows, setRows] = useState<PublishRow[] | null>(null); const [err, setErr] = useState(""); const [f, setF] = useState<Filter>("all");
  const [session, setSession] = useState({ tokens: 0, cost: 0 }); const [lastUsage, setLastUsage] = useState<Usage | null>(null);
  const [run, setRun] = useState<{ done: number; total: number; failed: number } | null>(null); const stop = useRef(false);
  useEffect(() => { fetch("/api/site-answers", { cache: "no-store" }).then((r) => r.json()).then((j) => setRows((j.rows as PublishRow[]) || [])).catch(() => setErr("network")); }, []);
  const onUsage = (u: Usage) => { setLastUsage(u); setSession((s) => ({ tokens: s.tokens + (u.input_tokens || 0) + (u.output_tokens || 0), cost: s.cost + (u.cost_usd || 0) })); };
  const onChange = (id: string, site: SiteAnswer) => setRows((rs) => (rs ? rs.map((r) => (r.id === id ? { ...r, site } : r)) : rs));
  const onArticle = (id: string, article: SiteArticle) => setRows((rs) => (rs ? rs.map((r) => (r.id === id ? { ...r, article } : r)) : rs));
  const todo = (rows || []).filter((r) => !r.site);
  const prepareAll = async () => {
    const ids = todo.map((r) => r.id); stop.current = false; let failed = 0;
    setRun({ done: 0, total: ids.length, failed: 0 });
    for (let i = 0; i < ids.length && !stop.current; i++) {
      try {
        const r = await fetch("/api/site-answers", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "prepare", id: ids[i] }) });
        const j = await r.json();
        if (j.usage) onUsage(j.usage as Usage);
        if (j.site) onChange(ids[i], j.site as SiteAnswer); else failed++;
      } catch { failed++; }
      setRun({ done: i + 1, total: ids.length, failed });
    }
    setRun((x) => (x ? { ...x, total: x.done } : x));
  };
  const running = !!run && run.done < run.total;
  const count = (k: Filter) => (rows || []).filter((r) => k === "all" || stateOf(r) === k).length;
  const list = (rows || []).filter((r) => f === "all" || stateOf(r) === f);
  const tabCls = (on: boolean) => "min-h-[48px] px-4 rounded-xl border-2 text-sm font-bold " + (on ? "bg-ink-900 text-white border-ink-900" : "bg-white text-ink-900 border-slate-300 hover:border-ink-900");
  return (
    <div className="space-y-4">
      <H1 sub={tr("כל תשובה של Silitex מהדסק מחכה כאן. שום דבר לא עולה לאתר בלי הלחיצה שלך — בלי מחירים, שמות לקוחות, מספרי פרויקט או מזון.")}>🌐 {tr("פרסום לאתר")}</H1>
      <div className="flex flex-wrap gap-2">{FILTERS.map((k) => (<button key={k} type="button" className={tabCls(f === k)} aria-pressed={f === k} onClick={() => setF(k)}>{tr(LABEL[k])} · <span dir="ltr">{count(k)}</span></button>))}</div>
      {rows && (todo.length > 0 || run) && <Card className="flex flex-wrap items-center gap-3">
        {!running && todo.length > 0 && <button type="button" className={btnPrimary} onClick={prepareAll}>✨ {tr("הכן את כולן")} (<span dir="ltr">{todo.length}</span>)</button>}
        {running && <button type="button" className={btnGhost} onClick={() => { stop.current = true; }}>⏹ {tr("עצור")}</button>}
        {run && <span className="text-sm" dir="ltr">{running ? "⏳" : "✓"} {run.done} / {run.total}{run.failed > 0 ? " · ⚠ " + run.failed : ""}</span>}
        <span className="text-xs text-slate-500">{tr("מכין טיוטות בלבד — הפרסום נשאר בלחיצה שלך על כל תשובה.")}</span>
      </Card>}
      {(lastUsage || running) && <TokenMeter usage={lastUsage} sessionTokens={session.tokens} sessionCost={session.cost} busy={running} />}
      {err && <Card className="text-sm text-red-700">⚠ {err}</Card>}
      {!rows && !err && <Card className="text-sm text-slate-500">⏳</Card>}
      {rows && !list.length && <Card className="text-sm text-slate-500">—</Card>}
      {list.map((r) => (<PublishCard key={r.id} row={r} session={session} onUsage={onUsage} onChange={onChange} onArticle={onArticle} />))}
    </div>
  );
}
