// LinkText.tsx (src/components/desk/LinkText.tsx) · created 15.12.2026 16:10 (Asia/Jerusalem) — v1.83.0 🔗 a web address inside a Desk question / reply / answer is a real link (opens in a new tab) — no copy-paste. Only http(s) addresses; the text itself is shown as written.
const URL_RE = /(https?:\/\/[^\s<>"]+[^\s<>".,;:!?)\]])/g;
export default function LinkText({ text }: { text: string }) {
  const parts = String(text || "").split(URL_RE);
  return <>{parts.map((p, i) => (i % 2 ? <a key={i} href={p} target="_blank" rel="noopener noreferrer" className="underline text-blue-700 font-semibold break-all">{p}</a> : p))}</>;
}
