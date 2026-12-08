"use client";
// OwnerArticles.tsx (src/components/desk/OwnerArticles.tsx) · updated 08.12.2026 10:20 (Asia/Jerusalem) — v1.37.0 items "For Federica / Eleonora / both": own items on top, the rest folded; morning mail split by person + articles · updated 08.12.2026 09:30 (Asia/Jerusalem) — v1.36.0 owner side in IT / RU + delete an article (backup kept) · updated 07.12.2026 11:10 (Asia/Jerusalem) — v1.33.3 clear action box right under the title: industry + Save draft + Send, with a red not-saved-yet line · 07.12.2026 10:40 — v1.33.1 + re-split button, try-out link · created 07.12.2026 10:15 — v1.33.0 📰 מאמרים מאומתים — Avshi's side: paste / load an ENGLISH article (no translation step), pick the industry, see how it splits into sections (drop the ones Federica should not get), send. List of articles with Federica's progress, her marks, corrections, products, price guide (owner only) and data sheets; take back while not approved; export bar with the verified text (never includes prices).
import { useEffect, useState } from "react";
import Link from "next/link";
import ExportBar from "@/components/ExportBar";
import { Card, inputCls, btnGhost, btnPrimary } from "@/components/ui";
import { useLang } from "@/i18n";
import { stamp } from "@/lib/desk-types";
import { IND_HE } from "@/lib/focus-types";
import { splitArticle, ticked, verifiedText, type Article, type ArtSection } from "@/lib/article-types";
const MARK: Record<string, string> = { ok: "✓", fix: "✏", remove: "✗" };
function One({ a, onChange, onDelete }: { a: Article; onChange: (a: Article) => void; onDelete: (id: string) => void }) {
  const { t: tr } = useLang(); const [open, setOpen] = useState(false); const [busy, setBusy] = useState(false); const [ask, setAsk] = useState(false); const [dmsg, setDmsg] = useState("");
  const del = async () => { if (!ask) { setAsk(true); setDmsg(""); return; } setBusy(true); try { const r = await fetch("/api/desk/articles", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: a.id, del: true }) }); if (r.ok) onDelete(a.id); else setDmsg(tr("לא נמחק — מאמר שפדריקה כבר עבדה עליו לא נמחק מכאן")); } catch { setDmsg(tr("לא נמחק — מאמר שפדריקה כבר עבדה עליו לא נמחק מכאן")); } finally { setBusy(false); setAsk(false); } };
  const act = async (body: { send?: boolean; resplit?: boolean; who?: string }) => { setBusy(true); try { const r = await fetch("/api/desk/articles", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: a.id, ...body }) }); const j = await r.json(); if (r.ok && j.item) onChange(j.item); } finally { setBusy(false); } };
  const tone = a.status === "approved" ? "border-emerald-400 bg-emerald-50/40" : a.status === "sent" ? "border-amber-500 bg-amber-50" : "border-slate-300 bg-white";
  const label = a.status === "approved" ? tr("מאומת ע״י Silitex") : a.status === "sent" ? tr("אצל פדריקה") : tr("טיוטה — לא נשלח");
  return (
    <div className={"rounded-xl border-2 p-3 space-y-2 " + tone}>
      <div className="flex flex-wrap items-center gap-2 text-xs"><span className={"px-2 py-0.5 rounded-full font-bold " + (a.status === "approved" ? "bg-emerald-700 text-white" : a.status === "sent" ? "bg-amber-500 text-ink-900" : "bg-slate-200 text-slate-700")}>{label}</span>{a.industry && <span className="px-2 py-0.5 rounded-full border bg-white" dir="ltr">{tr(a.industry)}</span>}<span className="font-mono text-slate-500" dir="ltr">🕓 {a.sent_at ? tr("sent") + " " + stamp(a.sent_at) : tr("added") + " " + stamp(a.created_at)}{a.saved_at && " · " + (a.by || "Silitex") + " · " + tr("Last saved") + " " + stamp(a.saved_at)}{a.approved_at && " · " + tr("approved") + " " + stamp(a.approved_at)}</span></div>
      <button type="button" className="text-start font-bold text-lg w-full" dir="ltr" onClick={() => setOpen(!open)} aria-expanded={open}>{a.title} {open ? "▲" : "▼"}</button>
      {a.sections.length < 3 && a.status !== "approved" && <div className="text-sm text-red-700">⚠ {tr("המאמר נשמר כחלק אחד — פדריקה תצטרך לסמן הכול בבת אחת. לחצו ״חלק מחדש״.")}</div>}
      <div className="text-sm text-slate-600">{ticked(a)} / {a.sections.length} {tr("חלקים סומנו")} · {a.review.products.length} {tr("מוצרים")}</div>
      {open && (
        <div className="space-y-2" dir="ltr">
          {a.sections.map((s) => { const m = a.review.sections[String(s.i)]; return <div key={s.i} className="text-left text-sm bg-white border rounded-lg p-2"><b>{MARK[m?.mark || ""] || "·"} {s.i}. {s.title}</b>{m?.remark && <div className="mt-1 text-slate-700 border-l-4 border-amber-600 pl-2 whitespace-pre-wrap">🇮🇹 {m.remark}</div>}</div>; })}
          {a.review.products.map((p, k) => <div key={k} className="text-left text-sm bg-white border rounded-lg p-2"><b>🧪 {p.name}</b> · {p.fit === "yes" ? "Silitex makes it" : p.fit === "source" ? "sourced via Silitex" : p.fit === "no" ? "not available" : "not marked"}{p.dosage && " · " + p.dosage}{p.price && <span className="font-bold"> · 💶 {p.price}</span>}{p.files.map((f) => <a key={f.url} href={f.url} target="_blank" rel="noopener" className="ml-2 underline text-brand-700">📎 {f.name}</a>)}</div>)}
          {a.review.note && <div className="text-left text-sm bg-white border rounded-lg p-2">🇮🇹 {a.review.note}</div>}
          {a.status === "approved" && <ExportBar title={a.title} text={verifiedText(a)} filename={"verified-article-" + a.id} />}
        </div>)}
      <div className="flex flex-wrap gap-2">
        {a.status === "sent" && <button type="button" className={btnGhost} disabled={busy} onClick={() => act({ send: false })}>{tr("החזר אליי (הסתר מפדריקה)")}</button>}
        {a.status === "draft" && <button type="button" className={btnPrimary} disabled={busy} onClick={() => act({ send: true })}>{tr("שלח לבדיקה של פדריקה")}</button>}
        {a.status !== "approved" && !a.saved_at && a.sections.length < 3 && <button type="button" className={btnPrimary} disabled={busy} onClick={() => act({ resplit: true })}>{tr("✂️ חלק מחדש לחלקים")}</button>}
        {a.status !== "draft" && <Link href="/desk/articles" className={btnGhost}>{tr("👁️ נסה את המסך של פדריקה")}</Link>}
        {a.status !== "approved" && <select disabled={busy} className={inputCls + " !w-56"} dir="ltr" value={a.who} onChange={(e) => act({ who: e.target.value })} aria-label={tr("למי המאמר")}><option value="Federica">{tr("עבור:")} Federica</option><option value="Eleonora">{tr("עבור:")} Eleonora</option><option value="Federica + Eleonora">{tr("עבור:")} Federica + Eleonora</option></select>}
        {a.status !== "approved" && !a.saved_at && <button type="button" className={btnGhost + " ms-auto " + (ask ? "!bg-red-700 !text-white !border-red-700" : "text-red-700")} disabled={busy} onClick={del} onBlur={() => setAsk(false)}>{ask ? tr("למחוק? לחצו שוב לאישור") : tr("🗑 מחק")}</button>}
        {dmsg && <div className="w-full text-sm text-red-700">⚠ {dmsg}</div>}
      </div>
    </div>
  );
}
export default function OwnerArticles() {
  const { t: tr } = useLang();
  const [items, setItems] = useState<Article[] | null>(null); const [raw, setRaw] = useState(""); const [ind, setInd] = useState(""); const [title, setTitle] = useState(""); const [secs, setSecs] = useState<ArtSection[]>([]); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState(""); const [who, setWho] = useState("Federica");
  useEffect(() => { fetch("/api/desk/articles").then((r) => r.json()).then((j) => setItems(j.items || [])).catch(() => setItems([])); }, []);
  const load = (text: string) => { setRaw(text); const s = splitArticle(text); setTitle(s.title); setSecs(s.sections); setMsg(""); };
  const file = async (f: File | undefined) => { if (!f) return; if (!/\.(txt|md|markdown)$/i.test(f.name)) { setMsg(tr("אפשר לטעון קובץ ‎.txt או ‎.md — מ-Word או PDF מעתיקים ומדביקים את הטקסט")); return; } load(await f.text()); };
  const send = async (draft: boolean) => { setBusy(true); setMsg(""); try { const r = await fetch("/api/desk/articles", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ create: { title, industry: ind, sections: secs, draft, who } }) }); const j = await r.json(); if (!r.ok || !j.item) throw new Error(j.error || ""); setItems((x) => [j.item, ...(x || [])]); setRaw(""); setSecs([]); setTitle(""); setMsg(draft ? tr("✓ נשמר כטיוטה — מופיע ברשימה למטה") : tr("✓ נשלח לדסק של פדריקה")); } catch { setMsg(tr("⚠ לא נשלח")); } finally { setBusy(false); } };
  const hasHe = /[֐-׿]/.test(raw);
  return (
    <div className="space-y-3">
      <Card className="space-y-2 border-2 border-ink-900">
        <h3 className="font-bold text-lg">📰 {tr("מאמר חדש לבדיקה של Silitex")}</h3>
        <p className="text-sm text-slate-600">{tr("הדביקו את המאמר באנגלית (או טענו קובץ טקסט). המערכת מחלקת אותו לחלקים לפי הכותרות. פדריקה מסמנת כל חלק, מתקנת, ומוסיפה מוצרי Silitex, מחיר הנחיה ודפי נתונים. המחיר נשאר אצלך בלבד.")}</p>
        <textarea className={inputCls} dir="ltr" rows={6} placeholder="Paste the English article here (headings with # / ## / ### become sections)" value={raw} onChange={(e) => load(e.target.value)} />
        <div className="flex flex-wrap items-center gap-2"><label className={btnGhost + " cursor-pointer"}>📎 {tr("טען קובץ ‎.txt / .md")}<input type="file" accept=".txt,.md,.markdown,text/plain" className="hidden" onChange={(e) => { file(e.target.files?.[0]); e.target.value = ""; }} /></label></div>
        {secs.length > 0 && (
          <div className="space-y-2">
            <input className={inputCls + " font-bold"} dir="ltr" aria-label={tr("כותרת המאמר")} value={title} onChange={(e) => setTitle(e.target.value)} />
            <div className="rounded-xl border-2 border-brand-500 bg-white p-3 space-y-2">
              <div className="flex flex-wrap items-center gap-2"><select className={inputCls + " !w-72"} dir="ltr" value={ind} onChange={(e) => setInd(e.target.value)} aria-label={tr("תעשייה")}><option value="">{tr("תעשייה (לבחור)")}</option>{Object.keys(IND_HE).sort().map((k) => <option key={k}>{k}</option>)}</select>
                <select className={inputCls + " !w-56"} dir="ltr" value={who} onChange={(e) => setWho(e.target.value)} aria-label={tr("למי המאמר")}><option value="Federica">{tr("עבור:")} Federica</option><option value="Eleonora">{tr("עבור:")} Eleonora</option><option value="Federica + Eleonora">{tr("עבור:")} Federica + Eleonora</option></select>
                <button type="button" className={btnGhost + " !text-base !px-5 !py-3 font-bold"} disabled={busy || !title.trim()} onClick={() => send(true)}>💾 {tr("שמור טיוטה")}</button>
                <button type="button" className={btnPrimary + " !text-base !px-5 !py-3 font-extrabold"} disabled={busy || hasHe || !title.trim() || !ind} onClick={() => send(false)}>{busy ? tr("שולח…") : tr("שלח לבדיקה של פדריקה")}</button>
              </div>
              {!ind && <div className="text-sm font-bold text-red-700">⚠ {tr("המאמר עוד לא נשמר. בחרו תעשייה ולחצו ״שלח״, או לחצו ״שמור טיוטה״.")}</div>}
              {ind && <div className="text-sm text-slate-600">{tr("המאמר עוד לא נשמר — לחצו על אחד הכפתורים.")}</div>}
              {hasHe && <div className="text-sm text-red-700">⚠ {tr("יש עברית בטקסט. פדריקה מקבלת את המאמר כמו שהוא, בלי תרגום — העלו גרסה באנגלית בלבד.")}</div>}
            </div>
            <div className="text-sm text-slate-600">{secs.length} {tr("חלקים. הסירו חלק שפדריקה לא צריכה לראות (למשל הערות פנימיות):")}</div>
            <ul className="divide-y border rounded-lg bg-white" dir="ltr">{secs.map((s, k) => <li key={k} className="flex items-start gap-2 p-2 text-sm text-left"><span className="flex-1"><b>{k + 1}. {s.title}</b><span className="block text-slate-500">{s.text.slice(0, 150)}{s.text.length > 150 ? "…" : ""}</span></span><button type="button" className={btnGhost} onClick={() => setSecs((x) => x.filter((_, n) => n !== k))}>✕ {tr("הסר")}</button></li>)}</ul>
          </div>)}
        {!secs.length && raw === "" && msg && <div className="text-sm font-bold text-emerald-700">{msg}</div>}
      </Card>
      {(items || []).map((a) => <One key={a.id} a={a} onChange={(n) => setItems((x) => (x || []).map((y) => (y.id === n.id ? n : y)))} onDelete={(id) => { setItems((x) => (x || []).filter((y) => y.id !== id)); setMsg(tr("המאמר נמחק (נשמר עותק גיבוי)")); }} />)}
      {items && !items.length && <Card className="text-sm text-slate-500">{tr("עוד לא נשלחו מאמרים.")}</Card>}
    </div>
  );
}
