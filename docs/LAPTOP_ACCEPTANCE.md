# Laptop and handset acceptance

Use this checklist only on the approved office laptop and with a controlled test SIM/device. Never copy deployment keys or passwords into this file.

## Before testing

- Confirm the bridge download came from the configured Rabtelo deployment over HTTPS and has the expected release checksum/signature.
- Confirm only one bridge process owns its SIP/RTP listeners.
- Confirm the phone is registered and the selected SIM mapping matches the admin configuration.
- Confirm the laptop, Asterisk, and GSM phone/gateway have the intended private network route.
- If a relay process is already healthy, do not restart it during a call test.

## Call acceptance (a human must answer)

1. Sign in to the Rabtelo desk as an authorized agent.
2. Use an operator-approved controlled test destination; do not use a customer number.
3. Place one call and have the test endpoint answer it.
4. Keep it connected for at least 60 seconds. Confirm media continues in both directions.
5. Press **Hang up** in the browser and verify that the exact call clears from Asterisk and the SIM returns to idle.
6. Check the call history for the right agent, line, time, result, and note.

Stop on the first failure. Capture sanitized diagnostics and fix the device/network path before retrying; do not make repeated calls as a substitute for diagnosis. See `CALL_RELIABILITY_PLAN.md` for full acceptance criteria.
