// share-kit.ts (src/portal/share-kit.ts) · created 09.12.2026 06:15 (Asia/Jerusalem) — v1.51.0 📤 ready texts of the Share kit (Italian + English) for Silitex staff and agents. Wording rule: no "authorised / exclusive distributor" claim until an agreement exists — "Silitex silicones in Israel".
export const SITE = { it: "https://www.sapirim.com/it", en: "https://www.sapirim.com/en" } as const;
export type KitText = { k: string; title: string; it: string; en: string };
export const KIT_TEXTS: KitText[] = [
  { k: "one", title: "One sentence",
    it: "Per i clienti in Israele: i siliconi Silitex sono presentati da Sapirim (Avshi Sapir) su www.sapirim.com — schede prodotto, equivalenze e un assistente AI in ebraico, inglese, russo e italiano.",
    en: "For customers in Israel: Silitex silicones are presented by Sapirim (Avshi Sapir) at www.sapirim.com — product pages, equivalents and an AI helper in Hebrew, English, Russian and Italian." },
  { k: "sig", title: "E-mail signature line",
    it: "Israele: Sapirim — www.sapirim.com/it",
    en: "Israel: Sapirim — www.sapirim.com/en" },
  { k: "li", title: "LinkedIn post",
    it: "Silitex in Israele 🇮🇹🇮🇱\nIl nostro partner Sapirim ha aperto www.sapirim.com: la gamma Silitex per cosmetica, detergenza, trattamento acque, vernici e processi industriali, con equivalenze ai prodotti dei grandi produttori e un assistente AI che risponde dai nostri dati tecnici.\nSe avete clienti o colleghi in Israele, condividete il link: https://www.sapirim.com/it\n#Silitex #silicones #Israel",
    en: "Silitex in Israel 🇮🇹🇮🇱\nOur partner Sapirim has opened www.sapirim.com: the Silitex range for cosmetics, detergency, water treatment, coatings and industrial processes, with equivalents to the major producers' grades and an AI helper that answers from our technical data.\nIf you have customers or colleagues in Israel, please share the link: https://www.sapirim.com/en\n#Silitex #silicones #Israel" },
  { k: "wa", title: "WhatsApp / e-mail to a contact",
    it: "Buongiorno, per i siliconi Silitex in Israele il riferimento è Sapirim (Avshi Sapir). Trovate prodotti, equivalenze e contatti qui: https://www.sapirim.com/it",
    en: "Hello, for Silitex silicones in Israel the contact is Sapirim (Avshi Sapir). Products, equivalents and contact details are here: https://www.sapirim.com/en" },
];
