// approval.ts (src/lib/approval.ts) · created 12.12.2026 06:30 (Asia/Jerusalem) — v1.57.0 ✅ APPROVE QUEUE: Avshi's own yes / no / later on every potential customer.
// Stored on the customer row (leads.approval, approval_at, approval_note, my_stars — added 12/12/2026). Empty = still waiting in the queue.
import type { Lead } from "@/lib/types";
export type Approval = "yes" | "no" | "later";
export type ApprovalKey = Approval | "wait";
export const APPROVAL_KEYS: ApprovalKey[] = ["wait", "yes", "later", "no"];
export const APPROVAL_UI: Record<ApprovalKey, { icon: string; he: string }> = {
  wait: { icon: "⏳", he: "ממתינים להחלטה" },
  yes: { icon: "✅", he: "מאושרים" },
  later: { icon: "⏸", he: "אחר כך" },
  no: { icon: "✖", he: "לא מתאים" },
};
export const approvalOf = (l: Lead): ApprovalKey => (l.approval === "yes" || l.approval === "no" || l.approval === "later" ? l.approval : "wait");
/** the customer with a decision on it; a = null puts it back in the queue (note and stars are kept) */
export function decide(l: Lead, a: Approval | null, note?: string, stars?: number): Lead {
  return { ...l, approval: a, approval_at: a ? new Date().toISOString() : null, approval_note: note !== undefined ? note.trim() || null : l.approval_note ?? null, my_stars: stars !== undefined ? stars || null : l.my_stars ?? null };
}
export const siteHref = (w?: string) => { const s = (w || "").trim(); return !s ? "" : /^https?:\/\//i.test(s) ? s : "https://" + s; };
