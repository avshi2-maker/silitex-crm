// offer.ts (src/lib/offer.ts) · updated 11.12.2026 12:40 (Asia/Jerusalem) — v1.55.0 follow_up date · updated 11.12.2026 12:20 (Asia/Jerusalem) — v1.54.1 INCI on each line · updated 11.12.2026 12:25 (Asia/Jerusalem) — v1.54.2 annexFrom() · created 11.12.2026 12:10 (Asia/Jerusalem) — v1.54.0 📄 OFFICIAL PRICE OFFER — model "EXW Silitex plant, customer's own forwarder": price to the customer = Silitex €/kg + Sapirim commission €/kg; the customer pays Silitex directly; Silitex credits Sapirim the commission. The commission and Silitex's own price are INTERNAL and never printed. Shared types + maths + default texts.
export const SELLER = { name: "Avshalom Sapir – Sapirim", reg: "Licensed dealer (Osek Murshe) no. 052866969", address: "Kfar Shmaryahu, Israel", contact: "Avshi Sapir · avshi@sapirim.com · +972 50 523 1042", web: "www.sapirim.com" };
export const SUPPLIER = { name: "Silitex S.r.l.", where: "Italy" };
export type OfferLine = { product: string; code: string; inci?: string; pack: string; packKg: number; packs: number; silitexEurKg: number; commissionEurKg: number };
export type Offer = {
  id: string; project_id: string; lead_id: string; date: string; valid_until: string; subject_to_stock: boolean;
  customer: { company: string; contact: string; email: string; phone: string };
  lines: OfferLine[]; incoterm: string; delivery_days: number; payment: string; notes: string;
  annex: { tds: string; msds: string; instructions: string };
  status: "draft" | "sent"; sent_at?: string | null; follow_up?: string | null;
};
export const PAYMENT_DEFAULT = ["Immediate bank transfer directly to Silitex S.r.l. (Italy), before collection. Bank details are sent with Silitex's pro-forma invoice."];
export const INCOTERM = "EXW Silitex plant, Italy (Incoterms® 2020)";
export const EXW_TEXT = "Collection by the customer's own forwarder. Transport, insurance, export and import customs clearance, duties and Israeli import VAT are arranged and paid by the customer. Sapirim is not involved in the logistics of this offer.";
export const r2 = (n: number) => Math.round(n * 100) / 100;
export const eur = (n: number) => "€" + r2(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const lineKg = (l: OfferLine) => r2(l.packKg * l.packs);
export const linePriceKg = (l: OfferLine) => r2(l.silitexEurKg + l.commissionEurKg);
export const lineTotal = (l: OfferLine) => r2(linePriceKg(l) * lineKg(l));
export const offerTotal = (o: Offer) => r2(o.lines.reduce((s, l) => s + lineTotal(l), 0));
export const commissionTotal = (o: Offer) => r2(o.lines.reduce((s, l) => s + l.commissionEurKg * lineKg(l), 0));
export const dmy = (iso: string) => (iso && /^\d{4}-\d{2}-\d{2}/.test(iso) ? iso.slice(8, 10) + "/" + iso.slice(5, 7) + "/" + iso.slice(0, 4) : iso || "");
export const addDaysIso = (iso: string, d: number) => { const t = new Date(iso + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() + d); return t.toISOString().slice(0, 10); };
/** annex A / B text from the offer's products: names the TDS / MSDS of each product that has one in the price list (Desk file name when known) */
export function annexFrom(lines: OfferLine[], rows: { product: string; code: string; tds_url?: string; sds_url?: string; notes?: string }[]): { tds: string; msds: string } {
  const doc = (l: OfferLine, kind: "TDS" | "MSDS") => { const r = rows.find((x) => (l.code && x.code === l.code) || x.product === l.product); const url = kind === "TDS" ? r?.tds_url : r?.sds_url; if (!url) return ""; const f = decodeURIComponent(url.split("?u=").pop() || url).split("/").pop() || ""; return l.product + (l.code ? " (" + l.code + ")" : "") + " — " + (kind === "TDS" ? "technical data sheet" : "safety data sheet") + (/\.pdf$/i.test(f) && !/^[a-z0-9]{15,}\.pdf$/i.test(f) ? ": " + f : "") + ", attached."; };
  return { tds: lines.map((l) => doc(l, "TDS")).filter(Boolean).join("\n"), msds: lines.map((l) => doc(l, "MSDS")).filter(Boolean).join("\n") };
}
/** plain-text version (for the export bar: mail / WhatsApp / save) — customer-facing only */
export function offerText(o: Offer): string {
  const L = o.lines.map((l, i) => (i + 1) + ". " + l.product + (l.code ? " (" + l.code + ")" : "") + (l.inci ? " · INCI " + l.inci : "") + " — " + l.packs + " × " + l.pack + " = " + lineKg(l) + " kg × " + eur(linePriceKg(l)) + "/kg = " + eur(lineTotal(l)));
  return ["PRICE OFFER " + o.id + " · " + dmy(o.date), SELLER.name + " · " + SELLER.reg, "", "To: " + o.customer.company + (o.customer.contact ? " · " + o.customer.contact : ""), "", ...L, "Total: " + eur(offerTotal(o)) + " (excl. VAT, duties and transport)", "",
    "Delivery terms: " + o.incoterm + ". " + EXW_TEXT, "Ready for collection: within " + o.delivery_days + " working days after payment is received.", "Payment: " + o.payment, "Valid until: " + dmy(o.valid_until) + (o.subject_to_stock ? " · subject to stock availability" : ""),
    o.notes ? "Notes: " + o.notes : "", "", "Annex: technical data sheet (TDS)" + (o.annex.msds ? " + safety data sheet (MSDS)" : "") + (o.annex.instructions ? " + special instructions" : ""), "", SELLER.contact].filter((x, i, a) => x !== "" || a[i - 1] !== "").join("\n");
}
