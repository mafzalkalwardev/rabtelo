# Rabtelo runbook

This runbook covers a controlled development setup. A production call desk needs a private, reachable Asterisk/phone network and a gateway profile that has passed live acceptance.

## Requirements

- Node.js 22 or newer.
- Docker Engine or Docker Desktop.
- A supported SIP endpoint or multi-SIM GSM gateway reachable by Asterisk.
- Chromium-based browser and a microphone/speaker setup for each operator as required by the chosen connection.

## Local setup

1. Copy `.env.example` to `.env`.
2. Generate unique random values for `SESSION_SECRET` and `AMI_SECRET`; set `ADMIN_USERNAME` and a unique `ADMIN_PASSWORD`.
3. Set `ASTERISK_EXTERNAL_IP` to the address that Asterisk should advertise to local test endpoints. Do not use `127.0.0.1` when endpoints connect from another device.
4. Set `NEXT_PUBLIC_SITE_URL` only when you have the intended public or office URL. Leave the gateway values unset until you configure the real device.
5. Install and start:

   ```bash
   npm ci
   docker compose up -d --build
   npm run dev
   ```

6. Open the portal at `http://127.0.0.1:3000`. Sign in using the first-run administrator values. Create agent accounts and configure real SIM lines and the phone connection under Admin.
7. Complete the browser certificate/WebSocket step described by the selected Asterisk profile before registering endpoints.

The database starts with empty real-workspace records; it does not provide demo accounts or sample SIM numbers. Keep `.env` local and backed up through a secure process.

## Setup guide downloads

`npm run fetch-setup-downloads` fetches pinned setup assets defined in `scripts/setup-downloads.manifest.json`. The manifest includes upstream sources and checksums where available. The generated files under `data/setup-downloads/` are ignored by git. Review source licenses and update `setup-packs/THIRD_PARTY_NOTICES.md` when changing bundled third-party tools.

Do not distribute relay private keys, gateway passwords, admin passwords, or customer data through setup downloads.

## Checks

```bash
npm run lint
npm test
npm run build
```

These checks validate application code only. They do not prove registration, carrier call setup, sustained call lifetime, hang-up behavior, or audio quality on a phone/gateway.

## Deployment requirements

No Rabtelo production hostname is configured in this repository. Before deployment:

1. Choose and configure the Rabtelo hostname; set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin.
2. Make laptop bridge/update URLs and Asterisk/PBX addresses deployment-configurable. The imported bridge currently contains Agent Line-specific endpoints and must not be shipped unchanged from a Rabtelo host.
3. Keep the portal, Asterisk, gateway, and relay on an explicitly designed private network. Do not expose AMI, SIP, RTP, AudioSocket, or SSH relay ports broadly to the internet.
4. Provision unique production secrets outside git and configure a backed-up, access-controlled production database.
5. Run the hardware acceptance sequence in `CALL_RELIABILITY_PLAN.md` using an approved test destination.
6. Verify logs and UI show the same call state; hold an answered call, hang it up from the browser, confirm the exact Asterisk channel clears, and verify intelligible two-way audio.

Do not point Rabtelo at the existing Agent Line host or reuse its test credentials. Do not announce the service as production-ready until all deployment and hardware checks pass.

## Operations

- Preserve application, Asterisk, and gateway logs with credentials and customer numbers redacted.
- Monitor Asterisk registration, AMI connectivity, bridge health, RTP activity, database disk space, and backup success.
- On a stale UI state, compare it with Asterisk before clearing a call or SIM as idle.
- For a call-path failure, follow `CALL_RELIABILITY_PLAN.md`; do not repeat calls to customer numbers as a diagnostic.
