// desk-kb.ts (src/lib/desk-kb.ts) · updated 08.12.2026 09:20 (Asia/Jerusalem) — v1.35.0 partner side in EN / IT / RU, never Hebrew · created 06.12.2026 17:45 (Asia/Jerusalem) — v1.30.1 📬 server only · the "Silitex website knowledge" the AI answers from (same data as NotebookLM sheet CRM 11), as a read-only list for Federica: one row per silitex.it page / note, clean text. Desk answers (ANSWER) and prospect views are not listed here.
import { serviceClient } from "./server-data";
import { kbClean } from "./kb-clean";
const HEB = /[\u0590-\u05FF]/; const enOnly = (t: string) => (HEB.test(t) ? t.split("\n").filter((l) => !HEB.test(l)).join("\n").trim() : t); // Federica reads this list: no Hebrew lines
export type KbPage = { id: string; title: string; kind: string; added: string | null; text: string };
type Row = Record<string, unknown>;
const clean = (t: unknown) => String(t || "").replace(/^silitex\.it · /, "").replace(/ \| Silitex S\.r\.l\. \| High emulsion technology$/, "");
const KIND: Record<string, string> = { APPLICATION: "Application note", REGULATION: "Regulation note" };
export async function kbPages(): Promise<KbPage[]> {
  const sb = serviceClient(); if (!sb) return [];
  const all = async (t: string) => { const out: Row[] = []; for (let f = 0; ; f += 1000) { const { data } = await sb.from(t).select("*").order("id").range(f, f + 999); if (!data?.length) break; out.push(...(data as Row[])); if (data.length < 1000) break; } return out; };
  const docs = (await all("kb_docs")).filter((x) => x.doc_type !== "ANSWER" && !String(x.id).startsWith("view-"));
  const by = new Map<unknown, Row[]>(); for (const c of await all("kb_chunks")) { const a = by.get(c.doc_id) || []; a.push(c); by.set(c.doc_id, a); }
  return docs.map((x) => { const title = clean(x.title); const site = String(x.title || "").startsWith("silitex.it"); const chunks = (by.get(x.id) || []).sort((a, b) => String(a.id).localeCompare(String(b.id))).map((c) => String(c.text || ""));
    return { id: String(x.id), title, kind: KIND[String(x.doc_type)] || (site ? (x.product_ref ? "Product page (silitex.it)" : "Family page (silitex.it)") : "Note"), added: (x.created_at as string) || null, text: enOnly(site ? kbClean(chunks, title) : chunks.join("\n\n")) }; }).sort((a, b) => a.title.localeCompare(b.title));
}
