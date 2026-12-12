// nav-match.ts (src/lib/nav-match.ts) · created 12.12.2026 06:00 (Asia/Jerusalem) — v1.56.0 which menu line and which tab own the current address.
// Longest address wins: /leads/prompt belongs to "Find new customers", /leads/abc to "Customers", /market/gaps to the Archive.
import { ALL_LINES, type NavLine, type NavTab } from "@/config/nav-groups";
export type NavOwner = { line: NavLine; tab: NavTab };
const hits = (href: string, path: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));
export function ownerOf(path: string): NavOwner | null {
  let best: NavOwner | null = null;
  for (const line of ALL_LINES) {
    for (const tab of line.tabs || [{ href: line.href, he: line.he }]) {
      if (hits(tab.href, path) && (!best || tab.href.length > best.tab.href.length)) best = { line, tab };
    }
  }
  return best;
}
/** pages that show no CRM menu and no tab strip (public forms, login, phone modes) */
const BARE = ["/request", "/survey", "/notes", "/login", "/field", "/expo"];
export function navHidden(path: string): boolean { return BARE.some((p) => path === p || path.startsWith(p + "/")); }
