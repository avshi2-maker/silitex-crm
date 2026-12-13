// desk-docs-types.ts (src/lib/desk-docs-types.ts) · updated 13.12.2026 17:20 (Asia/Jerusalem) — v1.71.0 🏷 TechDoc.slug = the product's page on www.sapirim.com (empty: not a website product) · TechDoc.hand = the product name was set by hand · PublicDoc.slug · updated 13.12.2026 13:40 (Asia/Jerusalem) — v1.70.0 TechDoc.up = the checklist upload behind the row (it can be taken back) · updated 13.12.2026 16:20 (Asia/Jerusalem) — v1.68.2 TechDoc.id (the knowledge-base document id) · updated 13.12.2026 15:30 (Asia/Jerusalem) — v1.68.0 the kind of a sheet is read from its TEXT (Silitex file names carry no 'TDS' / 'SDS'): kindFromText · hasPrice ignores the company footer 'Cap. Soc. € 200.000' · updated 13.12.2026 14:40 (Asia/Jerusalem) — v1.67.0 🌐 site = the sheet is published for download on www.sapirim.com · created 13.12.2026 13:40 (Asia/Jerusalem) — v1.66.0 📎 TECHNICAL DOCUMENTS (client-safe): every file Silitex attached to a Desk answer, as one library row.
export type DocKind = "TDS" | "SDS" | "CoA" | "other";
export type TechDoc = { id: string; url: string; name: string; kind: DocKind; qid: string; q: string; product: string; project: string; by: string; at: string | null; kb: { chars: number; type: string } | null; site: boolean; up?: string; slug: string; hand?: boolean };
/** a sheet may go public only after its text was read and found to be a TDS / SDS without a price */
export const canPublish = (d: Pick<TechDoc, "kb">) => !!d.kb && (d.kb.type === "TDS" || d.kb.type === "MSDS");
export type PublicDoc = { id: string; name: string; kind: string; product: string; published_at: string; slug: string };
/** TDS / SDS / CoA by the file name (Silitex names: "TDS BODYAMISIL 35.pdf", "SDS_…", "MSDS …", "scheda tecnica", "scheda di sicurezza") */
export function kindOf(name: string): DocKind {
  const n = name.toLowerCase();
  if (/\b(m?sds)\b|safety|sicurezza|[_\- ]sds[_\- .]|^sds/.test(n)) return "SDS";
  if (/\btds\b|technical|tecnica|[_\- ]tds[_\- .]|^tds|data ?sheet/.test(n)) return "TDS";
  if (/\bcoa\b|certificate of analysis|certificato/.test(n)) return "CoA";
  return "other";
}
/** TDS / SDS / CoA from the document's own text; the file name only as a fallback. Silitex: the long sheet 'Revision nr. … Page n.' with numbered sections = SDS; the short product sheet (GENERAL / INCI NAME / typical properties) = TDS. */
export function kindFromText(name: string, text: string): DocKind {
  const h = text.slice(0, 6000).toLowerCase();
  if (/certificate of analysis|certificato d.{0,3}analisi|c e r t i f i c a t o/.test(h)) return "CoA";
  if (/safety data sheet|scheda (di )?(dati di )?sicurezza|revision nr\.? ?\d+[\s\S]{0,80}page n|hazards? identification|identificazione dei pericoli|regulation \(ec\) (no\.? ?)?1907/.test(h)) return "SDS";
  const byName = kindOf(name); if (byName !== "other") return byName;
  if (text.length < 9000 && /inci name|general:|typical (properties|characteristics)|technical data|applications?:|storage|shelf life|packaging/.test(h)) return "TDS";
  return "other";
}
/** a real price in the text (never the legal footer 'Cap. Soc. € 200.000,00 int. vers.') */
export function hasPrice(text: string): boolean {
  const t = text.replace(/cap\.?\s*soc\.?\s*:?\s*€?\s*[\d.,]+/gi, " ");
  return /[€$₪]\s?\d|\d\s?[€$₪]|\b(eur|euro|usd)\b\s?[\d.,]|[\d.,]\s?\b(eur|euro|usd)\b|\bprice ?list\b|listino/i.test(t);
}
export const KIND_HE: Record<DocKind, string> = { TDS: "TDS · דף טכני", SDS: "SDS · גיליון בטיחות", CoA: "CoA · תעודת אנליזה", other: "אחר" };
/** a safe file name for the ZIP: product first, never a path */
export const zipName = (d: Pick<TechDoc, "name" | "product">) => ((d.product ? d.product + " — " : "") + d.name).replace(/[\\/:*?"<>|]+/g, "_").slice(0, 150);
