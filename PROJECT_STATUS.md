# Rabtelo project status

type: web application
repo: https://github.com/mafzalkalwardev/rabtelo
visibility: private
deployment: not configured

## Completed in this repository

- The current Agent Line application source was synced from upstream `main` commit `635f6a8` on 2026-12-03.
- Rabtelo public landing page, sign-in experience, metadata, social cards, and product identity are applied.
- Public home (`/`) is separate from sign-in (`/login`) and the protected staff desk (`/desk`).
- Admin and agent surfaces include call desk, customers, call history, SIM lines, connection setup, reports, and setup guidance.
- Demo agents and fabricated SIM line defaults are not part of the current source snapshot.
- GitHub `main` on this repository contains the initial application snapshot; continue work on this repository for Rabtelo-specific changes.

## Readiness and remaining work

- No Rabtelo production hostname or deployment target is configured. Set `NEXT_PUBLIC_SITE_URL` and deployment-specific portal/PBX settings before publishing.
- The laptop bridge source still contains Agent Line environment addresses. Replace these with deployment configuration and review the private network path before shipping the bridge from a Rabtelo host.
- At the time of this sync, Agent Line upstream issues #7 (call lifetime/hang-up acceptance) and #8 (browser audio) remained open. Their latest code fixes are included, but this repository contains no live acceptance evidence for Rabtelo.
- Infinix X697 / Android 11 with Voice SIP Agent 0.4.3 failed to open call-audio capture using both tested audio methods. Use a verified SIP/GSM gateway or another supported handset path, then prove a sustained answered call, browser hang-up, cleared Asterisk channels, and two-way audio before production use.
- The legacy SQLite filename `data/agent-line.db` and some internal runtime identifiers remain for compatibility. Plan any rename as a database migration; do not casually move a live database.

## Release gate

The code transfer and brand pass are complete. Rabtelo is not marked production-ready until deployment settings are isolated from Agent Line and the chosen phone/GSM route passes live acceptance. See [`docs/CALL_RELIABILITY_PLAN.md`](docs/CALL_RELIABILITY_PLAN.md) and [`docs/RUNBOOK.md`](docs/RUNBOOK.md).
