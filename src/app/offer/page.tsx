"use client";
// page.tsx (src/app/offer/page.tsx) · updated 11.12.2026 12:40 (Asia/Jerusalem) — v1.55.0 follow-up date next to Mark as sent → Hub task; green 'sent' banner · updated 11.12.2026 12:20 (Asia/Jerusalem) — v1.54.1 a new offer for a project starts with the price-list product whose PO reference is that project · updated 11.12.2026 12:25 (Asia/Jerusalem) — v1.54.2 annex pre-filled from the price list · created 11.12.2026 12:10 (Asia/Jerusalem) — v1.54.0 📄 OFFICIAL PRICE OFFER builder (owner only): /offer?project=SPR-0003 (new, prefilled from the project's customer) or &id=Q-… (edit). Left: settings; right: live A4 preview. 💾 Save · 🖨 Print / PDF (clean page /offer/<id>/print) · ✓ Mark as sent (project gets quote no. + date) · export bar. Model: EXW Silitex plant, customer's forwarder, customer pays Silitex, Sapirim commission credited.
import { useEffect, useState } from "react";
import Link from "next/link";
import { H1, Card, btnPrimary, btnGhost } from "@/components/ui";
import ExportBar from "@/components/ExportBar";
import OfferForm from "@/components/offer/OfferForm";
import OfferDoc from "@/components/offer/OfferDoc";
import { emptyLine } from "@/components/offer/OfferLines";
import { useStore } from "@/lib/store";
import { useProjects } from "@/lib/use-projects";
import { PAYMENT_DEFAULT, INCOTERM, addDaysIso, dmy, eur, offerTotal, offerText, annexFrom, type Offer, type OfferLine } from "@/lib/offer";
/** the price-list product whose PO reference names this project (e.g. #SPR-0003) → first offer line, pre-filled */
async function priceFor(project: string): Promise<OfferLine | null> {
  if (!project) return null;
  try { const j = await (await fetch("/api/pricelist", { cache: "no-store" })).json(); const r = ((j.rows || []) as { product: string; code: string; inci?: string; po_ref?: string; packs: { label: string; kg: number; eur_kg: number }[] }[]).find((x) => (x.po_ref || "").toUpperCase().includes(project));
    const p = r?.packs.find((x) => x.eur_kg > 0); return r && p ? { product: r.product, code: r.code, inci: r.inci || "", pack: p.label, packKg: p.kg || 25, packs: 1, silitexEurKg: p.eur_kg, commissionEurKg: 0 } : null; } catch { return null; }
}
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jerusalem" }).format(new Date());
export default function OfferPage() {
  const [q, setQ] = useState<{ project: string; id: string } | null>(null);
  useEffect(() => { const s = new URLSearchParams(window.location.search); setQ({ project: (s.get("project") || "").toUpperCase(), id: s.get("id") || "" }); }, []);
  return q ? <Builder project={q.project} id={q.id} /> : null;
}
function Builder({ project, id }: { project: string; id: string }) {
  const { state, ready } = useStore(); const { list, patch } = useProjects(project ? { id: project } : { lite: true });
  const [o, setO] = useState<Offer | null>(null); const [saved, setSaved] = useState<Offer[]>([]); const [terms, setTerms] = useState<string[]>([]); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false); const [fu, setFu] = useState("");
  const p = (list || []).find((x) => x.id === project);
  useEffect(() => {
    if (!ready || (project && list === null)) return;
    fetch("/api/offers" + (project ? "?project=" + encodeURIComponent(project) : ""), { cache: "no-store" }).then((r) => r.json()).then(async (j) => {
      const offers = (j.offers || []) as Offer[]; setSaved(offers); setTerms(j.terms || []);
      const have = id && offers.find((x) => x.id === id); if (have) { setO(have); return; }
      const lead = state.leads.find((l) => l.id === p?.lead_id); const d = today(); const pr = await priceFor(project); const rows = pr ? ((await (await fetch("/api/pricelist", { cache: "no-store" })).json().catch(() => ({}))).rows || []) : []; const ax = pr ? annexFrom([pr], rows) : { tds: "", msds: "" };
      setO({ id: project ? "Q-" + project + "-v" + (offers.length + 1) : "Q-" + d.replace(/-/g, "") + "-" + Date.now().toString(36).slice(-3).toUpperCase(), project_id: project, lead_id: p?.lead_id || "", date: d, valid_until: addDaysIso(d, 14), subject_to_stock: true,
        customer: { company: lead?.name || p?.lead_name || "", contact: lead?.contact_name || "", email: lead?.contact_email || "", phone: lead?.contact_phone || "" },
        lines: [pr || emptyLine()], incoterm: INCOTERM, delivery_days: 5, payment: PAYMENT_DEFAULT[0], notes: "", annex: { tds: ax.tds, msds: ax.msds, instructions: "" }, status: "draft", sent_at: null });
    }).catch(() => setMsg("⚠ Offers could not be loaded"));
  }, [ready, list === null]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!o) return <div className="text-sm text-slate-500">⏳ Loading…</div>;
  const set = (x: Partial<Offer>) => setO({ ...o, ...x });
  const save = async (next: Offer = o): Promise<boolean> => { setBusy(true); setMsg(""); try { const r = await fetch("/api/offers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "save", offer: next }) }); const j = await r.json(); if (!r.ok) throw new Error(j.error || "not saved"); setO(next); setSaved((s) => [next, ...s.filter((x) => x.id !== next.id)]); setMsg("✓ Saved " + next.id); return true; } catch (e) { setMsg("⚠ " + (e instanceof Error ? e.message : "error")); return false; } finally { setBusy(false); } };
  const print = async () => { const w = window.open("", "_blank"); if (await save()) { if (w) w.location.href = "/offer/" + encodeURIComponent(o.id) + "/print"; } else w?.close(); };
  const follow = fu || o.follow_up || addDaysIso(today(), 3);
  const sent = async () => { setBusy(true); setMsg(""); try { const r = await fetch("/api/offers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "sent", offer: o, follow_up: follow }) }); const j = await r.json(); if (!r.ok) throw new Error(j.error || "not saved"); setO(j.offer); setSaved((s) => [j.offer, ...s.filter((x) => x.id !== o.id)]); if (project) await patch(project, { quote_ref: o.id, quote_at: o.date }).catch(() => {}); setMsg("✓ Sent · 🔔 follow-up " + dmy(follow) + (j.hub ? " — task in Sapirim Hub" : " — ⚠ Hub task not created")); } catch (e) { setMsg("⚠ " + (e instanceof Error ? e.message : "error")); } finally { setBusy(false); } };
  const onTerm = async (t: string) => { const r = await fetch("/api/offers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "term", text: t }) }); if (r.ok) { setTerms((x) => [...x, t]); return true; } setMsg("⚠ Term not saved"); return false; };
  const ok = o.lines.every((l) => l.product.trim() && l.packs > 0 && l.silitexEurKg + l.commissionEurKg > 0);
  return (
    <div className="space-y-4" dir="ltr">
      <div className="flex flex-wrap items-center gap-3">{project && <Link href={"/projects/" + project} className="text-sm underline text-slate-500">← #{project}</Link>}<div className="flex-1"><H1 sub={"EXW Silitex plant · customer's own forwarder · " + (o.status === "sent" ? "sent " + dmy((o.sent_at || "").slice(0, 10)) : "draft")}>📄 Price offer <span className="font-mono">{o.id}</span></H1></div></div>
      <div className="flex flex-wrap items-center gap-2 sticky top-0 z-10 bg-slate-50/95 py-2">
        <button type="button" className={btnPrimary} disabled={busy} onClick={() => save()}>💾 Save</button>
        <button type="button" className={btnGhost} disabled={busy || !ok} onClick={print}>🖨 Print / PDF</button>
        <label className="text-xs text-slate-500 flex items-center gap-1">🔔 Follow-up<input type="date" className="border rounded-lg px-2 py-1 text-sm" value={follow} onChange={(e) => setFu(e.target.value)} /></label>
        <button type="button" className={btnGhost} disabled={busy || !ok} onClick={sent}>{o.status === "sent" ? "✓ Update sent + follow-up" : "✓ Mark as sent + follow-up in the Hub"}</button>
        <span className="text-sm text-slate-600">Total {eur(offerTotal(o))}</span>{!ok && <span className="text-xs text-amber-700">Each line needs a product, packs and a price.</span>}{msg && <span className="text-sm">{msg}</span>}
      </div>
      {o.status === "sent" && <div className="rounded-xl border-2 border-emerald-400 bg-emerald-50 px-4 py-2 text-sm font-semibold">✓ Sent to the customer on {dmy((o.sent_at || "").slice(0, 10))}{o.follow_up ? " · 🔔 follow-up " + dmy(o.follow_up) + " (task in Sapirim Hub → My day)" : ""}</div>}
      <div className="grid xl:grid-cols-2 gap-4 items-start">
        <OfferForm o={o} set={set} terms={terms} onTerm={onTerm} />
        <div className="xl:sticky xl:top-16 space-y-2"><div className="text-xs text-slate-500">Preview — what the customer gets (the 🔒 internal figures never appear)</div><div className="rounded-xl border shadow-sm overflow-hidden"><OfferDoc o={o} /></div>
          <ExportBar title={"Price offer " + o.id} text={offerText(o)} filename={o.id} /></div>
      </div>
      {saved.length > 0 && <Card className="space-y-1"><b>Offers{project ? " in #" + project : ""}</b>{saved.map((s) => <div key={s.id} className="text-sm flex gap-3"><a className="font-mono underline" href={"/offer?project=" + (s.project_id || "") + "&id=" + encodeURIComponent(s.id)}>{s.id}</a><span>{dmy(s.date)}</span><span>{eur(offerTotal(s))}</span><span className={s.status === "sent" ? "text-emerald-700" : "text-slate-500"}>{s.status === "sent" ? "✓ sent " + dmy((s.sent_at || "").slice(0, 10)) : "draft"}</span>{s.follow_up && <span className="text-amber-800">🔔 {dmy(s.follow_up)}</span>}</div>)}</Card>}
    </div>
  );
}
