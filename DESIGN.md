# Rabtelo design

## Product structure

- `/` is a public product landing page with a clear route to sign in.
- `/login` is a dedicated sign-in page for administrator-created accounts; there is no public registration form.
- `/desk` is the agent workspace. The `/admin/*` routes are for workspace administration.
- Keep the phone line, call state, customer context, and next action visible together during call work.

## Visual language

The public site uses a calm, light paper surface, ink navy, restrained desk blue, and a small amber accent. Its preview is illustrative and must never look like live customer data. The signed-in app uses the shared CSS tokens and supports light and dark themes. Avoid false live indicators, unnecessary decoration, and fake records.

## Type and controls

- IBM Plex Sans is the product typeface, with a system sans-serif fallback.
- Headings are compact and readable; numbers and call states must remain easy to scan.
- Interactive controls need visible focus, keyboard support, and touch areas of at least 44px where practical.
- Form fields must have persistent labels. Errors use an announced alert; asynchronous actions expose a clear busy state.

## Responsive checks

Check the landing, sign-in, agent desk, and admin workspace at 320, 390, 768, 1024, 1366, and 1440px. Avoid horizontal overflow. At narrow widths, preserve call controls and line/call state before secondary detail.

## Motion and status

Use short transitions only when they clarify a state change. Honor `prefers-reduced-motion`. Distinguish idle, ringing, connected, ending, and error states using text and shape as well as color. Do not animate a call as connected until the server confirms it.
