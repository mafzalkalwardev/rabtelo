# Contributing to Rabtelo

- Read `AGENTS.md`, `PRD.md`, `DESIGN.md`, and the relevant operations docs first.
- Branch from `main` for scoped changes. Keep commits focused and do not rewrite shared history.
- Run `npm run lint`, `npm test`, and `npm run build` before proposing code changes.
- UI changes should cover loading, empty, error, and success states plus keyboard, reduced-motion, and responsive behavior.
- Telephony changes require explicit hardware acceptance evidence; automated tests are not a substitute for a controlled call.
- Keep secrets, generated downloads, databases, certificates, and customer data out of commits.
