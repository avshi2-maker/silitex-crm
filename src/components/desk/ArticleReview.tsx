"use client";
// ArticleReview.tsx (src/components/desk/ArticleReview.tsx) · updated 11.12.2026 11:40 (Asia/Jerusalem) — v1.53.2 file links open through fileHref (PDF 401 fix) · updated 08.12.2026 09:20 (Asia/Jerusalem) — v1.35.0 partner side in EN / IT / RU, never Hebrew · updated 07.12.2026 10:40 (Asia/Jerusalem) — v1.33.1 owner preview is a working try-out (nothing saved) · created 07.12.2026 10:15 — v1.33.0 📰 ONE ARTICLE — Federica's review (English): tick each section (Correct / Needs a fix / Remove) with a correction box · Silitex products that fit (we make it / we can source it / not available, price guide for Avshi only, dosage tip, TDS / SDS upload straight to Cloudinary) · visible "Save and continue later" and "Approve: reviewed by Silitex" buttons. `ro` = owner preview / approved (read-only).
import { fileHref } from "@/lib/desk-types";
import { useState } from "react";
import { uploadDeskFile } from "./upload";
import SecText from "./SecText";
import { useLang } from "@/i18n";
import { stamp } from "@/lib/desk-types";
import type { Article, ArtProduct, ArtReview, SecMark } from "@/lib/article-types";
const B = "min-h-[44px] px-3.5 rounded-xl text-sm font-semibold border ";
const on = (a: boolean, c: string) => B + (a ? c + " text-white border-transparent" : "bg-white border-ink-900");
const MARKS: { k: SecMark; t: string; c: string }[] = [{ k: "ok", t: "✓ Correct", c: "bg-emerald-800" }, { k: "fix", t: "✏ Needs a fix", c: "bg-amber-700" }, { k: "remove", t: "✗ Remove", c: "bg-slate-700" }];
const FITS: { k: ArtProduct["fit"]; t: string; c: string }[] = [{ k: "yes", t: "✓ We make it", c: "bg-emerald-800" }, { k: "source", t: "We can source it", c: "bg-amber-700" }, { k: "no", t: "Not available", c: "bg-slate-700" }];
const inp = "w-full border rounded-lg px-3 py-2.5 text-[15px] bg-white";
export default function ArticleReview({ a, ro, onSaved, onBack }: { a: Article; ro: boolean; onSaved: (a: Article) => void; onBack: () => void }) {
  const { t: tr } = useLang();
  const [rv, setRv] = useState<ArtReview>(a.review); const [st, setSt] = useState<"" | "busy" | "saved" | "approved">(""); const [err, setErr] = useState(""); const [up, setUp] = useState(-1);
  const lock = a.status === "approved"; // owner preview (ro): every control works so Avshi can try it, but nothing is saved or uploaded
  const sec = (i: number) => rv.sections[String(i)] || { mark: "" as SecMark, remark: "" };
  const setSec = (i: number, p: Partial<{ mark: SecMark; remark: string }>) => { setRv((r) => ({ ...r, sections: { ...r.sections, [String(i)]: { ...sec(i), ...p } } })); setSt(""); };
  const setProd = (k: number, p: Partial<ArtProduct>) => { setRv((r) => ({ ...r, products: r.products.map((x, n) => (n === k ? { ...x, ...p } : x)) })); setSt(""); };
  const addProd = () => setRv((r) => ({ ...r, products: [...r.products, { name: "", fit: "", price: "", dosage: "", files: [] }] }));
  const done = a.sections.filter((s) => sec(s.i).mark).length; const all = done === a.sections.length;
  const attach = async (k: number, f: File | undefined) => { if (!f) return; setUp(k); setErr(""); try { const u = await uploadDeskFile(a.id, f); setRv((r) => ({ ...r, products: r.products.map((x, n) => (n === k ? { ...x, files: [...x.files, u] } : x)) })); setSt(""); } catch (e: unknown) { setErr(e instanceof Error ? e.message : "Upload failed"); } finally { setUp(-1); } };
  const save = async (approve: boolean) => { setSt("busy"); setErr(""); try { const r = await fetch("/api/desk/articles", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: a.id, review: rv, approve }) }); const j = await r.json(); if (!r.ok || !j.item) throw new Error(j.error || "Not saved"); setRv(j.item.review); onSaved(j.item); setSt(approve ? "approved" : "saved"); } catch (e: unknown) { setErr(e instanceof Error ? e.message : "Not saved"); setSt(""); } };
  return (
    <div className="space-y-4">
      <div><button type="button" className="text-sm underline text-slate-600" onClick={onBack}>← {tr("All articles")}</button>
        <h1 className="text-3xl font-extrabold text-ink-900">{a.title}</h1>
        <p className="text-slate-600">{a.industry && tr("Industry") + ": " + tr(a.industry) + " · "}{tr("sent by Avshi on")} {stamp(a.sent_at)}{a.status === "approved" && " · " + tr("approved") + ": " + (a.by || "Silitex") + ", " + stamp(a.approved_at)}</p></div>
      {a.status === "approved" ? <div className="rounded-2xl bg-emerald-800 text-white px-5 py-4 text-[15px] font-semibold">🏅 {tr("Technically reviewed by Silitex. Thank you — this article is closed.")}</div>
        : <div className="rounded-2xl bg-ink-900 text-white px-5 py-4 text-[15px]"><b className="text-amber-300">{tr("Please review at your own pace.")}</b> {tr("Tick each section, name the Silitex products that fit, add a price guide and the data sheets. You can save and come back later. When you approve, the article goes out as \"Technically reviewed by Silitex\".")}</div>}
      {ro && a.status !== "approved" && <div className="rounded-xl border-2 border-amber-400 bg-amber-50 px-4 py-3 text-sm"><b>Owner preview — try it.</b> This is exactly what Federica sees. Press the buttons, type a correction, add a product: it all works here, but nothing is saved and she does not see your test.</div>}
      <div className="flex flex-wrap gap-2 text-sm"><span className="px-3.5 py-2 rounded-full bg-ink-900 text-white font-semibold">{tr("Sections")} · {done} / {a.sections.length} {tr("ticked")}</span><span className="px-3.5 py-2 rounded-full border bg-white">{tr("Products")} · {rv.products.filter((p) => p.name.trim()).length}</span>{a.saved_at && <span className="px-3.5 py-2 rounded-full border bg-white">{tr("Last saved")} {stamp(a.saved_at)}</span>}</div>
      <div className="grid gap-5 items-start lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="space-y-2.5"><div className="text-lg font-extrabold">1 · {tr("The text")}</div>
          {a.sections.map((s) => { const m = sec(s.i); return (
            <div key={s.i} className={"rounded-2xl bg-white p-4 space-y-2.5 border-2 " + (m.mark ? "border-slate-200" : "border-amber-400")}>
              <div className="text-xs font-semibold text-slate-500">{tr("SECTION")} {s.i} · {s.title}</div>
              <SecText text={s.text} off={m.mark === "remove"} />
              <div className="flex flex-wrap gap-1.5">{MARKS.map((x) => <button key={x.k} type="button" disabled={lock} aria-pressed={m.mark === x.k} className={on(m.mark === x.k, x.c)} onClick={() => setSec(s.i, { mark: m.mark === x.k ? "" : x.k })}>{tr(x.t)}</button>)}</div>
              {(m.mark === "fix" || m.remark || !lock) && <textarea className={inp} rows={m.mark === "fix" ? 3 : 1} disabled={lock} aria-label={tr("SECTION") + " " + s.i} placeholder={tr(m.mark === "fix" ? "What should it say?" : "Optional remark")} value={m.remark} onChange={(e) => setSec(s.i, { remark: e.target.value })} />}
            </div>); })}
        </div>
        <div className="space-y-2.5"><div className="text-lg font-extrabold">2 · {tr("Silitex products for this article")}</div>
          <div className="text-sm text-slate-500">{tr("Add every Silitex product that fits this application. Nothing is shown as a Silitex product unless you add it here.")}</div>
          {rv.products.map((p, k) => (
            <div key={k} className="rounded-2xl bg-white border p-4 space-y-2.5">
              <div className="flex gap-2"><input className={inp + " font-bold"} disabled={lock} aria-label={tr("Silitex product name / code")} placeholder={tr("Silitex product name / code")} value={p.name} onChange={(e) => setProd(k, { name: e.target.value })} />{!lock && <button type="button" className={B + "bg-white border-slate-300"} aria-label={tr("Remove this product")} onClick={() => { setRv((r) => ({ ...r, products: r.products.filter((_, n) => n !== k) })); setSt(""); }}>✕</button>}</div>
              <div className="flex flex-wrap gap-1.5">{FITS.map((x) => <button key={x.k} type="button" disabled={lock} aria-pressed={p.fit === x.k} className={on(p.fit === x.k, x.c)} onClick={() => setProd(k, { fit: p.fit === x.k ? "" : x.k })}>{tr(x.t)}</button>)}</div>
              <div className="grid gap-2 sm:grid-cols-2">
                <label className="text-[13px] text-slate-600">{tr("Price guide, EUR/kg (Avshi only)")}<input className={inp + " mt-1"} disabled={lock} placeholder={tr("e.g. per 25 kg / 200 kg")} value={p.price} onChange={(e) => setProd(k, { price: e.target.value })} /></label>
                <label className="text-[13px] text-slate-600">{tr("Dosage or tip for this use")}<input className={inp + " mt-1"} disabled={lock} placeholder={tr("Optional")} value={p.dosage} onChange={(e) => setProd(k, { dosage: e.target.value })} /></label>
              </div>
              {p.files.length > 0 && <div className="flex flex-wrap gap-2">{p.files.map((f) => <a key={f.url} href={fileHref(f.url)} target="_blank" rel="noopener" className="text-sm underline text-brand-700">📎 {f.name}</a>)}</div>}
              {!lock && ro && <div className="text-[13px] text-slate-500">📎 Attach TDS / SDS — Federica uploads the data sheet here (switched off in preview).</div>}
              {!lock && !ro && <label className={B + "bg-white border-dashed border-ink-900 flex items-center cursor-pointer"}>{up === k ? tr("Uploading…") : tr("📎 Attach TDS / SDS")}<input type="file" className="hidden" disabled={up >= 0} onChange={(e) => { attach(k, e.target.files?.[0]); e.target.value = ""; }} /></label>}
            </div>))}
          {!lock && <button type="button" className="w-full min-h-[48px] rounded-xl border border-dashed border-ink-900 bg-white text-[15px] font-semibold" onClick={addProd}>+ {tr("Add a Silitex product")}</button>}
          <label className="block text-[13px] text-slate-600">{tr("General note for Avshi")}<textarea className={inp + " mt-1"} rows={2} disabled={lock} placeholder={tr("Optional")} value={rv.note} onChange={(e) => { setRv((r) => ({ ...r, note: e.target.value })); setSt(""); }} /></label>
          <div className="rounded-2xl bg-white border p-4 text-sm text-slate-600"><b className="text-ink-900">{tr("Who sees what.")}</b> {tr("Prices stay with Avshi and are never published. Product names, your corrections and the data sheets go into the article and the knowledge base.")}</div>
        </div>
      </div>
      {!lock && (
        <div className="flex flex-wrap items-center gap-3 sticky bottom-0 bg-slate-100/95 border-t py-3">
          {ro && <span className="text-sm font-semibold text-amber-800">Preview: the two buttons below are switched off for you.</span>}
          <button type="button" className="min-h-[48px] px-5 rounded-xl border border-ink-900 bg-white text-base font-semibold disabled:opacity-40" disabled={ro || st === "busy"} onClick={() => save(false)}>{st === "busy" ? tr("Saving…") : tr("Save and continue later")}</button>
          <button type="button" className="min-h-[48px] px-6 rounded-xl bg-brand-500 text-white text-base font-extrabold disabled:opacity-40" disabled={ro || st === "busy" || !all} onClick={() => save(true)}>{tr("Approve: reviewed by Silitex")}</button>
          {!all && <span className="text-sm text-slate-500">{tr("Approve opens when every section is ticked.")} ({a.sections.length - done})</span>}
          {st === "saved" && <span className="text-sm text-emerald-700 font-semibold">{tr("✓ Saved. You can close the page and continue later.")}</span>}
          {err && <span className="text-sm text-red-700">⚠ {err}</span>}
        </div>)}
    </div>
  );
}
