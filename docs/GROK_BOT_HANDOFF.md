# Remote engineering handoff

Use this page when another coding or operations agent is asked to help with Rabtelo.

1. Read `PROJECT_STATUS.md`, `MEMORY.md`, `AGENTS.md`, `DESIGN.md`, `SECURITY.md`, and `docs/RUNBOOK.md` first.
2. Work only in the Rabtelo repository unless the task explicitly names another checkout.
3. Check the current GitHub branch and working tree before editing; preserve unrelated changes.
4. Never expose credentials, live customer data, personal phone numbers, private host addresses, or relay keys in chat, logs, screenshots, or commits.
5. Asterisk owns calls. Do not add another SIP, messaging, or predictive-dialing stack.
6. Do not place a call unless a controlled test endpoint is approved and someone is available to answer it.
7. Report implementation status separately from physical call acceptance. Use the checklist in `CALL_RELIABILITY_PLAN.md`.

Rabtelo currently has no production hostname. The bridge and phone connection contain environment-specific settings that must be migrated into safe deployment configuration before launch. Do not guess or reuse another deployment's values.
