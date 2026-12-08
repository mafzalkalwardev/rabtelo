# Security policy

## Reporting a vulnerability

Use GitHub's private vulnerability reporting for [mafzalkalwardev/rabtelo](https://github.com/mafzalkalwardev/rabtelo). Do not open a public issue for a security report. Do not include credentials, exploit details, customer information, or real call data in a public report.

## Secrets and customer data

- Runtime secrets belong in the deployment environment or an approved secret manager. `.env.example` contains variable names only.
- Keep `SESSION_SECRET`, `AMI_SECRET`, `GATEWAY_SIP_PASSWORD`, `ADMIN_PASSWORD`, SIP phone passwords, and relay SSH keys out of source control and logs.
- The application uses SQLite for account hashes, customers, call records, line settings, and non-secret configuration. Restrict access to the database file and its backups.
- Do not use production customer numbers as test destinations. Keep test endpoints controlled by the operator and out of committed docs.
- Do not publish Asterisk SIP, AMI, RTP, AudioSocket, or bridge services directly to the public internet. Use an appropriately restricted private network or authenticated relay.
- Do not place setup keys or passwords in setup downloads. Distribute phone credentials and relay keys through an approved secure process.

## Supported versions

Rabtelo currently has no public release policy or supported-version table. Record a support window when the first production release is published.
