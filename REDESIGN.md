# Rabtelo frontend status

## Shipped in source

- Public landing page at `/` with a sign-in path at `/login`.
- Responsive Rabtelo sign-in form with account-provisioning guidance, show/hide password, request feedback, and a return-home link.
- Agent desk at `/desk`, separate from the public homepage.
- Role-based admin surfaces for agents, SIM lines, phone connection, setup, reports, history, and customer records.
- Rabtelo metadata and generated social images.

## Design constraints

- Keep the product name and route model from `DESIGN.md`.
- Preserve call state and customer context as the main work surface. The landing-page illustration is explicitly illustrative and contains no customer data.
- Use existing CSS tokens and shared UI components in signed-in screens.
- Keep visible keyboard focus, persistent input labels, accessible errors, and reduced-motion behavior.
- Do not add dependencies without a concrete need. Do not change telephony behavior as part of a visual-only task.

## Review before deployment

Review at 320, 390, 768, 1024, 1366, and 1440px. Check public landing, login/loading/error states, agent calls, customers/history, and admin pages. Redact customer information in screenshots. Run `npm run lint`, `npm test`, and `npm run build`. A screenshot review does not replace call-path acceptance.
