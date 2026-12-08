// presentations.ts (src/portal/presentations.ts) · created 08.12.2026 12:50 (Asia/Jerusalem) — v1.42.0 Silitex presentations shown on the public site as official LinkedIn embeds (Avshi: agreement with Silitex to use their LinkedIn material for promotion). To add one: copy the post's embed code from LinkedIn and add its urn here. The embed shows the original post; a Hebrew version needs the source file from Silitex.
import type { PLang } from "./config";
type T = Record<PLang, string>;
export const PRESENTATIONS: { urn: string; height: number }[] = [
  { urn: "urn:li:ugcPost:7531342987209928704", height: 1107 },
];
export const embedUrl = (urn: string) => "https://www.linkedin.com/embed/feed/update/" + urn;
export const postUrl = (urn: string) => "https://www.linkedin.com/feed/update/" + urn;
export const PR: Record<"nav" | "title" | "lead" | "frame" | "open" | "ask", T> = {
  nav: { he: "מצגות", en: "Presentations", ru: "Презентации", it: "Presentazioni" },
  title: { he: "מצגות Silitex", en: "Silitex presentations", ru: "Презентации Silitex", it: "Presentazioni Silitex" },
  lead: { he: "מצגות ופרסומים של Silitex, כפי שפורסמו בעמוד ה-LinkedIn הרשמי של החברה. לשאלה על מוצר או שקף, פנו אלינו ונענה בעברית.", en: "Silitex presentations and posts, as published on the company's official LinkedIn page. For a question about a product or a slide, contact us.", ru: "Презентации и публикации Silitex в том виде, в каком они размещены на официальной странице компании в LinkedIn. По вопросам о продукте или слайде обращайтесь к нам.", it: "Presentazioni e post di Silitex, così come pubblicati sulla pagina LinkedIn ufficiale dell'azienda. Per domande su un prodotto o una slide, contattateci." },
  frame: { he: "פרסום של Silitex ב-LinkedIn", en: "Silitex post on LinkedIn", ru: "Публикация Silitex в LinkedIn", it: "Post di Silitex su LinkedIn" },
  open: { he: "פתיחה ב-LinkedIn", en: "Open on LinkedIn", ru: "Открыть в LinkedIn", it: "Apri su LinkedIn" },
  ask: { he: "שאלה על המצגת", en: "Ask about this presentation", ru: "Вопрос о презентации", it: "Domanda sulla presentazione" },
};
