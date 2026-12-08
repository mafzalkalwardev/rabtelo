# Call reliability and acceptance plan

## Goal

Shop staff must place and receive calls through Asterisk and the selected GSM device reliably. A connected call remains up until the browser Hang up action or the remote/carrier party ends it. Call setup, call lifetime, and two-way media are separate acceptance checks.

## Source status

Rabtelo includes the latest source snapshot from Agent Line `main` commit `635f6a8` (2026-12-03), including exact-channel hang-up and safer state reconciliation. At sync time, upstream issues #7 (call lifetime/hang-up acceptance) and #8 (browser audio) were still open. Treat this as implementation evidence, not live hardware acceptance.

The tested Infinix X697 / Android 11 with Voice SIP Agent 0.4.3 failed to create call-audio capture on both tested audio methods after the cellular leg answered, then closed the leg. The Android 11 handset path is not a supported production assumption. Use a verified GSM/SIP gateway or another phone and app combination with a supported cellular audio tap.

## Acceptance sequence

Use one approved test destination controlled by the operator. Do not store or publish its number in this repository.

1. **Registration:** confirm Asterisk sees the selected SIP endpoint and the correct configured line.
2. **Call setup:** place one outbound test call; verify the intended GSM SIM originates it and the far end answers.
3. **Call lifetime:** hold the answered call for at least 60 seconds. Confirm the handset/gateway continues sending and receiving media throughout.
4. **Browser hang-up:** press Hang up in the desk. Verify the tracked call channel clears, the call record ends once, and the line returns to idle. Confirm no unrelated line or call is dropped.
5. **Two-way sound:** verify the agent hears the far end and the far end hears the agent. Packet counters alone do not pass this check.
6. **Inbound:** call a configured SIM from a controlled handset; verify the correct customer/caller context and answer/hang-up behavior.
7. **Multi-SIM:** repeat with one SIM at a time, checking actual caller ID, slot mapping, line availability, and history attribution before enabling normal use.

## Evidence

Capture timestamps, call id, selected line, sanitized Asterisk channel events, relevant bridge/media counters, browser state, and whether both directions were audible. Redact credentials and destination numbers. Record which hardware, firmware, app, codec, and network profile were used so the result is repeatable.

## Current gate

The code includes call-lifetime and exact-channel hang-up changes, but this repository has not recorded a Rabtelo live acceptance run. The Infinix X697 capture path failed; do not repeat the same unchanged configuration. Keep deployment gated until a supported device/gateway passes the sequence above. Work on browser audio after the selected handset/gateway media uplink is stable.
