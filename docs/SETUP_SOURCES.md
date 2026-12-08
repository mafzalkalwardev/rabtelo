# Setup guide sources

This document maps setup-guide topics to their implementation. Do not add credentials or live customer data to the guide.

| Topic | Source |
| --- | --- |
| Agent accounts | `components/admin/agents-page.tsx`, `lib/runtime.ts` |
| SIM line records and prefixes | `components/admin/sim-lines-page.tsx`, `lib/runtime.ts`, `lib/numbers.ts` |
| Phone/gateway connection | `components/admin/connection-page.tsx`, `lib/runtime.ts`, Asterisk templates in `asterisk/conf/` |
| Office laptop bridge | `asterisk/sip-bridge/laptop-client.py`, `setup-packs/`, `docs/LAPTOP_ACCEPTANCE.md` |
| Downloaded setup assets | `scripts/setup-downloads.manifest.json`, `scripts/fetch-setup-downloads.mjs` |
| Asterisk certificate and ports | `docker-compose.yml`, `docs/RUNBOOK.md` |
| Call and line state | `lib/runtime.ts`, `lib/runtime-channel.ts`, `components/desk.tsx` |
| Browser call audio | `components/use-call-audio.ts`, `lib/call-audio-server.ts`, `lib/audio-packet.ts` |
| Live acceptance | `docs/CALL_RELIABILITY_PLAN.md` |

Setup downloads are generated under ignored `data/setup-downloads/`. Review upstream licenses and checksums when changing the manifest. Bridge URLs and Asterisk addresses must be parameterized for the Rabtelo deployment before publishing downloads.
