// outlook.ts (src/lib/outlook.ts) · updated 20.12.2026 19:10 (Asia/Jerusalem) — v1.88.0 ✉️ to the Hub also: 📎 attachment links of new mails (lib/mail-attach.ts) + ↩️ YOUR sent non-Silitex mails (out + to) so your replies reach the customer's CRM timeline · updated 20.11.2026 08:55 (Asia/Jerusalem) — v1.21.0 ✉️ incoming mails that are NOT Silitex business are handed to the Sapirim Hub (/api/wa/mail) → routed to the right tab (sinks / Artfloor / AI / TCM …) · 17.11.2026 17:55 — v1.18.0 ✅ + Tasks.ReadWrite (Microsoft To Do) on the next connect; saved scope = exactly what was granted · 16.11.2026 21:10 — v1.15.0 📅 + Calendars.ReadWrite on the NEXT connect only (granted scope saved in hub_tokens.scope; refresh keeps using what was granted, so mail sync never breaks before you reconnect) · 08.11.2026 13:00 — v1.7.2 drafts are skipped (an unsent draft was stored as an "incoming" mail with no sender) + one copy per real mail (internetMessageId) · 26.10.2026 06:10 — v0.94.1 also syncs mails with saved contacts (Pini on walla.com, partners) · 19.10.2026 12:20 — deep sync (days) for new customers' past mails · also reads the Sent Items folder explicitly + 3-day overlap on every sync (sent mails never missed; duplicates skipped) · 10.10.2026 07:30 — server only · PKCE public client (no client secret)
// v1.10.1 10.11.2026 13:50 (Asia/Jerusalem): mails with a #SPR project tag are always pulled · Microsoft Graph (delegated, single mailbox): OAuth URLs, token refresh (stored in Supabase hub_tokens), pull messages to/from HUB_MAIL_DOMAIN since last sync.
import { createHash, randomBytes } from "crypto";
import { serviceClient } from "./server-data";
import type { InMsg } from "./hub-ingest";
import { leadMatcher, isOurs, type LeadLite } from "./hub-match";
import { forwardMailsToHub } from "./hub-forward";
import { attachMedia } from "./mail-attach";
const T = () => process.env.MS_TENANT_ID || "common";
const SCOPE = "offline_access User.Read Mail.Read"; // granted until 16.11.2026
export const SCOPE_FULL = SCOPE + " Calendars.ReadWrite Tasks.ReadWrite"; // v1.15.0 calendar · v1.18.0 + To Do tasks — asked on every new connect
export const DOMAIN = () => (process.env.HUB_MAIL_DOMAIN || "silitex.it").toLowerCase();
export const configured = () => !!process.env.MS_CLIENT_ID;
const b64url = (b: Buffer) => b.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export const newVerifier = () => b64url(randomBytes(32));
const challenge = (v: string) => b64url(createHash("sha256").update(v).digest());
export const redirectUri = (origin: string) => origin + "/api/hub/outlook/cb";
export function authUrl(origin: string, state: string, verifier: string): string {
  const q = new URLSearchParams({ client_id: process.env.MS_CLIENT_ID || "", response_type: "code", redirect_uri: redirectUri(origin), response_mode: "query", scope: SCOPE_FULL, state, prompt: "select_account", code_challenge: challenge(verifier), code_challenge_method: "S256" });
  return "https://login.microsoftonline.com/" + T() + "/oauth2/v2.0/authorize?" + q;
}
async function tokenCall(body: Record<string, string>, scope = SCOPE) {
  const r = await fetch("https://login.microsoftonline.com/" + T() + "/oauth2/v2.0/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: process.env.MS_CLIENT_ID || "", scope, ...body }) });
  const j = await r.json(); if (!r.ok) throw new Error(j.error_description || j.error || "token error"); return j as { access_token: string; refresh_token?: string };
}
export async function exchangeCode(code: string, origin: string, verifier: string) { return tokenCall({ grant_type: "authorization_code", code, redirect_uri: redirectUri(origin), code_verifier: verifier }, SCOPE_FULL) as Promise<{ access_token: string; refresh_token?: string; scope?: string }>; }
export async function saveToken(refresh: string, account: string, granted?: string) { const sb = serviceClient(); if (!sb) throw new Error("no supabase"); await sb.from("hub_tokens").upsert({ id: "outlook", refresh_token: refresh, account, scope: grantedScope(granted), updated_at: new Date().toISOString() }); }
export async function status() { const sb = serviceClient(); if (!sb) return null; return (await sb.from("hub_tokens").select("account,last_sync,updated_at,last_result,scope").eq("id", "outlook").maybeSingle()).data; }
/** 📅 true once the Calendars.ReadWrite permission was granted on a reconnect */
export async function calendarGranted(): Promise<boolean> { const s = await status(); return /calendars\.readwrite/i.test(s?.scope || ""); }
/** ✅ v1.18.0 true once Tasks.ReadWrite (Microsoft To Do) was granted on a reconnect */
export async function tasksGranted(): Promise<boolean> { const s = await status(); return /tasks\.readwrite/i.test(s?.scope || ""); }
/** the scope string to keep refreshing with = only what Microsoft really granted (mail always; calendar / tasks when given) */
function grantedScope(g?: string): string { const x = g || ""; return SCOPE + (/calendars\.readwrite/i.test(x) ? " Calendars.ReadWrite" : "") + (/tasks\.readwrite/i.test(x) ? " Tasks.ReadWrite" : ""); }
export async function accessToken(): Promise<string> {
  const sb = serviceClient(); if (!sb) throw new Error("no supabase");
  const row = (await sb.from("hub_tokens").select("refresh_token,scope").eq("id", "outlook").maybeSingle()).data; if (!row?.refresh_token) throw new Error("Outlook not connected");
  const t = await tokenCall({ grant_type: "refresh_token", refresh_token: row.refresh_token }, row.scope || SCOPE);
  if (t.refresh_token) await sb.from("hub_tokens").update({ refresh_token: t.refresh_token, updated_at: new Date().toISOString() }).eq("id", "outlook");
  return t.access_token;
}
export async function me(access: string): Promise<string> { const r = await fetch("https://graph.microsoft.com/v1.0/me?$select=mail,userPrincipalName", { headers: { Authorization: "Bearer " + access } }); const j = await r.json(); return j.mail || j.userPrincipalName || ""; }
type GMsg = { id: string; internetMessageId?: string; isDraft?: boolean; conversationId?: string; subject?: string; receivedDateTime: string; sentDateTime?: string; from?: { emailAddress?: { address?: string; name?: string } }; toRecipients?: { emailAddress?: { address?: string } }[]; ccRecipients?: { emailAddress?: { address?: string } }[]; body?: { content?: string }; hasAttachments?: boolean };
export type OtherMail = { id: string; from: string; name: string | null; subject: string; body: string; at: string; out?: boolean; to?: string[]; gid?: string; att?: boolean; media?: string[] };
let lastAccess = ""; // v1.88.0 the sync's own token, reused for attachments (no second Microsoft call)
export async function pull(sinceIso: string, max = 200, leads: LeadLite[] = [], people: string[] = [], others: OtherMail[] = []): Promise<InMsg[]> {
  const access = await accessToken(); lastAccess = access; const dom = DOMAIN(); const out: InMsg[] = []; const isLead = leadMatcher(leads);
  const sel = "$select=id,internetMessageId,isDraft,conversationId,subject,receivedDateTime,sentDateTime,from,toRecipients,ccRecipients,body,hasAttachments&$top=50";
  // all folders (inbox + others) AND the Sent Items folder explicitly — mails you send from Outlook 365 are always picked up
  const urls = ["https://graph.microsoft.com/v1.0/me/messages?" + sel + "&$orderby=receivedDateTime desc&$filter=receivedDateTime ge " + sinceIso,
    "https://graph.microsoft.com/v1.0/me/mailFolders/sentitems/messages?" + sel + "&$orderby=sentDateTime desc&$filter=sentDateTime ge " + sinceIso];
  const seen = new Set<string>();
  for (const first of urls) { let url: string | null = first;
  while (url && out.length < max) {
    const r: Response = await fetch(url, { headers: { Authorization: "Bearer " + access, Prefer: 'outlook.body-content-type="text"' } });
    const j: { value?: GMsg[]; "@odata.nextLink"?: string; error?: { message: string } } = await r.json(); if (!r.ok) throw new Error(j.error?.message || "graph error");
    for (const m of j.value || []) {
      const key = m.internetMessageId || m.id; if (m.isDraft || seen.has(key)) continue; seen.add(key); // same mail in two folders = one copy; drafts never
      const addrs = [m.from?.emailAddress?.address, ...(m.toRecipients || []).map((x) => x.emailAddress?.address), ...(m.ccRecipients || []).map((x) => x.emailAddress?.address)].filter(Boolean).map((a) => String(a).toLowerCase());
      if (!addrs.some((a) => a.endsWith("@" + dom) || a.endsWith("." + dom) || people.includes(a) || !!isLead(a)) && !/SPR-\d{4}/i.test(m.subject || "")) { const fa = m.from?.emailAddress?.address || ""; const mine = !!fa && isOurs(fa); const to = mine ? addrs.slice(1).filter((a) => !isOurs(a)) : []; if (fa && (!mine || to.length) && others.length < 60) others.push({ id: m.internetMessageId || m.id, from: fa, name: m.from?.emailAddress?.name || null, subject: m.subject || "", body: (m.body?.content || "").replace(/\r/g, "").trim().slice(0, 8000), at: mine ? m.sentDateTime || m.receivedDateTime : m.receivedDateTime, gid: m.id, att: !!m.hasAttachments, ...(mine ? { out: true, to } : {}) }); continue; } // v1.88.0 ↩️ your own sent mail goes too (out + to) // v1.21.0 not Silitex → the Hub sorts it // v1.10.1 + any mail tagged with a 📁 project number (customer with no e-mail on the card yet, e.g. a WhatsApp lead) // + saved contacts (Pini @walla, partners) even on private mail domains
      out.push({ id: m.id, conversationId: m.conversationId, subject: m.subject || "(no subject)", at: m.sentDateTime || m.receivedDateTime, from: (m.from?.emailAddress?.name ? m.from.emailAddress.name + " <" + m.from.emailAddress.address + ">" : m.from?.emailAddress?.address) || "", to: (m.toRecipients || []).map((x) => x.emailAddress?.address).filter(Boolean).join(", "), body: (m.body?.content || "").replace(/\r/g, "").trim() });
    }
    url = j["@odata.nextLink"] || null;
  } }
  return out;
}
export async function syncNow(days = 0): Promise<{ pulled: number; added: number; threads: number; since: string }> {
  const sb = serviceClient(); if (!sb) throw new Error("no supabase");
  const st = (await sb.from("hub_tokens").select("last_sync").eq("id", "outlook").maybeSingle()).data;
  const since = days > 0 ? new Date(Date.now() - days * 864e5).toISOString() : st?.last_sync ? new Date(new Date(st.last_sync).getTime() - 3 * 864e5).toISOString() : new Date(Date.now() - 30 * 864e5).toISOString(); // 3-day overlap: nothing is missed, duplicates are skipped (external_id is unique)
  const { matchLeads } = await import("./hub-ingest"); const leads = await matchLeads(sb);
  const people = (((await sb.from("silitex_contacts").select("email")).data || []) as { email?: string }[]).map((c) => String(c.email || "").toLowerCase().trim()).filter((e) => e.includes("@") && !/^info@/.test(e));
  const others: OtherMail[] = []; const msgs = await pull(since, days > 0 ? 600 : 200, leads, people, others); const { ingest } = await import("./hub-ingest"); const r = await ingest(msgs);
  if (days <= 0) await attachMedia(others, sb, lastAccess).catch(() => 0); // v1.88.0 📎
  const hub = days > 0 ? null : await forwardMailsToHub(others); // v1.21.0 (not on deep re-syncs — the Hub dedupes anyway)
  await sb.from("hub_tokens").update({ last_sync: new Date().toISOString(), last_result: "pulled " + msgs.length + ", added " + r.added + (hub ? ", hub " + hub : "") }).eq("id", "outlook");
  return { pulled: msgs.length, ...r, since };
}
