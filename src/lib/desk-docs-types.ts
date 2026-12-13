// desk-docs-types.ts (src/lib/desk-docs-types.ts) · created 13.12.2026 13:40 (Asia/Jerusalem) — v1.66.0 📎 TECHNICAL DOCUMENTS (client-safe): every file Silitex attached to a Desk answer, as one library row.
export type DocKind = "TDS" | "SDS" | "CoA" | "other";
export type TechDoc = { url: string; name: string; kind: DocKind; qid: string; q: string; product: string; project: string; by: string; at: string | null; kb: { chars: number; type: string } | null };
/** TDS / SDS / CoA by the file name (Silitex names: "TDS BODYAMISIL 35.pdf", "SDS_…", "MSDS …", "scheda tecnica", "scheda di sicurezza") */
export function kindOf(name: string): DocKind {
  const n = name.toLowerCase();
  if (/\b(m?sds)\b|safety|sicurezza|[_\- ]sds[_\- .]|^sds/.test(n)) return "SDS";
  if (/\btds\b|technical|tecnica|[_\- ]tds[_\- .]|^tds|data ?sheet/.test(n)) return "TDS";
  if (/\bcoa\b|certificate of analysis|certificato/.test(n)) return "CoA";
  return "other";
}
export const KIND_HE: Record<DocKind, string> = { TDS: "TDS · דף טכני", SDS: "SDS · גיליון בטיחות", CoA: "CoA · תעודת אנליזה", other: "אחר" };
/** a safe file name for the ZIP: product first, never a path */
export const zipName = (d: Pick<TechDoc, "name" | "product">) => ((d.product ? d.product + " — " : "") + d.name).replace(/[\\/:*?"<>|]+/g, "_").slice(0, 150);
