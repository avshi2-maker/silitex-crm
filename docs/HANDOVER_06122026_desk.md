# Handover — 06/12/2026 13:00 · Silitex Desk (Federica answers inside the CRM) — spec approved, build after the break

## Done this session (pushed)
| Item | Version · commit |
|---|---|
| llms.txt + home meta description + Organization data carry the pitch, industry pages, technologies | silitex-crm v1.29.1 · 16f4c32 |
| Mock-up "Silitex Desk — Federica Q&A in the CRM" (4 screens: how it works · Avshi · Federica · prospect review) | https://claude.ai/artifact/T7QXEtDSwXbTUj1bEGTwEF |

## Found in the data
- Partner login exists (name + PIN, `PARTNER_PINS`): Federica used it 12 times, last 13/10/2026. Not re-tested with her PIN.
- Question register = `meeting_actions` rows under meeting `reg-silitex` (`src/lib/fq.ts`, owner page `/federica`): 51 questions — 25 answered, 8 asked, 11 new, 7 closed. Federica cannot see it.
- Her answers are NOT in the knowledge base (`kb_docs` 161 documents, none from the register).
- Silitex catalogue match for the hand-sanitizer article: PEG-12 DIMETHICONE = PO667; Bis-PEG-18 Methyl Ether Dimethyl Silane = no Silitex product; CHERIOGEL not in the CRM catalogue.

## Approved spec (Avshi 06/12/2026)
- **A. All five upgrades:** answer-first check in the knowledge base · one short daily mail to Federica · answers file themselves (TDS → product card, price → price list, project answer → #SPR card) · ask by voice from the phone · she can ask Avshi too.
- **B. Fresh start:** new questions marked "new" in a different colour / font; the 19 open questions (8 asked + 11 new) loaded as pending; a strip on top for Federica: "please fill and send at your own pace".
- **C. Ticker with a date stamp** on every question and every answer.
- **D. Prospect review:** each potential customer shows its website + a short explanation (ex-customer, products sold in the past …) + a star grade.
- Every AI output: token + cost meter and the 5-button export bar. Trust rule unchanged: no source = a person answers.

## 🔴 AFTER THE BREAK — tasks
1. Avshi: ask Federica to log in once from her home computer to https://silitex.marble-art.co.il (partner login) and confirm it opens
2. Avshi: decide where Federica's daily "questions wait" mail goes — her private address or her Silitex one
3. Avshi: decide if Federica may forward a question to a colleague (lab / Eleonora) who then needs a login
4. Claude: build Silitex Desk part 1 — Federica's desk page (partner access) + Avshi's ask page, on the existing register; 19 open questions as pending; "new" colour; date-stamp ticker on each question and answer; top strip for Federica
5. Claude: Silitex Desk — save every answer to the knowledge base with "Federica, date" + answer-first check before a question is sent
6. Claude: Silitex Desk — daily mail to Federica, phone alert to Avshi through the Hub, answers filed to product card / price list / #SPR project
7. Claude: Silitex Desk — ask by voice from the phone (voice inbox → Desk) and "Ask Avshi" from Federica's side
8. Claude: Prospect review — each prospect with website, short history (ex-customer, products sold before), star grade, AI product proposal, Federica's mark + note
9. Avshi: hand-sanitizer article — ask Federica for the TDS + D4/D5/D6 statement of PO667 and whether CHERIOGEL is sold as a finished gel (first two questions for the Desk)

## Ferrari queue
- Publish the hand-sanitizer article under /he/articles once PO667 data and sources are in (needs Avshi's approval before it goes live).
