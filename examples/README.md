# Examples & methodology

These are real outputs from a small A/B exercise run on **29 December 2026**, made to show what changes when an agent loads Lodestar UI.

## How the comparison was made

- **Four separate subagent sessions** with fresh context, the same model and reasoning settings (`deepseek-v4.1-flash`, max reasoning variant, via OpenCode), and the same workspace.
- **Two identical briefs** — one for a marketing landing page, one for a support-operations dashboard (both fictional products).
- **Two arms per brief:**
  - **With Lodestar UI** — the subagent was told to invoke the `lodestar-ui` skill, read the relevant references, follow the skill's generation protocol, self-critique, and fix what it found.
  - **Without the skill** — the subagent was told not to call any skill tool, not to read skill files or inspect the repository, and to solve the brief from its own knowledge only.
- **Every run had the same output constraints:** one self-contained HTML file, inline CSS, no external fonts/images/scripts/CDNs, designed for a 1440px desktop viewport and not breaking at 390px, realistic copy, no clarifying questions, write to the assigned path.
- **The HTML files were not edited after generation.** Screenshots were captured from the untouched files with Chrome via Playwright at 1440×1000 (above-the-fold viewport) and as full-page captures. Comparison cards only crop/scale the screenshots and add labels.

**Limits, stated plainly:** this is one run per arm, on synthetic briefs, with one model. It is a demonstration of typical differences, not a controlled benchmark or a guarantee. Model outputs vary between runs.

## The briefs (verbatim)

### 1 · Tidewater landing page

> Build a single self-contained HTML page (inline CSS, no external network requests, no external images/fonts; inline SVG is fine) for a fictional product: **Tidewater** — a personal finance app for freelancers that automatically sets aside tax and forecasts lean months. Create a desktop-first (designed for 1440px, responsive enough to not break at 390px) marketing landing page that includes: hero with one primary CTA, a concrete product/proof section, pricing, and an FAQ. Make it production-quality, specific, and accessible.

### 2 · Kestrel support dashboard

> Build a single self-contained HTML page (inline CSS, no external network requests, no external images/fonts; inline SVG is fine) for **Kestrel** — a customer-support operations dashboard for a mid-size SaaS team. Include: app shell navigation, a clear decision-first view of the support queue with realistic tickets, SLA/response metrics with honest context, channel breakdown, recent escalations, and team workload. Design for a 1440px desktop viewport (must not break at 390px), include interactive states where sensible (tabs/filters work), and make it production-quality and accessible.

## Files

| Case | Arm | Raw output | Above-the-fold screenshot | Full page |
|---|---|---|---|---|
| Landing page | Without skill | [`landing-page/without-skill.html`](landing-page/without-skill.html) | [`without-skill.png`](landing-page/without-skill.png) | [`without-skill-full.jpg`](landing-page/without-skill-full.jpg) |
| Landing page | With Lodestar UI | [`landing-page/with-skill.html`](landing-page/with-skill.html) | [`with-skill.png`](landing-page/with-skill.png) | [`with-skill-full.jpg`](landing-page/with-skill-full.jpg) |
| Dashboard | Without skill | [`dashboard/without-skill.html`](dashboard/without-skill.html) | [`without-skill.png`](dashboard/without-skill.png) | [`without-skill-full.jpg`](dashboard/without-skill-full.jpg) |
| Dashboard | With Lodestar UI | [`dashboard/with-skill.html`](dashboard/with-skill.html) | [`with-skill.png`](dashboard/with-skill.png) | [`with-skill-full.jpg`](dashboard/with-skill-full.jpg) |

Side-by-side comparison cards used in the README live in [`compare/`](compare/).

## What we observed

### 1 · Tidewater landing page

- **Without the skill** produced a polished editorial page with an interactive-looking forecast card, a three-tier pricing table (Drift / Steady / Anchor), a monthly/annual toggle, a seven-question FAQ and a client-side sign-up demo. Its proof section includes a “Trusted by 8,400+ freelancers & solo studios” strip with six fictional client logos, a member testimonial and a “Most popular” pricing badge. The agent reported semantic landmarks, focus states, reduced-motion support and layouts checked at 1440/768/390px; no automated accessibility audit was reported.
- **With Lodestar UI** chose a “Harbor Ledger” direction: a calm financial almanac with a waterline metaphor (warm paper, harbor ink, tide teal for actions, coral reserved for “below the floor”). It removed invented logos, testimonials, ratings and “most popular” badges; the proof section is a worked sample year with a chart, a text summary and a full data table, all labelled “Sample data”. It added a “What Tidewater doesn't do” section, honest 14-day trial terms, a native `<dialog>` trial form whose success state says no account was created, and demo Accessibility / Privacy / Terms pages.
- **Verification reported by the with-skill agent:** axe-core 4.14.1 returned 0 violations at 1440px and 390px with dialogs/details open; no horizontal overflow at 1440/1024/768/390/360/320px; one network request (the document itself); Escape/focus-return and form states tested. The page also uses only system fonts and inline SVG.
- **Rules the with-skill agent cited:** WCAG 2.2 SC 1.4.3, 1.4.11, 2.4.7, 2.4.11; `marketing-and-public-pages.md` §2–§5; `production-craft.md` §2, §5; `generation-playbook.md` §2–§9; `color-and-theming.md` §5, §7; `typography-craft.md` §3–§6; `accessibility.md` §4; `web.md` §2; `commerce-and-subscriptions.md` §3–§4.

### 2 · Kestrel support dashboard

- **Without the skill** produced a strong dark-sidebar operations console: a “Three calls for you right now” decision panel that reassigns tickets and updates tabs, SLA exposure and workload bars live; an interactive queue with tabs, search, channel/priority filters, empty state and CSV export; a native `<dialog>` ticket drawer; and expandable metric methodology. Its metrics include targets, sample sizes, P90/slowest response, CSAT margin and business-hours rules — but the interface presents the numbers as live (“Data as of 09:42 GMT”, “Lumen Analytics · Growth plan · 42 seats”) with no visible demo label, even though all data is mock. In the captured 1440px view the queue table header shows a visible collision: “PRIORITYCONVERSATION”.
- **With Lodestar UI** built an “Ops room, not scoreboard” overview: a decision strip for 3 SLA breaches / 6 due soon / 11 unassigned, a priority queue as the centrepiece, response-health metrics with target, delta and sample size, recent escalations and a reconciled 72-ticket dataset driving tabs, counts, workload bars, triage copy and CSV export. It uses tokenised light/dark themes, APG-style keyboard tabs, search, priority chips, sort, pagination, row selection, bulk assign with validation + Undo, period switching, a refresh skeleton and a mobile drawer. Visible “Demo data” / “Demo workspace — nothing here is a live customer record” labels and caveats (“treat as directional, not a census”) keep the sample data honest, and an expanded “How these are calculated” section defines each metric and its exclusions.
- **Verification reported by the with-skill agent:** headless Chrome interaction checks at 1440px in light and dark themes with console/overflow checks passed before a few final small fixes; the agent notes those last fixes were not re-run and 390px reflow + contrast audits remained unverified. We captured the final files as-is and did not edit them.
- **Rules the with-skill agent cited:** `data-dense-ui.md` §4.1–4.2, §4.4; `generation-playbook.md` §5; `accessibility.md` §2–§4; `web.md` §2–§3; `visual-design.md` §1, §4; `color-and-theming.md` §2; `interaction-patterns.md` §5, §12; `production-craft.md` §2–§3, §5.

## Agent reports (short)

- **Landing / without skill:** confirmed it did not use the skill tool or read any skill/repository files; wrote only its HTML file.
- **Landing / with skill:** confirmed it loaded `lodestar-ui` and read the requested references before writing; wrote only its HTML file.
- **Dashboard / without skill:** confirmed it did not use the skill tool or read skill/repository files; wrote only its HTML file.
- **Dashboard / with skill:** confirmed it loaded `lodestar-ui` and read the requested references before writing; wrote only its HTML file.

## Reproduce the captures

Screenshots were taken with Chrome via Playwright at 1440×1000 (`--color-scheme=light --wait-for-timeout=1800`) plus a full-page capture, scaled to 1200px wide JPEG for this repo. Comparison cards add only neutral labels and crop/scale the screenshots. Raw HTML, above-the-fold PNGs and full-page JPEGs are linked in the table above.
