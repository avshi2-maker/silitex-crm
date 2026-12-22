# Handover — 22/12/2026 09:10 · False Guardian block fixed (login screen)

Live: Silitex CRM + www.sapirim.com **v1.92.4 · e550ffc**. Sapirim Hub unchanged (v0.63.0 · ff1b800).
Read together with `docs/HANDOVER_22122026.md` (same morning): its 8 tasks are still open and are not repeated here.

## Done this session (pushed)

| Item | Version · commit |
|---|---|
| Login screen shows only the sign-in box; nothing calls the CRM API before sign-in (also on /request and /survey) | v1.92.4 · e550ffc |
| Guardian block of 54.183.149.156 removed; no active blocks left | DB only |

## Found in the data

- The blocked address behaves like Vercel's screenshot robot (HeadlessChrome, US, addresses 54.183.149.156 and 13.57.148.235): it opens the CRM shortly after every release. The old login page made 3 refused calls per visit; many releases in one hour passed the Guardian limit of 20.
- Guardian rules were not changed and no address was put on an allow list.
- Seen in the local test after sign-in: React warning #418 (text differs between server and browser) on the CRM home page. Not investigated, no visible damage.

## 🔴 AFTER THE BREAK — tasks

### Silitex CRM
1. After the next day with several releases: confirm no new "כתובות נחסמו אוטומטית" mail came for 54.183.149.156 or 13.57.148.235 (silitex.marble-art.co.il/guardian).
2. Ask the bot to check the other apps that carry the Guardian Kit for the same fault: CRM calls made from the login screen before sign-in.

## Ferrari queue — ideas

1. Guardian mail says in plain words who the address probably is (Vercel robot / scanner / unknown) and which pages it knocked on. Effort: quick.
