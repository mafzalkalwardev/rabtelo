<p align="center">
  <img src="docs/media/logo.svg" alt="Rabtelo" width="240">
</p>

# Rabtelo

**Rabtelo is a calling desk and customer workspace for Pakistani ecommerce teams.** It helps staff work with assigned GSM lines, customer and order records, call history, and follow-up notes in one place.

The application uses a Next.js portal and Asterisk. Asterisk owns call setup and media; Rabtelo does not add a parallel SIP, messaging, or predictive-dialing service. A compatible phone or GSM gateway must be configured and tested for the deployment.

**Repository:** [mafzalkalwardev/rabtelo](https://github.com/mafzalkalwardev/rabtelo)

**Deployment:** No Rabtelo production URL is configured yet.

## Product areas

- **Public home and sign-in:** `/` introduces the product; `/login` is for administrator-created accounts.
- **Agent calling desk:** `/desk`, with live line state, call controls, customer context, outcomes, and notes.
- **Customer workspace:** search and maintain customer and order details.
- **Administration:** manage staff, SIM lines, phone connection, setup, reports, call history, and customers.
- **Call records:** associate activity with the agent, line, customer, result, and follow-up note.

New installations start without demo agents or made-up SIM numbers. Administrators create real accounts and configure real lines before staff can use the desk.

## Current readiness

The current code snapshot includes the latest Agent Line implementation from upstream commit `635f6a8`, with Rabtelo landing, login, and product branding applied. The source project's Infinix call-lifetime and browser-audio acceptance issues are still open. The tested Infinix X697 / Android 11 path failed to open call-audio capture with both tested SIP audio methods. Do not treat a successful build or simulated test as proof that the GSM route is production-ready. See [call reliability](docs/CALL_RELIABILITY_PLAN.md).

## Requirements

- Node.js 22 or newer.
- Docker Engine / Docker Desktop for the bundled Asterisk service.
- A supported SIP endpoint or compatible GSM gateway on a network Asterisk can reach.
- A current Chromium-based browser for each operator.

## Run locally

1. Copy `.env.example` to `.env`.
2. Set a long random `SESSION_SECRET`, `AMI_SECRET`, `ADMIN_USERNAME`, and `ADMIN_PASSWORD`. Set `ASTERISK_EXTERNAL_IP` to the host or LAN address advertised to the endpoints.
3. Install dependencies and start Asterisk:

   ```bash
   npm ci
   docker compose up -d --build
   ```

4. Start the portal:

   ```bash
   npm run dev
   ```

5. Open `http://127.0.0.1:3000` and sign in with the admin credentials from the local environment. Add agents and configure actual SIM lines and the phone connection in Admin before placing a call.

The first-run administrator is created from the environment. Store secrets in the host environment or a local ignored `.env` file; never commit them. Follow [the runbook](docs/RUNBOOK.md) for gateway configuration, certificates, setup downloads, and deployment checks.

## Development checks

```bash
npm run lint
npm test
npm run build
```

The test suite covers application logic. It does not certify a specific handset, gateway, carrier, or two-way audio path. Hardware acceptance is documented separately.

## Architecture and operations

- [Architecture](docs/ARCHITECTURE.md)
- [Runbook](docs/RUNBOOK.md)
- [Multi-SIM gateway setup](docs/GSM_GATEWAY_QUICKSTART.md)
- [Call reliability and acceptance](docs/CALL_RELIABILITY_PLAN.md)
- [Project status](PROJECT_STATUS.md)
- [Security policy](SECURITY.md)

## About the name

Rabtelo is a working product name coined around *rabta* (connection) and telephone. Trademark and domain availability have not been established.

## Creator

Muhammad Afzal Kalwar — [GitHub](https://github.com/mafzalkalwardev) · [Portfolio](https://mafzalkalwardev.github.io)
