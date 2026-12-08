# Multi-SIM GSM gateway setup

Rabtelo's imported Asterisk profile supports a generic IP-based PJSIP gateway peer. The gateway must expose a SIP path Asterisk can reach and a documented way to select the physical SIM/modem for each outbound call. A device that needs a registration per modem, proprietary API control, or a vendor-specific protocol needs an adapter before it is supported.

## Network first

- Place Asterisk and the gateway on the same trusted LAN, or provide a private routed VPN between them.
- Reserve addresses for Asterisk and the gateway.
- Use the gateway manual to confirm SIP transport/port, authentication, codec, RTP range, inbound DID format, and outbound per-SIM selection syntax.
- Allow only the required peers through firewalls. Never expose unauthenticated SIP/RTP or AMI broadly to the public internet.

## Configure Rabtelo

1. Sign in as a workspace administrator.
2. In **SIM lines**, enter each real customer-facing SIM number and the exact dial prefix/terminator documented by the gateway. Assign lines to agents and select the intended primary line.
3. In **Connection**, select the GSM gateway profile and enter its LAN address, SIP port, peer username, and password.
4. Confirm Asterisk has loaded the expected endpoint/AOR and can reach the gateway. The current generic peer profile is IP-based; verify it against your gateway model instead of assuming registration behavior.
5. Confirm the active application and Asterisk configuration point to the same gateway settings.

## Commissioning order

1. Use one configured SIM and one agent with an approved test destination.
2. Verify the called party sees the expected SIM caller ID, the answered call stays connected for at least 60 seconds, and both directions are audible.
3. Hang up in Rabtelo and confirm the exact Asterisk call clears and the line returns to idle.
4. Repeat with each SIM individually. Confirm line mapping and history before enabling normal work.
5. Test inbound calls to each SIM and verify the called number is routed to the correct line and agent workflow.

Do not commission against customers. See `CALL_RELIABILITY_PLAN.md` for acceptance evidence and the known Infinix Android capture limitation.
