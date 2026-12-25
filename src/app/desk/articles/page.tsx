"use client";
// page.tsx (src/app/desk/articles/page.tsx) · updated 25.12.2026 17:50 (Asia/Jerusalem) — v1.95.0 🤝 share an article with the colleague · updated 08.12.2026 10:20 (Asia/Jerusalem) — v1.37.0 items "For Federica / Eleonora / both": own items on top, the rest folded; morning mail split by person + articles · updated 08.12.2026 09:20 (Asia/Jerusalem) — v1.35.0 partner side in EN / IT / RU, never Hebrew · updated 07.12.2026 11:45 (Asia/Jerusalem) — v1.34.0 FedTabs on top · updated 07.12.2026 10:55 (Asia/Jerusalem) — v1.33.2 owner preview: button to add a new article (/mydesk?tab=a) · created 07.12.2026 10:15 — v1.33.0 📰 VERIFIED ARTICLES — Federica's side (English): the industry articles Avshi sent for review; open one to tick, correct, add Silitex products and approve. The owner sees the same page as a read-only preview.
import FedTabs from "@/components/desk/FedTabs";
import { useLang } from "@/i18n";
import { useEffect, useState } from "react";
import Link from "next/link";
import ShareBox from "@/components/desk/ShareBox";
import ArticleReview from "@/components/desk/ArticleReview";
import { stamp, seesIt, soloOf } from "@/lib/desk-types";
import { ticked, type Article } from "@/lib/article-types";
export default function DeskArticles() {
  const { t: tr } = useLang();
  const [items, setItems] = useState<Article[] | null>(null); const [ro, setRo] = useState(false); const [open, setOpen] = useState(""); const [err, setErr] = useState(""); const [who, setWho] = useState(""); const [oth, setOth] = useState(false);
  useEffect(() => { fetch("/api/desk/articles").then((r) => r.json()).then((j) => { setItems(((j.items || []) as Article[]).filter((a) => a.status !== "draft")); setRo(!j.partner); setWho(j.partner || ""); }).catch(() => setErr("The list could not be loaded. Please refresh.")); }, []);
  const cur = (items || []).find((a) => a.id === open);
  if (cur) return <div dir="ltr" className="text-left max-w-6xl"><ArticleReview key={cur.id} a={cur} ro={ro} onBack={() => setOpen("")} onSaved={(n) => setItems((x) => (x || []).map((y) => (y.id === n.id ? n : y)))} /></div>;
  const sentAll = (items || []).filter((a) => a.status === "sent"); const wait = sentAll.filter((a) => seesIt(a, who)); const others = sentAll.filter((a) => !seesIt(a, who)); const other = who.toLowerCase() === "eleonora" ? "Federica" : "Eleonora"; const done = (items || []).filter((a) => a.status === "approved");
  const share = (id: string) => async (on: boolean, note: string): Promise<string> => { try { const r = await fetch("/api/desk/articles", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, share: on, note }) }); const j = await r.json(); if (!r.ok || !j.item) return j.error || "not saved"; setItems((x) => (x || []).map((y) => (y.id === id ? j.item as Article : y))); return ""; } catch { return "not saved"; } };
  const card = (a: Article) => (<div key={a.id} className="space-y-1.5">
    <button type="button" className={"w-full text-left rounded-2xl bg-white p-4 border-2 hover:bg-amber-50 " + (a.status === "approved" ? "border-emerald-400" : "border-amber-400")} onClick={() => setOpen(a.id)}>
      <div className="flex flex-wrap items-center gap-2"><span className={"px-2.5 py-1 rounded-full text-xs font-bold " + (a.status === "approved" ? "bg-emerald-700 text-white" : "bg-amber-400 text-ink-900")}>{tr(a.status === "approved" ? "REVIEWED" : ticked(a) ? "IN PROGRESS" : "NEW")}</span>{a.industry && <span className="px-2.5 py-1 rounded-full text-xs border bg-white">{tr(a.industry)}</span>}<span className="px-2.5 py-1 rounded-full text-xs border bg-white font-semibold">{tr("For")} {a.who}</span><span className="ms-auto text-[11px] font-mono text-slate-500">🕓 {tr("sent")} {stamp(a.sent_at)}{a.approved_at && " · " + tr("approved") + " " + stamp(a.approved_at)}</span></div>
      <div className="text-lg font-extrabold mt-2">{a.title}</div>
      <div className="text-sm text-slate-500">{ticked(a)} / {a.sections.length} {tr("sections ticked")} · {a.review.products.length} {tr("products")} →</div>
    </button>
    {a.status === "sent" && <ShareBox solo={soloOf(a.who)} me={who} share={a.share} onSend={share(a.id)} />}
  </div>);
  return (
    <div dir="ltr" className="space-y-4 text-left max-w-4xl">
      <div><FedTabs on="a" /><h1 className="text-3xl font-extrabold text-ink-900">{tr("Articles for your review")}</h1>
        <p className="text-slate-600">{tr("Avshi writes one technical article per industry for Israeli customers. Your review turns it from an AI text into an article \"Technically reviewed by Silitex\", with the right Silitex products and data sheets.")}</p></div>
      {ro && <div className="rounded-xl border-2 border-amber-400 bg-amber-50 px-4 py-3 text-sm flex flex-wrap items-center gap-3"><span className="flex-1"><b>Owner preview.</b> This is Federica&apos;s list. Open an article to try her screen. New articles are added on your own Desk.</span><Link href="/mydesk?tab=a" className="min-h-[44px] px-4 inline-flex items-center rounded-xl bg-brand-500 text-white font-bold">＋ Add a new article</Link></div>}
      {err && <div className="text-red-700">{tr(err)}</div>}
      {items && !wait.length && !done.length && <div className="rounded-2xl border bg-white p-5 text-lg">{tr("No articles waiting. Thank you.")}</div>}
      {wait.length > 0 && <><h2 className="text-xl font-bold">{tr("Waiting for you")} ({wait.length})</h2><div className="space-y-2.5">{wait.map(card)}</div></>}
      {others.length > 0 && <button type="button" className="w-full text-left rounded-xl border bg-white px-4 py-3 min-h-[48px] text-[15px] font-semibold text-slate-700" aria-expanded={oth} onClick={() => setOth(!oth)}>{tr("For")} {other} · {others.length} {oth ? "▲" : "▼"} <span className="font-normal text-slate-500">— {tr("not for you; open only if you want to help")}</span></button>}
      {oth && <div className="space-y-2.5">{others.map(card)}</div>}
      {done.length > 0 && <><h2 className="text-xl font-bold pt-2">{tr("Reviewed")} ({done.length})</h2><div className="space-y-2.5">{done.map(card)}</div></>}
    </div>
  );
}
