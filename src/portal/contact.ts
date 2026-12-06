// contact.ts (src/portal/contact.ts) · created 06.12.2026 11:00 (Asia/Jerusalem) — v1.27.0 one place for the portal contact links (WhatsApp / call / mail / form) + button labels in 4 languages.
import { CONTACT, type PLang } from "./config";
const WA_TEXT: Record<PLang, string> = { he: "שלום אבשי, הגעתי מהאתר — ", en: "Hello Avshi, I found you on the website — ", ru: "Здравствуйте, Авши! Пишу с сайта — ", it: "Buongiorno Avshi, vi ho trovato sul sito — " };
export const waLink = (lang: PLang) => "https://wa.me/" + CONTACT.wa + "?text=" + encodeURIComponent(WA_TEXT[lang]);
export const telLink = "tel:+" + CONTACT.wa;
export const mailLink = "mailto:" + CONTACT.email;
export const formLink = (lang: PLang) => "/request?lang=" + lang;
export const LOCAL_PHONE = "050-5231042";
export const CL: Record<"wa" | "call" | "form" | "mail", Record<PLang, string>> = {
  wa: { he: "וואטסאפ", en: "WhatsApp", ru: "WhatsApp", it: "WhatsApp" },
  call: { he: "התקשרו", en: "Call", ru: "Позвонить", it: "Chiama" },
  form: { he: "טופס פנייה", en: "Contact form", ru: "Форма запроса", it: "Modulo di contatto" },
  mail: { he: "מייל", en: "E-mail", ru: "E-mail", it: "E-mail" },
};
