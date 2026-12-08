# Rabtelo architecture

Rabtelo is a Next.js portal backed by SQLite and Asterisk. The portal owns accounts, customer context, line configuration, call workflow, and history. **Asterisk owns SIP signaling and call media.** Rabtelo must not become a second PBX.

## Application surfaces

- `app/page.tsx` — public product homepage.
- `app/login/page.tsx` — sign-in route; accounts are provisioned by an administrator.
- `app/desk/page.tsx` — authenticated agent call desk.
- `app/admin/*` — administrator overview, agents, lines, connection, setup, reports, customers, and call history.
- `app/api/[...slug]/route.ts` and `lib/http.ts` — JSON API routing and request handling.
- `components/providers.tsx` — session bootstrap and role-aware application shell.

## Call control and media

The portal requests call actions through `lib/runtime.ts`. The runtime coordinates application state with Asterisk through AMI, renders configuration from stored settings, and tracks specific Asterisk channels. Outbound calls use the selected connection and configured line; inbound calls are routed by Asterisk. The selected GSM gateway or phone supplies the carrier leg and SIM identity.

`lib/call-audio-server.ts`, `components/use-call-audio.ts`, and `lib/audio-packet.ts` implement the optional call-audio relay path. This code must be tested with the target hardware; a socket connection or packet count does not prove intelligible two-way audio.

`asterisk/conf/` holds configuration templates. `asterisk/entrypoint.sh` substitutes environment-only values when Asterisk starts. The laptop relay in `asterisk/sip-bridge/` is part of the phone connection, not an independent SIP service; its deployment addresses still need to be made specific to Rabtelo before production.

## Persistence

`lib/db.ts` opens the SQLite database at `DATABASE_PATH` when set. The existing fallback is `data/agent-line.db` for compatibility with the source application. Plan a migration before changing the filename on an installation with data.

Tables cover administrator/agent users, SIM slots, customers, calls, and non-secret settings. Gateway, AMI, session, admin, and phone credentials are not database settings. Live channel state is tracked in the server process and reconciled against Asterisk; it must not be guessed from stale browser state.

## Call lifecycle

1. The agent requests an outbound call; Rabtelo normalizes the destination and selects an available configured line.
2. The runtime records the call and asks Asterisk to originate the appropriate configured leg.
3. Asterisk events update call and line state in the portal; the UI shows customer context and call controls.
4. Hang up targets the tracked channel. The UI must remain active until Asterisk confirms that the call ended.
5. The call result and agent notes are stored with the call record.

Inbound call routing, SIM selection, and call recording/retention are controlled by the configured Asterisk and gateway setup. Do not assume a hardware profile that has not been accepted.

## Development and operations

- `npm run lint` — TypeScript check.
- `npm test` — Vitest suite.
- `npm run build` — optimized Next.js build.
- `docs/RUNBOOK.md` — local setup and deployment conditions.
- `docs/CALL_RELIABILITY_PLAN.md` — live call acceptance criteria.
