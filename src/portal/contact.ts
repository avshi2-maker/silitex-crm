// contact.ts (src/portal/contact.ts) · updated 25.12.2026 18:15 (Asia/Jerusalem) — v1.96.0 🌍 en / it / ru: company texts speak to customers worldwide (no 'Israel'), phone as +972 · created 06.12.2026 11:00 (Asia/Jerusalem) — v1.27.0 one place for the portal contact links (WhatsApp / call / mail / form) + button labels in 4 languages.
import { CONTACT, type PLang } from "./config";
const WA_TEXT: Record<PLang, string> = { he: "שלום אבשי, הגעתי מהאתר — ", en: "Hello Avshi, I found you on the website — ", ru: "Здравствуйте, Авши! Пишу с сайта — ", it: "Buongiorno Avshi, vi ho trovato sul sito — " };
export const waLink = (lang: PLang) => "https://wa.me/" + CONTACT.wa + "?text=" + encodeURIComponent(WA_TEXT[lang]);
export const telLink = "tel:+" + CONTACT.wa;
export const mailLink = "mailto:" + CONTACT.email;
export const formLink = (lang: PLang) => "/request?lang=" + lang;
/** the number as a visitor can dial it: local on the Hebrew pages, international on the others */
export const phoneFor = (lang: PLang) => (lang === "he" ? "050-5231042" : "+972 50-523-1042");
/** one line under the contact buttons (not on the Hebrew pages) */
export const SUPPLY: Record<PLang, string> = { he: "", en: "Made in Italy by Silitex · Shipping worldwide on request", ru: "Производство Silitex, Италия · Доставка по всему миру по запросу", it: "Prodotto in Italia da Silitex · Spedizioni in tutto il mondo su richiesta" };
export const CL: Record<"wa" | "call" | "form" | "mail", Record<PLang, string>> = {
  wa: { he: "וואטסאפ", en: "WhatsApp", ru: "WhatsApp", it: "WhatsApp" },
  call: { he: "התקשרו", en: "Call", ru: "Позвонить", it: "Chiama" },
  form: { he: "טופס פנייה", en: "Contact form", ru: "Форма запроса", it: "Modulo di contatto" },
  mail: { he: "מייל", en: "E-mail", ru: "E-mail", it: "E-mail" },
};
