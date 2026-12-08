# Handover — 08/12/2026 13:25 · sapirim.com new look, products filter, presentations, indexing

## Done this session (pushed)
| Item | Version · commit |
|---|---|
| New look on www.sapirim.com: navy + blue, photo hero with silent hair clip, 14 industry photo tiles (+ leather, oil & gas, print), technologies, Silitex ISO band, navy contact band and footer (street address and dealer number removed) | v1.38.0 · 9c96101 |
| Public FAQ in Hebrew / Russian / Italian, internal sales notes removed; smaller floating contact buttons | v1.38.1 · ca0e7e1 |
| Foam-control band (3 pictures + silent clip) on home and six antifoam industries; FAQ: question 42 back, food mentions removed, food-contact question hidden | v1.39.0 · 02073ab |
| Light-green page background; footer Facebook link = silicones page | v1.39.1 · 61ee4f0 |
| Products page: fast filter for all 205 products (search, family tabs, antifoam sub-tabs, sector), catalogue PDF + TDS request per product; antifoam button opens the antifoams list | v1.40.0 · 35302e3 |
| Clock + date in the top bar; filter labels in Hebrew / Russian / Italian; pack-sizes picture | v1.41.0 · f0b4a81 |
| Presentations page + menu item (LinkedIn embed, then replaced) | v1.42.0 · 8d1d2a7 |
| Presentations: Silitex hair-care talk as a written summary in 4 languages with product links | v1.43.0 · 17c9cc5 |
| SEO: home title without the doubled brand; llms.txt lists antifoams and presentations | v1.43.1 · c9a5e90 |

## Found in the data
- The live site was already open for indexing: robots.txt (AI bots named), sitemap.xml (1,760 pages), llms.txt, "index, follow" on every page.
- The English public FAQ carried internal sales notes (talk track, "this CRM", catalogue gaps); removed on the public site only, CRM copy unchanged.
- The foam clip shows a "KlingAI 4.0" watermark.
- No per-product TDS files on the site; only the four sector catalogues are public.
- Russian and Italian texts written today are unreviewed translations.

## 🔴 AFTER THE BREAK — tasks
1. Bing / IndexNow: open silitex.marble-art.co.il/promo and press the IndexNow ping button (sends all sapirim.com pages to Bing)
2. Google Search Console: property sapirim.com → Sitemaps → submit sitemap.xml, then URL Inspection on https://www.sapirim.com/he → Request indexing
3. Bing Webmaster Tools (bing.com/webmasters): Import from Google Search Console for sapirim.com
4. Vercel → silitex-crm → Firewall → Bot Management: check "AI Bots" is Off or Log, not Deny (otherwise AI crawlers are blocked)
5. Open www.sapirim.com on desktop and phone and check the new look, the products filter and /he/presentations (bot checked test screenshots only)
6. Ask Federica: is the exhibition "Making Cosmetics", the cosmetologist's name, and does Silitex help with regulatory documents (hero text says "מסמכי הרגולציה")
7. Foam clip: export without the KlingAI watermark and send it to replace public/assets/portal/foam.mp4
8. Still open from the morning: add PARTNER_PIN_FEDERICA and PARTNER_PIN_ELEONORA in Vercel, then send the login mail to Federica

## Ferrari queue (parked in the Hub ideas)
- Translate the 205 product descriptions to Hebrew, then Russian / Italian — medium
- Presentations tab with original Silitex decks / videos and Hebrew translation (needs source files from Silitex) — medium
- Restyle the /request contact form to the new look — quick
- Map catalogue products to leather, oil & gas and print pages — medium
- Per-product TDS download when Silitex sends the files — medium
