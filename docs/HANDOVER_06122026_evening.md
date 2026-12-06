# Handover — 06/12/2026 18:55 · Silitex Desk live, Focus map, menu clean-up

## Done this session (pushed)
| Item | Version · commit |
|---|---|
| Silitex Desk: `/mydesk` (Avshi asks, answer-first AI check, voice) · `/desk` (Federica answers) · answers filed to KB / customer / project / Hub task · daily mail · forward to Eleonora by e-mail · prospect review with stars | v1.30.0 · 9a9b20a |
| Federica: direct buttons (equivalents, catalogue, Ask AI) + read-only Website knowledge page `/desk/knowledge` with "this is wrong" → Avshi | v1.30.1 · adbdeae |
| Menu: removed Meetings online, Expo Ready, Principal report (pages kept) | v1.30.2 · 2b14132 |
| Menu: removed Teleprompter | v1.30.3 · 195591f |
| Teleprompter deleted fully (`/notes`, script, Grill-me) · Gaps annex off the menu | v1.30.4 · 871c219 |
| Pipeline rebuilt: open #SPR projects only · weekly report for Federica off the menu · GAP-002 Cetyl Dimethicone = sourced via partner (Teams 03/12/2026) | v1.31.0 · 8684883 |
| Focus map: `/desk/focus` (Federica ticks industries) + `/mydesk` tab "מפת המיקוד" · table `desk_focus` | v1.32.0 · 5c8d835 |
| Focus map numbers from the Potential engine (website scans) · company names OFF by default, owner switch | v1.32.1 · b9041c8 |
| Desk, Focus map, prospects, pipeline follow the CRM language (English added) | v1.32.2 · 4018058 |

## Found in the data
- 25 old answers back-filled into the knowledge base (`ans-<id>`, doc_type ANSWER).
- 7 Silitex tasks from the 16/10/2026 Teams meeting moved into the Desk as pending questions (`fq-m-a6` … `fq-m-a12`). Pending for Silitex now: 23.
- Avshi's own 6 tasks from that meeting were already done in the Hub — nothing added.
- Tables created: `desk_prospects`, `desk_focus` (RLS on, server only).
- The Focus map is NOT shared with Federica yet (share button not pressed). Keep it that way until task 1 is fixed.
- Design mock-up (6 boards): https://claude.ai/artifact/T7QXEtDSwXbTUj1bEGTwEF

## 🔴 AFTER THE BREAK — tasks
### Focus map (silitex-crm)
1. Fix Hebrew inside the Focus map cards: the "Silitex grades matched most" line shows Hebrew equivalent texts (e.g. Rubber, Glass, Heat transfer) on Federica's English page `/desk/focus` — show the Silitex grade name only, no Hebrew, no mixed languages. Do NOT share the map before this is fixed.
2. Add Italian and Russian texts for the Desk (`/mydesk` 3 tabs), Focus map, prospects and pipeline screens — today only Hebrew and English exist.
3. AUDIT every card on `/desk`, `/desk/focus`, `/desk/prospects`, `/desk/knowledge`, `/mydesk` (3 tabs) and `/pipeline` in HE / EN / IT / RU: each card has its own texts, no Hebrew on Federica's side, no mixed languages. Report the list of what was found and fixed.
4. Compare the Focus map numbers with the "Potential — who first" page for 3 industries (rubber 54 of 74, cosmetics 36 of 41, glass 23 of 27) on the live site.
5. Decide: company names visible to Federica in the Focus map — stay OFF (distributor rule) or ON (as in the mock-up).
### Silitex Desk go-live (Avshi)
6. Add Vercel env `DESK_MAIL_TO` = Federica's private e-mail (silitex-crm project) — the daily mail sends nothing until then.
7. Check that `CRON_SECRET` exists in Vercel for silitex-crm (needed by the daily Desk mail).
8. Federica's first login: name + PIN on silitex.marble-art.co.il → tile "Silitex Desk". Her PIN was last used 13/10/2026 — verify it works.
9. First live test: send one real question from `/mydesk`, answer it as Federica, check it lands in the knowledge base, the customer card and Hub My day; test "Ask Eleonora by e-mail" once.
### Leftovers
10. Gaps page `/market/gaps` and old register page `/federica` are hidden but still exist — decide: keep or delete fully.
11. Earlier parked items stay in `docs/IDEAS_PARKING.md` (www.sapirim.com leads plan) and `docs/HANDOVER_06122026.md`.

## Ferrari queue (ideas, not tasks)
- Focus drives the call list: customers in "Strong" industries rise to the top of the customer list with Federica's remark — medium. Build after she ticks.
- Product-match filler: for "Strong" industries the AI proposes a Silitex grade for unmatched customers, marked unverified, Federica confirms — medium.
- Focus on the public site: order of industries on sapirim.com by her ticks — quick, low value until traffic grows.
