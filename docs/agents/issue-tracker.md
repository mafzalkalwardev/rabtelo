# GitHub issue tracker

Rabtelo's issue tracker is [mafzalkalwardev/rabtelo](https://github.com/mafzalkalwardev/rabtelo). Create Rabtelo-specific issues there; do not copy Agent Line issue numbers or assume the two repositories share their issue state.

## Conventions

- Read an issue with `gh issue view <number> --json number,title,body,labels,comments`.
- List open issues with `gh issue list --state open --json number,title,body,labels`.
- Create specific issues with observable acceptance criteria and the affected surface (portal, Asterisk, gateway, bridge, or operations).
- Use GitHub issue dependencies for blockers when available. Otherwise put `Blocked by: #<number>` at the top of the issue.
- Add evidence in comments before closing an acceptance issue. Do not close a live-call issue based only on unit tests or a deployment.
- Keep PRs as review-only unless the repository owner asks to use them as a triage surface.

Use the canonical labels in `triage-labels.md`. Before creating the first issue in a session, verify the target repository with `gh repo view --json nameWithOwner`.
