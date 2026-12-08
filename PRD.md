# Product requirements — Rabtelo

## Problem

Pakistani ecommerce staff need to place and receive customer calls reliably, identify the GSM line carrying each call, and keep order context and follow-up details with the call. A workspace administrator must be able to configure the team and real phone lines without editing the database by hand.

## Users

- **Workspace administrator:** creates staff accounts, configures lines and the phone connection, checks reports, and maintains customer records.
- **Calling agent:** uses an assigned line to handle calls, view customer/order context, record the outcome, and leave follow-up notes.

There is no public sign-up. The administrator provisions users.

## Product behavior

- A public landing page routes visitors to the existing-account sign-in.
- The agent desk shows live call and line state, call controls, customer context, outcomes, and notes.
- Administrators manage agents, ten available SIM slots, connection settings, setup instructions, reports, call history, and customers.
- Phone/gateway configuration determines real call behavior. Asterisk owns SIP and media; Rabtelo orchestrates the workflow and displays state.
- Customer numbers are normalized for Pakistani calling, while international destinations require explicit confirmation where the current call rules require it.
- Fresh installs do not seed demo users, fake customers, or made-up SIM numbers.
- Call records preserve agent, customer, direction, line, timing, result, and notes where supplied.

## Reliability requirements

- A connected call remains active until the browser hang-up action or the remote/carrier side ends it. Server state must not be inferred from a failed status query.
- Hang up must target the exact call channel and confirm channel release before presenting the line as free.
- Validate each selected phone/gateway with an answered call, sustained media, browser hang-up, and two-way audio before marking that deployment ready.
- Asterisk, the GSM gateway, and the portal must be on a network path designed for SIP/RTP. Do not expose unauthenticated telephony ports to the public internet.

## Out of scope

Rabtelo does not add a second SIP stack, SMS/WhatsApp marketing, predictive dialing, caller-ID replacement, or hidden/root Android permission workarounds.

## Acceptance

- Admin can create an agent and assign a configured line.
- Agent can sign in and use the desk, customers, and call history allowed by their role.
- Test calls show the correct line and customer context, save outcome/notes, and release the exact call when hung up.
- Call lifetime, stable RTP, two-way audio, and return-to-idle behavior pass on the specific hardware intended for production.
- Lint, automated tests, and production build pass; secrets and live customer data remain out of git.
