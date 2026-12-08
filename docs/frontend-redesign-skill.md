# Frontend change checklist

Use `DESIGN.md` and `REDESIGN.md` as the product-specific design contract. Review the route/component before changing it and keep the public homepage, sign-in, agent workspace, and admin workspace distinct.

For UI changes, check loading, empty, error, and success states; keyboard navigation; reduced-motion preferences; and small/large viewport behavior. Do not include unredacted customer records in screenshots. Keep call state honest: only server-confirmed state may read as connected or idle.

After implementation, run lint, unit tests, and a production build. Verify live call behavior separately when a task changes telephony or deployment.
