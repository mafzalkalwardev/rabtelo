# Rabtelo agent instructions

- Read `PROJECT_STATUS.md`, `MEMORY.md`, `DESIGN.md`, `SECURITY.md`, and the relevant sections of `docs/RUNBOOK.md` before changing product code.
- Asterisk owns every call. Do not add an independent SIP, WhatsApp, SMS, predictive-dialing, or caller-ID-replacement stack.
- Keep gateway, AMI, session, admin, and relay secrets in environment variables or an approved secret store. Never commit real credentials, customer data, or private test numbers.
- Do not add sample agents or pretend SIM data to the production seed. New workspaces start with empty real line records and administrator-created users.
- Do not claim handset or carrier acceptance from unit tests. A human-approved test endpoint must answer and the call path must pass the written acceptance checks.
- Keep agent, admin, login, and public landing routes consistent with `DESIGN.md`; preserve keyboard access and reduced-motion support.
- Keep the app's legacy database filename and telephony identifiers stable until an explicit migration is prepared.
- Before editing Next.js route/layout/metadata code, read the matching guide from the installed Next.js docs in `node_modules/next/dist/docs/`.
- Use `docs/agents/issue-tracker.md` and `docs/agents/triage-labels.md` for this repository's GitHub issues. Do not reuse Agent Line issue numbers as Rabtelo issues.
- Keep environment files, generated setup downloads, databases, certificates, and private relay keys out of git; `.gitignore` is the source of truth.
