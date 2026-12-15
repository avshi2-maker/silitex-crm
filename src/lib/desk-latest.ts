// desk-latest.ts (src/lib/desk-latest.ts) · updated 15.12.2026 07:30 (Asia/Jerusalem) — v1.77.0 each answer carries who the question is for · updated 15.12.2026 07:40 (Asia/Jerusalem) — v1.76.0 each answer carries its question id (reply in place) · created 15.12.2026 06:30 (Asia/Jerusalem) — v1.74.0 🆕 server only · LATEST FROM SILITEX: the newest things Federica and Eleonora did on the shared portal, newest first — an answer on the Desk (question + answer, who, when) or sheets uploaded on the documents checklist (one line per person and day: how many TDS / SDS). Shown on top of My Desk and of the shared-portal view of My day.
import { serviceClient } from "./server-data";
import { deskAll } from "./desk";
export type LatestItem = { id: string; canReply: boolean; who: string; at: string; by: string; kind: "answer" | "sheets"; title: string; text: string; href: string; files: number };
const short = (s: string, n: number) => { const t = s.replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1) + "…" : t; };
const ilDay = (iso: string) => new Date(iso).toLocaleDateString("en-CA", { timeZone: "Asia/Jerusalem" });
export async function latestFromSilitex(n = 8): Promise<LatestItem[]> {
  const out: LatestItem[] = [];
  for (const f of await deskAll()) { if (!f.answered_at || !f.answer.trim() || (f.status !== "answered" && f.status !== "closed")) continue;
    out.push({ id: f.id, canReply: f.status === "answered", who: f.who, at: f.answered_at, by: f.x?.by || f.who, kind: "answer", title: short(f.x?.follow?.q || f.q, 150), text: short(f.answer, 260), href: "/mydesk", files: (f.x?.files || []).length }); }
  const sb = serviceClient();
  if (sb) { const r = await sb.from("desk_doc_uploads").select("by, kind, product, at").is("removed_at", null).order("at", { ascending: false }).limit(1500);
    const g = new Map<string, { at: string; by: string; tds: number; sds: number; names: string[] }>();
    for (const x of (r.data || []) as { by: string; kind: string; product: string; at: string }[]) { if (x.by === "Avshi") continue; const k = x.by + "|" + ilDay(x.at); const c = g.get(k) || { at: x.at, by: x.by, tds: 0, sds: 0, names: [] }; if (x.kind === "SDS") c.sds++; else c.tds++; if (!c.names.includes(x.product)) c.names.push(x.product); if (x.at > c.at) c.at = x.at; g.set(k, c); }
    for (const c of g.values()) out.push({ id: "", canReply: false, who: "", at: c.at, by: c.by, kind: "sheets", title: "TDS " + c.tds + " · SDS " + c.sds, text: short(c.names.slice(0, 8).join(", ") + (c.names.length > 8 ? " + " + (c.names.length - 8) : ""), 260), href: "/techdocs", files: c.tds + c.sds }); }
  return out.sort((a, b) => b.at.localeCompare(a.at)).slice(0, n);
}
