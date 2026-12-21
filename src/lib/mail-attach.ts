// mail-attach.ts (src/lib/mail-attach.ts) · updated 21.12.2026 09:45 (Asia/Jerusalem) — v1.89.1 each file carries the Outlook web link of its mail · updated 21.12.2026 09:00 (Asia/Jerusalem) — v1.89.0 mailFilesFrom(email): every attachment one customer sent (newest 12 mails with files) → Cloudinary, same file names as the sync (no double upload) — for the Artfloor 📧 משוך מאאוטלוק button · created 20.12.2026 19:10 (Asia/Jerusalem) — v1.88.0 📎 attachments of NEW non-Silitex Outlook mails (photos / PDFs / videos, not inline signature images, ≤ 10 MB) → Cloudinary (folder hub/mail, signed) → their links travel with the mail to the Sapirim Hub → the customer's CRM gallery.
// Only mails the Hub has not stored yet (sh_messages.wa_id) and at most 8 mails a sync — the 3-day overlap never re-uploads.
// Uses the access token the same sync already holds — no extra Microsoft sign-in.
import { createHash } from "crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { cfg, sign } from "./cloudinary";

export type AttMail = { id: string; gid?: string; att?: boolean; media?: string[] };
type GAtt = { "@odata.type"?: string; id: string; name?: string; contentType?: string; size?: number; isInline?: boolean; contentBytes?: string };
const OK_TYPE = /^(image\/|video\/|application\/pdf)/i;
const MAX = 10 * 1024 * 1024;

async function upload(c: { cloud: string; key: string; secret: string }, a: GAtt, mailId: string): Promise<string | null> {
  if (!a.contentBytes) return null;
  const public_id = createHash("sha1").update(mailId + "|" + (a.name || a.id)).digest("hex").slice(0, 24);
  const folder = "hub/mail"; const timestamp = Math.floor(Date.now() / 1000);
  const p: Record<string, string | number> = { folder, public_id, overwrite: "false", timestamp };
  const fd = new FormData();
  fd.append("file", "data:" + (a.contentType || "application/octet-stream") + ";base64," + a.contentBytes);
  Object.entries(p).forEach(([k, v]) => fd.append(k, String(v)));
  fd.append("api_key", c.key); fd.append("signature", sign(p, c.secret));
  const r = await fetch("https://api.cloudinary.com/v1_1/" + c.cloud + "/auto/upload", { method: "POST", body: fd, signal: AbortSignal.timeout(45000) });
  const j = (await r.json().catch(() => ({}))) as { secure_url?: string };
  return r.ok && j.secure_url ? j.secure_url : null;
}

/** fills m.media for new mails that carry files. Best effort: a failure leaves the mail without media, never blocks it. */
export async function attachMedia(mails: AttMail[], sb: SupabaseClient, access: string): Promise<number> {
  const c = cfg(); if (!c || !access) return 0;
  const cand = mails.filter((m) => m.att && m.gid);
  if (!cand.length) return 0;
  const keys = cand.map((m) => "mail:outlook:" + m.id.slice(0, 200));
  const known = new Set((((await sb.from("sh_messages").select("wa_id").in("wa_id", keys)).data || []) as { wa_id: string }[]).map((x) => x.wa_id));
  let n = 0;
  for (const m of cand.filter((x) => !known.has("mail:outlook:" + x.id.slice(0, 200))).slice(0, 8)) {
    try {
      const r = await fetch("https://graph.microsoft.com/v1.0/me/messages/" + encodeURIComponent(m.gid!) + "/attachments", { headers: { Authorization: "Bearer " + access }, signal: AbortSignal.timeout(30000) });
      if (!r.ok) continue;
      const j = (await r.json()) as { value?: GAtt[] };
      const files = (j.value || []).filter((a) => a["@odata.type"] === "#microsoft.graph.fileAttachment" && !a.isInline && OK_TYPE.test(a.contentType || "") && (a.size || 0) <= MAX).slice(0, 10);
      const urls: string[] = [];
      for (const a of files) { const u = await upload(c, a, m.id).catch(() => null); if (u) urls.push(u); }
      if (urls.length) { m.media = urls; n += urls.length; }
    } catch { /* this mail goes on without its files */ }
  }
  return n;
}

export type MailFile = { url: string; name: string; type: string; subject: string; at: string; link?: string };
type GList = { id: string; internetMessageId?: string; subject?: string; receivedDateTime?: string; hasAttachments?: boolean; webLink?: string };
/** v1.89.0 all files ONE sender mailed you (photos / videos / PDFs, not inline signature images, ≤ 10 MB) → Cloudinary links */
export async function mailFilesFrom(email: string, access: string): Promise<MailFile[]> {
  const c = cfg(); if (!c) throw new Error("Cloudinary not configured");
  const H = { Authorization: "Bearer " + access };
  const f = encodeURIComponent(`from/emailAddress/address eq '${email.replace(/'/g, "''")}' and hasAttachments eq true`);
  let list: GList[] = [];
  const r = await fetch(`https://graph.microsoft.com/v1.0/me/messages?$filter=${f}&$top=15&$select=id,internetMessageId,subject,receivedDateTime,webLink`, { headers: H, signal: AbortSignal.timeout(30000) });
  if (r.ok) list = ((await r.json()) as { value?: GList[] }).value || [];
  else { // some mailboxes refuse that filter → plain search on the sender, keep the ones with files
    const s = await fetch(`https://graph.microsoft.com/v1.0/me/messages?$search=${encodeURIComponent('"from:' + email + '"')}&$top=25&$select=id,internetMessageId,subject,receivedDateTime,hasAttachments,webLink`, { headers: { ...H, ConsistencyLevel: "eventual" }, signal: AbortSignal.timeout(30000) });
    if (!s.ok) throw new Error("Outlook search failed (" + s.status + ")");
    list = (((await s.json()) as { value?: GList[] }).value || []).filter((m) => m.hasAttachments);
  }
  const out: MailFile[] = [];
  for (const m of list.slice(0, 12)) {
    if (out.length >= 40) break;
    const a = await fetch("https://graph.microsoft.com/v1.0/me/messages/" + encodeURIComponent(m.id) + "/attachments", { headers: H, signal: AbortSignal.timeout(30000) }).catch(() => null);
    if (!a?.ok) continue;
    const files = (((await a.json()) as { value?: GAtt[] }).value || []).filter((x) => x["@odata.type"] === "#microsoft.graph.fileAttachment" && !x.isInline && OK_TYPE.test(x.contentType || "") && (x.size || 0) <= MAX).slice(0, 10);
    for (const x of files) { const u = await upload(c, x, m.internetMessageId || m.id).catch(() => null); if (u) out.push({ url: u, name: x.name || "file", type: x.contentType || "", subject: m.subject || "", at: m.receivedDateTime || "", link: m.webLink || "" }); }
  }
  return out;
}
