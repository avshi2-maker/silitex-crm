// inspect.ts (src/lib/guardian/inspect.ts) · created 05.12.2026 07:00 (Asia/Jerusalem) — 🛡 Guardian Kit v1 (from IWC M14 v0.82)
// For apps with PUBLIC forms (intake, RFQ, apply, contact): check one submission before it is saved.
// Rules only (fast, free, predictable). Nothing is deleted: a doubtful submission is SET ASIDE (saved with a flag) for the owner.
export type Aside = { kind: "inject" | "scam" | "abuse" | "spam"; title: string };
export type Inspect = { fields: Record<string, string>; aside: Aside | null; fixes: string[]; emailHint: string | null };

const ATTACK = /<\s*script|<\s*iframe|javascript\s*:|\son\w+\s*=|\bunion\s+(all\s+)?select\b|\bdrop\s+table\b|\binsert\s+into\b|\bdelete\s+from\b|'\s*or\s*'?1'?\s*=\s*'?1|<\?php|\$\{jndi:/i;
const LINK = /\bhttps?:\/\/[^\s]+|\bwww\.[^\s]+/gi;
const ABUSE = /\b(f+u+c+k\w*|sh[i1]t+|bitch\w*|whore|c[u\*]nt|bastard|kill (you|them)|death to)\b|זונה|מניאק|בן זונה|שרמוטה|אני אהרוג/i;
const SCAM = /\b(payment|pay here|verify your account|account (is )?suspended|bank details|password|bitcoin|crypto|gift card|seo services|backlinks)\b|העבר(ה|ת) כספים|פרטי (בנק|כרטיס)|סיסמה|ביטקוין|קריפטו/i;
const MAIL_FIX: Record<string, string> = { "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gamil.com": "gmail.com", "gmail.co": "gmail.com", "gmaill.com": "gmail.com", "gnail.com": "gmail.com", "gmail.co.il": "gmail.com",
  "hotmial.com": "hotmail.com", "hotmai.com": "hotmail.com", "yahooo.com": "yahoo.com", "yaho.com": "yahoo.com", "outlok.com": "outlook.com", "walla.co": "walla.co.il", "wala.co.il": "walla.co.il", "icloud.co": "icloud.com" };

/** ownHosts: the app's own domains — links to them are fine */
export function inspect(input: Record<string, unknown>, ownHosts: string[] = []): Inspect {
  const fields: Record<string, string> = {}; const fixes: string[] = []; let attack = false;
  for (const [k, v0] of Object.entries(input)) {
    let v = String(v0 ?? "");
    if (ATTACK.test(v)) { attack = true; v = v.replace(/<[^>]*>/g, " ").replace(/javascript\s*:/gi, ""); }
    const t = v.replace(/\s+/g, " ").trim();
    if (t !== v.trim()) fixes.push(`רווחים מיותרים (${k})`);
    fields[k] = t;
  }
  if (fields.email && fields.email !== fields.email.toLowerCase()) { fields.email = fields.email.toLowerCase(); fixes.push("מייל באותיות קטנות"); }
  const dom = (fields.email || "").split("@")[1] || "";
  const emailHint = MAIL_FIX[dom] ? `${fields.email.split("@")[0]}@${MAIL_FIX[dom]}` : null;
  const text = Object.values(fields).join(" \n ");
  const foreign = (text.match(LINK) || []).filter((l) => !ownHosts.some((h) => l.toLowerCase().includes(h)));
  let aside: Aside | null = null;
  if (attack) aside = { kind: "inject", title: "קוד תקיפה בטופס — נוקה, שום דבר לא רץ" };
  else if (foreign.length && SCAM.test(text)) aside = { kind: "scam", title: "חשד להונאה: קישור + בקשת תשלום/סיסמה" };
  else if (ABUSE.test(text)) aside = { kind: "abuse", title: "תוכן פוגעני" };
  else if (foreign.length >= 2) aside = { kind: "spam", title: `ספאם: ${foreign.length} קישורים` };
  return { fields, aside, fixes, emailHint };
}
