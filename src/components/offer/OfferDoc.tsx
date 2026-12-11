"use client";
// OfferDoc.tsx (src/components/offer/OfferDoc.tsx) · updated 11.12.2026 12:20 (Asia/Jerusalem) — v1.54.1 INCI under the product name · created 11.12.2026 12:10 (Asia/Jerusalem) — v1.54.0 📄 the official price offer as the customer sees it (A4, English): Sapirim logo + licensed-dealer no. 052866969, offer no. / date / validity, customer, product table (price €/kg EXW = Silitex + commission, never split), EXW customer-forwarder terms, delivery after payment, payment terms, annex (TDS / MSDS / special instructions) on its own page. Used in the live preview and on /offer/<id>/print.
import { SELLER, SUPPLIER, EXW_TEXT, eur, dmy, lineKg, linePriceKg, lineTotal, offerTotal, type Offer } from "@/lib/offer";
const th = "border-b-2 border-slate-800 py-1.5 px-2 text-left text-[11px] uppercase tracking-wide";
const td = "border-b border-slate-200 py-1.5 px-2 align-top";
export default function OfferDoc({ o }: { o: Offer }) {
  const annex = !!(o.annex.tds || o.annex.msds || o.annex.instructions);
  return (
    <div dir="ltr" className="bg-white text-slate-900 text-[13px] leading-relaxed">
      <section className="p-8 print:p-0 min-h-[260mm] flex flex-col">
        <header className="flex items-start gap-4 border-b-2 border-slate-800 pb-3">
          <img src="/assets/share/sapirim-logo.png" alt="Sapirim" className="h-14 w-auto" />
          <div className="flex-1 text-right text-[11px] text-slate-600"><div className="font-bold text-slate-900 text-[13px]">{SELLER.name}</div><div>{SELLER.reg}</div><div>{SELLER.address}</div><div>{SELLER.contact}</div><div>{SELLER.web}</div></div>
        </header>
        <div className="flex flex-wrap items-end gap-4 mt-5">
          <h1 className="flex-1 text-2xl font-extrabold tracking-tight">PRICE OFFER</h1>
          <table className="text-[12px]"><tbody>
            <tr><td className="pr-3 text-slate-500">Offer no.</td><td className="font-mono font-bold">{o.id}</td></tr>
            <tr><td className="pr-3 text-slate-500">Date</td><td>{dmy(o.date)}</td></tr>
            <tr><td className="pr-3 text-slate-500">Valid until</td><td className="font-bold">{dmy(o.valid_until)}</td></tr>
          </tbody></table>
        </div>
        <div className="mt-4 rounded border border-slate-300 p-3"><div className="text-[11px] uppercase tracking-wide text-slate-500">To</div><div className="font-bold">{o.customer.company || "—"}</div>{o.customer.contact && <div>Attn. {o.customer.contact}</div>}<div className="text-slate-600">{[o.customer.email, o.customer.phone].filter(Boolean).join(" · ")}</div></div>
        <p className="mt-4">We are pleased to offer the following {SUPPLIER.name} ({SUPPLIER.where}) products:</p>
        <table className="w-full mt-2 border-collapse">
          <thead><tr><th className={th}>#</th><th className={th}>Product</th><th className={th}>Pack</th><th className={th + " text-right"}>Qty</th><th className={th + " text-right"}>kg</th><th className={th + " text-right"}>€ / kg</th><th className={th + " text-right"}>Total €</th></tr></thead>
          <tbody>{o.lines.map((l, i) => <tr key={i}><td className={td}>{i + 1}</td><td className={td}><b>{l.product}</b>{(l.code || l.inci) && <div className="text-[11px] text-slate-500">{[l.code, l.inci ? "INCI: " + l.inci : ""].filter(Boolean).join(" · ")}</div>}</td><td className={td}>{l.pack}</td><td className={td + " text-right"}>{l.packs}</td><td className={td + " text-right"}>{lineKg(l)}</td><td className={td + " text-right"}>{eur(linePriceKg(l))}</td><td className={td + " text-right font-semibold"}>{eur(lineTotal(l))}</td></tr>)}</tbody>
          <tfoot><tr><td colSpan={6} className="py-2 px-2 text-right font-bold">Total, {o.incoterm.split(" (")[0]}</td><td className="py-2 px-2 text-right font-extrabold text-[15px]">{eur(offerTotal(o))}</td></tr></tfoot>
        </table>
        <p className="text-[11px] text-slate-500 mt-1">Prices in euro, excluding VAT, duties, transport and insurance.</p>
        <div className="mt-4 grid gap-2">
          <Term k="Delivery terms" v={o.incoterm + ". " + EXW_TEXT} />
          <Term k="Ready for collection" v={"Within " + o.delivery_days + " working days after payment is received."} />
          <Term k="Payment terms" v={o.payment} />
          <Term k="Validity" v={"This offer is valid until " + dmy(o.valid_until) + (o.subject_to_stock ? ", subject to stock availability at the time of order." : ".")} />
          {o.notes && <Term k="Notes" v={o.notes} />}
          {annex && <Term k="Annex" v={["A — Technical data sheet (TDS)", o.annex.msds ? "B — Safety data sheet (MSDS)" : "", o.annex.instructions ? "C — Special instructions" : ""].filter(Boolean).join(" · ") + " (attached)."} />}
        </div>
        <p className="mt-4">To order, please send an official purchase order quoting <b className="font-mono">{o.id}</b>.</p>
        <div className="mt-auto pt-8"><div>Kind regards,</div><div className="font-bold mt-1">Avshi Sapir</div><div className="text-slate-600">{SELLER.name} · {SELLER.reg}</div></div>
      </section>
      {annex && (
        <section className="p-8 print:p-0 print:break-before-page border-t-4 border-dashed border-slate-200 print:border-0">
          <h2 className="text-lg font-extrabold border-b-2 border-slate-800 pb-1">Annex to offer {o.id}</h2>
          {o.annex.tds && <Annex k="A — Technical data sheet (TDS)" v={o.annex.tds} />}
          {o.annex.msds && <Annex k="B — Safety data sheet (MSDS)" v={o.annex.msds} />}
          {o.annex.instructions && <Annex k="C — Special instructions" v={o.annex.instructions} />}
        </section>)}
    </div>
  );
}
const Term = ({ k, v }: { k: string; v: string }) => <div className="grid grid-cols-[150px_1fr] gap-3"><div className="font-bold">{k}</div><div className="whitespace-pre-line">{v}</div></div>;
const Annex = ({ k, v }: { k: string; v: string }) => <div className="mt-3"><div className="font-bold">{k}</div><div className="whitespace-pre-line">{v}</div></div>;
