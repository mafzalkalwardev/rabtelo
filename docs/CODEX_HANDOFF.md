# Rabtelo engineering handoff

Rabtelo is a Pakistani ecommerce calling desk and customer workspace. This repository contains the current application code synced from Agent Line upstream commit `635f6a8`, plus Rabtelo branding and a public landing/sign-in experience.

## Product rules

- Asterisk owns calls and media; do not add a second SIP stack or messaging/predictive-dialing system.
- Real accounts and SIM lines are configured by an administrator. Do not add fake production data.
- Keep gateway, AMI, session, admin, phone, and relay secrets outside git and chat.
- Do not test against customers. Use only an operator-approved test destination and a person available to answer.
- Do not report a live call as accepted based only on code, a build, a simulation, or a no-answer attempt.

## Current readiness

- Landing route `/`, sign-in `/login`, agent desk `/desk`, admin under `/admin/*`.
- No Rabtelo production hostname is set.
- Infinix X697 / Android 11 with Voice SIP Agent 0.4.3 failed the call-audio capture path under both tested audio methods. A supported gateway or verified handset is needed before media acceptance.
- The bridge still has Agent Line endpoint values and needs deployment configuration before it is served from Rabtelo.
- Live acceptance requirements are in `CALL_RELIABILITY_PLAN.md`; deployment requirements are in `RUNBOOK.md`.

## Next deployment work

1. Configure the canonical Rabtelo origin, Asterisk address, bridge/update URLs, firewall, and secret manager.
2. Confirm the actual gateway model and its SIP/SIM-selection behavior.
3. Prove registration, a 60-second answered call, exact browser hang-up, channel release, and intelligible two-way sound.
4. Record sanitized evidence and then update readiness documentation.

Never copy old host credentials, test numbers, or a production environment file from another deployment into this repository.
