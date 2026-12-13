# Handover — 13/12/2026 13:40 · Silitex CRM: Desk threads, technical documents, TDS/SDS checklist, website IT/RU audit

New chat: connect `C:\silitex-crm` (and `C:\sapirim-hub`, `C:\SinkS\content-studio` if needed), run `git pull` first. Live: CRM https://silitex.marble-art.co.il · website https://www.sapirim.com · Supabase project `vyexqydmczwujvxgrqni` · Vercel team `sapirim`.

## Done this session (pushed)

| Item | Version · commit |
|---|---|
| Content Studio: PIN login (`STUDIO_PIN`), log-out button | studio v1.7.0 · e742adb |
| Content Studio: Sapirim writing rules (גומי, no prices, no food claims) | studio v1.7.1 · 16b671e |
| Article from a Desk answer, 4 languages, own page, video data for Google | v1.63.0 · 41d2b7a |
| Fix: article pages 404 | v1.63.2 · ce2ea71 |
| Sapirim Hub calendar: one card per post, per-brand rules (Facebook manual, Instagram skipped for Sapirim) | hub v0.55.0 · 5a7a30d |
| Desk threads: follow-up in the same thread, close, send again, read stamp | v1.64.0 · e079183 |
| Project card: all Desk answers + sample order from the answers | v1.65.0 · 32284cc |
| Technical documents /techdocs: library, ZIP, read into knowledge base | v1.66.0 · adde6b6 |
| Public TDS / SDS downloads www.sapirim.com/<lang>/documents | v1.67.0 · a33ba9d |
| Sheet kind read from its text, footer is not a price, Ask Silitex reads the documents | v1.68.0 · e2eb99c |
| Technical documents own menu line; read again; priced file to price list | v1.68.2 · 93eb6b4 |
| Documents checklist /desk/docs: 205 website products x TDS / SDS, upload per product, CSV | v1.69.0 · 32bf8d3 |
| Checklist: take back / put back an uploaded sheet; website IT / RU texts (Silitex range, technologies, cosmetics, typical questions) | v1.70.0 · 8a139ff |

## Found in the data

- Checklist today: TDS 6 / 205, SDS 10 / 205. Question with the checklist button is on the Desk of Federica + Eleonora since 13/12/2026 12:44 (id `fq-dmxlpvkzs`), not read yet.
- 22 sheets are published for download (10 TDS, 12 SDS). 12 of them have no product name ("Other documents").
- Published sheet `ANTIFOAM 30 FG C2194` may be a food-grade product (site rule: no food).
- FAQ shows one video because only the E900 answer is published. Car-care answer `fq-013` has its clip but is still a draft; its article is live.
- Website menu is the same in he / en / it / ru. Hebrew-only by design: two older Hub articles. Product catalogue text is English in every language.
- The Italian and Russian website texts added in v1.70.0 are machine translations, not yet read by a native speaker.

## Not tested (behind the login)

Checklist upload and the new remove / put back buttons · Desk thread buttons, reminder mail, read stamp · sample order from answers · Hub calendar cards · visitor file download on /documents · Ask Silitex blank page (not reproduced).

## 🔴 AFTER THE BREAK — tasks

1. Publish the car-care answer to the FAQ: CRM → C · Silitex Desk → Publish to website → car-care card → Publish on www.sapirim.com, then check the clip on www.sapirim.com/he/faq.
2. Edit the Desk question to Federica (My Desk → Waiting for Silitex → Edit) and delete the last line "Button on the question: Open the documents checklist".
3. Decide on the published sheet ANTIFOAM 30 FG C2194 in CRM → Technical documents: keep it on www.sapirim.com or take it off (food-grade rule).
4. Download one sheet as a visitor on www.sapirim.com/he/documents to confirm the public download works.
5. When Federica uploads her first sheet on silitex.marble-art.co.il/desk/docs: check the green mark and the counter, then test the remove and put back buttons once.
6. Ask Federica to read www.sapirim.com/it/industries/textile and www.sapirim.com/it/technologies before showing the Italian site to the Silitex owners.
7. Open Ask Silitex in the CRM after Ctrl+F5; if the page is still blank, send the red lines from the browser console.
8. Test the Desk thread buttons on one answered question (follow-up, close, send again) in CRM → My Desk.
9. Test "sample order from all the answers" on project SPR-0002 in CRM → Projects.
10. Check the new one-card-per-post calendar in the Sapirim Hub (hub.marble-art.co.il/calendar) and send a screenshot if something is wrong.
11. Write and publish articles for the other live answers in CRM → Publish to website (read the Italian / Russian once).
12. Show Federica and the Silitex owners www.sapirim.com/it/articles and ask them to link the site.

## Ferrari queue (ideas, not started)

1. Product name on every sheet (quick): match the 12 "Other documents" to their products, so each product page on www.sapirim.com shows its own TDS / SDS download button. Benefit: a visitor on a product page gets the sheet in one click. Worth building.
2. Weekly checklist digest to Federica (quick): the Friday mail adds "TDS x / 205 · SDS y / 205 · n new this week" with the checklist button. Benefit: she is reminded without a new question from Avshi. Worth building once she starts uploading.
