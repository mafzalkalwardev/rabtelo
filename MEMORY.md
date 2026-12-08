# Rabtelo engineering memory

## Decisions

- Product name: **Rabtelo**, a working coined name inspired by *rabta* (connection) and telephone. Trademark/domain clearance is not recorded here.
- Asterisk owns call signaling and media. Keep telephony control in the existing Asterisk path; do not add a competing SIP implementation.
- Administrator-created accounts only. New workspaces must not seed demo users, customers, or pretend SIM line numbers.
- Store runtime credentials in the environment. Never store gateway or session secrets in SQLite or tracked Asterisk configuration.
- Keep the legacy `data/agent-line.db` default path and internal runtime identifiers stable until a reviewed migration exists.
- Use the existing free stack: Next.js, TypeScript, SQLite/Drizzle, Asterisk, and Vitest.

## Imported call-path findings

- Rabtelo's current app source is synced from Agent Line `main` at `635f6a8` (2026-12-03), including exact-channel hang-up and safer call-state handling changes.
- On the tested Infinix X697 / Android 11 with Voice SIP Agent 0.4.3, both tested audio methods failed to create the cellular call `AudioRecord`; the app ended answered GSM calls locally. A UI or relay change alone cannot grant Android's privileged call-capture permission.
- Use a verified GSM/SIP gateway or a handset/app path whose call audio is supported, then prove sustained RTP, browser hang-up, line release, and two-way sound. A passing unit test is not hardware acceptance.
- On the shop timezone side, timestamps and “today” views use `America/New_York` in user-facing contexts. Keep timezone formatting explicit; do not rely on a server's default timezone.

## Repository status

The Rabtelo code snapshot is private and has no production deployment target yet. Its deploy hostname, bridge update URL, Asterisk address, and secret values must be configured for this repository before launch. See `PROJECT_STATUS.md` and `docs/RUNBOOK.md`.
