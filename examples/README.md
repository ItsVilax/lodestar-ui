# Examples & methodology

These are real outputs from a comparison exercise run on **29 December 2026**, made to show what changes when an agent loads Lodestar UI.

## Why this set of examples

The earlier examples used briefs that already described design requirements (“production-quality”, “specific”, “accessible”, “decision-first”, “honest context”). That nudged both arms toward similar, polished results, and the difference was mostly visible to designers.

This set uses **ordinary requests a person would actually type** — no design jargon, no hints about accessibility, states, anti-slop, or rules. Both arms still got the same technical delivery constraints (single self-contained HTML file, 1440px desktop + not breaking at 390px, realistic copy, no external assets). The README comparison cards add numbered callouts, and the observations below explain the difference in plain language.

## How the comparison was made

- **Four separate subagent sessions** with fresh context, the same model and reasoning settings (`deepseek-v4.1-flash`, max reasoning variant, via OpenCode), and the same workspace.
- **Two identical briefs** — PulseBoard (SaaS landing page) and Relay (support dashboard). Both products are fictional.
- **Two arms per brief:**
  - **With Lodestar UI** — the subagent was told to invoke the `lodestar-ui` skill, read the relevant references, follow its context/direction protocol, self-critique and fix what it found.
  - **Without the skill** — the subagent was told not to call any skill tool, not to read skill/repo files or inspect the repository, and to use its own general knowledge only.
- **Every run had the same delivery constraints:** one self-contained HTML file, inline CSS, no external fonts/images/scripts/CDNs, designed for a 1440px desktop viewport and not breaking at 390px, realistic specific copy, no clarifying questions, write to the assigned path.
- **The HTML files were not edited after generation.** Screenshots were captured from the untouched files with Chrome via Playwright at 1440×1000 (above-the-fold viewport) and as full-page captures. Comparison cards only crop/scale the screenshots and add labels/callouts.

**Limits, stated plainly:** one run per arm, synthetic briefs, one model. This is a demonstration, not a controlled benchmark or a guarantee; outputs vary between runs.

## The briefs (verbatim)

### 1 · PulseBoard landing page

> Build a landing page for **PulseBoard**, an analytics dashboard for small businesses. Visitors should understand what it does, see pricing, and be able to start a free trial. Use a single self-contained HTML file (inline CSS, no external network requests or assets; inline SVG is fine). Make it look good and modern.

### 2 · Relay support dashboard

> Build the main dashboard page for **Relay**, a customer-support tool for a mid-size SaaS team. Support agents should be able to see the ticket queue and team performance at a glance. Use sample data. Use a single self-contained HTML file (inline CSS, no external network requests or assets; inline SVG is fine). Make it look good and easy to use.

## Files

| Case | Arm | Raw output | Above-the-fold screenshot | Full page |
|---|---|---|---|---|
| PulseBoard | Without skill | [`pulseboard/without-skill.html`](pulseboard/without-skill.html) | [`without-skill.png`](pulseboard/without-skill.png) | [`without-skill-full.jpg`](pulseboard/without-skill-full.jpg) |
| PulseBoard | With Lodestar UI | [`pulseboard/with-skill.html`](pulseboard/with-skill.html) | [`with-skill.png`](pulseboard/with-skill.png) | [`with-skill-full.jpg`](pulseboard/with-skill-full.jpg) |
| Relay | Without skill | [`relay/without-skill.html`](relay/without-skill.html) | [`without-skill.png`](relay/without-skill.png) | [`without-skill-full.jpg`](relay/without-skill-full.jpg) |
| Relay | With Lodestar UI | [`relay/with-skill.html`](relay/with-skill.html) | [`with-skill.png`](relay/with-skill.png) | [`with-skill-full.jpg`](relay/with-skill-full.jpg) |

Comparison cards used in the README live in [`compare/`](compare/):
- [`compare/pulseboard-comparison.png`](compare/pulseboard-comparison.png) — numbered callouts **1** (proof/data honesty) and **2** (concrete value).
- [`compare/relay-comparison.png`](compare/relay-comparison.png) — numbered callouts **1** (what to do first), **2** (metrics with context), **3** (demo-data honesty).
- [`compare/relay-dark-comparison.png`](compare/relay-dark-comparison.png) — bonus: the same Relay pages with `prefers-color-scheme: dark`.

## What we observed

### 1 · PulseBoard landing page

Both arms produced attractive, responsive landing pages. The difference a regular visitor can check is **whether the page’s proof is real or invented**.

- **Without the skill** invented its social proof: a “4.9/5 from 380+ owners” rating row, “Trusted by 2,400+ shops, studios & cafés”, six fictional client logos (Marlow Coffee, Fern & Fold, Oakline Bikes, Studio Nori, Hearth Supply, Petal & Pine), a “Most popular” plan badge and a green **Live** badge on a fictional dashboard for “Marlow Coffee”. Its pricing uses a monthly/annual toggle over three tiers with a demo sign-up form. It checked layouts at 1440px and 390px, billing toggle, plan pre-selection, trial success state, FAQ and mobile menu; it reported zero external assets.
- **With Lodestar UI** removed invented proof completely: no logos, testimonials, star ratings or “most popular” badges. The product preview is a worked “Monday brief” labelled **Sample data** (week of Mar 16–22, 2026; Fern & Field Café; $18,420 net revenue; a chart whose bars sum to the total; a two-item action list with $340 at stake), and the footer states that PulseBoard is a fictional product and all figures are sample data. Pricing is flat and plain-language: monthly and annual prices side by side for Corner ($29/mo or $24/mo billed annually), Main Street ($69/$58) and Group ($149/$124), USD per business before tax, 14-day trial, two-click cancellation, export terms.
- **Verification:** our independent axe-core 4.14.1 run found **0 violations at 1440px and 390px** for both PulseBoard pages, and both had no horizontal overflow at 390px or 320px. The with-skill agent additionally reported testing plan-preselection CTAs, form validation/loading/success/reset, mobile menu (Escape/outside click), FAQ toggles, forced-colors and reduced-motion CSS, and a single network request (the document itself).
- **Rules the with-skill agent cited:** NN/g + `marketing-and-public-pages.md` §2–§5 (one primary CTA, real product output, prices/terms up front, real-objection FAQ); `production-craft.md` §2–§3 (context pack, one organizing idea, tokenised roles, restrained palette); `generation-playbook.md` §5 (reconciled mock data, explicitly labelled); WCAG 2.2 SC 1.4.3 / 1.4.11 / 2.4.7 / 2.5.8 + `accessibility.md`; `web.md` §2; `color-and-theming.md` §5 (colour never alone).

### 2 · Relay support dashboard

Both arms produced dashboards that fit on one 1440×1000 screen. The difference a regular visitor notices is **whether the first screen tells them what to do and how much to trust the numbers**.

- **Without the skill** built a clean evergreen-and-cream admin console: “Good morning, Maya”, a “Northstar Labs · Pro workspace” switcher, four large KPI cards with sparklines and green/red arrows, a priority queue, team performance and an SLA health donut. Its metrics show week-over-week deltas but **no targets or sample sizes** (e.g. “Open tickets 128 ↑8.2%”, “First response time 2m 14s ↓18%”, “SLA compliance 91.2% ↓1.6 pts”), and nothing on the page says the data is sample data. It has a working ticket filter/search, empty state, new-ticket dialog, validation, mobile drawer and reduced-motion support; it reported no horizontal overflow at 390×844.
- **With Lodestar UI** designed a calm dispatch desk: the header states **“7 tickets need attention right now”**, the queue is the centrepiece with breached/urgent tickets first, and the top “Service performance” strip gives every number a target, comparison and sample (“2m 34s · Target ≤ 4m · 168 replies today”; “CSAT 92% · Target ≥ 90% · 214 of 376 replies”; “SLA attainment 94.6% · Target ≥ 95% · 159 of 168 met”). It labels the data **Sample data** beside the title and **Demo workspace — sample data only, no live customer records** in the sidebar. It also adds SLA-by-agent bars with a 95% target tick and “Based on 186 resolved tickets”, team-on-shift load context, a light/dark theme toggle, dark-mode `prefers-color-scheme`, forced-colors and reduced-motion support, plus empty/loading/validation/undo states.
- **Verification:** our independent axe-core 4.14.1 run found **1 serious violation on the baseline** (3 low-contrast percentage labels in the SLA-health donut legend, on desktop and mobile) and **0 violations on the with-skill page** at 1440px and 390px. Both had no horizontal overflow at 390px or 320px. The with-skill agent reported rendering at 1440×1000 in light and dark, full pages, widths 1280/1024/768/390/360, contrast pairs above thresholds, no console errors; it noted that a final small polish pass was rechecked visually but interactive paths were not re-run after it.
- **Rules the with-skill agent cited:** `data-dense-ui.md` §4.1–§4.4 (action-first operational view, no vanity KPI wall, zero-based bars with target tick, chart summary + data table); `color-and-theming.md` §2–§5 (semantic light/dark tokens, 4.5:1 / 3:1 contrast, colour never alone); `accessibility.md` §2–§4 + `web.md` §2 (landmarks, skip link, native controls/dialogs, visible focus, labelled inputs, reduced motion, forced colours); `production-craft.md` §5 + `generation-playbook.md` §5 (labelled realistic sample data, reconciled counts); `interaction-patterns.md` §5, §8, §12 (specific empty states, undo toasts, preserved drafts); `typography-craft.md` §3, §6 (system display/UI pairing, tabular numerals, reflow).

## Agent reports (short)

- **PulseBoard / without skill:** confirmed it did not use the skill tool or read any skill/repository files; wrote only its HTML file.
- **PulseBoard / with skill:** confirmed it loaded `lodestar-ui` and read all eight requested references before writing; wrote only its HTML file.
- **Relay / without skill:** confirmed it did not use the skill tool or read skill/repository files; wrote only its HTML file.
- **Relay / with skill:** confirmed it loaded `lodestar-ui` and read all nine requested references before writing; wrote only its HTML file.

## Reproduce the captures

Above-the-fold screenshots were taken with Chrome via Playwright at 1440×1000 (`--color-scheme=light --wait-for-timeout=1800`) plus a full-page capture, scaled to 1200px wide JPEG for this repo. Comparison cards crop/scale the screenshots, add labels and numbered callout boxes. The dark-mode card uses Chrome DevTools Protocol `Emulation.setEmulatedMedia` with `prefers-color-scheme: dark`. The independent axe-core audit ran the `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` and `best-practice` rules at 1440px and 390px.
