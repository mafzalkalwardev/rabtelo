# Rabtelo domain notes

Use the terms below consistently in code, issues, and documentation.

- **Agent:** a staff member with an administrator-created account who handles calls.
- **Administrator:** a workspace user who creates agents, configures SIM lines and phone connectivity, and reviews records.
- **Line / SIM slot:** a configured GSM channel with its actual SIM number and gateway dial prefix. A slot with no real configuration is not an available line.
- **Phone connection:** the selected Asterisk endpoint or GSM gateway that carries a call to the carrier network.
- **Call:** an inbound or outbound activity controlled through Asterisk and stored with its state, selected line, participants, timestamps, and result.
- **Customer context:** a saved customer, city, order reference, and notes related to an incoming or outgoing call.
- **Acceptance evidence:** hardware-specific proof of a sustained answered call, exact hang-up, released line, and two-way audio.

Asterisk remains the authority for call channels and media. The portal is the work surface and record system; it must reconcile with Asterisk instead of assuming that a browser status means a call has ended.
