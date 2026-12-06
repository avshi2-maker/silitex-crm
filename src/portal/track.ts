// track.ts (src/portal/track.ts) · created 06.12.2026 11:00 (Asia/Jerusalem) — v1.27.0 every contact click on the public site is counted twice: GA4 event (contact_click / generate_lead) + our own row in portal_clicks (→ /leads card). Browser only; never throws.
export type ClickKind = "whatsapp" | "call" | "mail" | "form_open" | "form_sent" | "match_sent";
type G = { gtag?: (...a: unknown[]) => void };
export function track(kind: ClickKind, place: string): void {
  if (typeof window === "undefined") return;
  const lead = kind === "form_sent" || kind === "match_sent";
  try { (window as unknown as G).gtag?.("event", lead ? "generate_lead" : "contact_click", { method: kind, location: place }); } catch {}
  try {
    const body = JSON.stringify({ kind, place, path: window.location.pathname, lang: document.documentElement.lang || "" });
    const sent = typeof navigator.sendBeacon === "function" && navigator.sendBeacon("/api/portal/click", new Blob([body], { type: "application/json" }));
    if (!sent) fetch("/api/portal/click", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
  } catch {}
}
