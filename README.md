<p align="center">
  <img src="assets/hero.svg" alt="Lodestar UI — The guiding star for interface decisions. A cross-platform UX/UI design knowledge base for AI agents." width="100%" />
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-1f6feb?labelColor=0d1a3a" /></a>
  <a href="https://agentskills.io"><img alt="Agent Skills compatible" src="https://img.shields.io/badge/Agent%20Skills-compatible-2ea44f?labelColor=0d1a3a" /></a>
  <img alt="40 reference files" src="https://img.shields.io/badge/references-40-1f6feb?labelColor=0d1a3a" />
  <img alt="Sources checked December 2026" src="https://img.shields.io/badge/sources-Dec%202026-6f42c1?labelColor=0d1a3a" />
</p>

<p align="center">
  <a href="README.md"><b>English</b></a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.be.md">Беларуская</a> ·
  <a href="README.uk.md">Українська</a> ·
  <a href="README.kk.md">Қазақша</a> ·
  <a href="README.pl.md">Polski</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.hi.md">हिन्दी</a>
</p>

**Lodestar UI** is a free, open-source [Agent Skill](https://agentskills.io) that gives AI coding agents the judgment of a senior product designer, design-systems engineer, and accessibility specialist.

No server to run, no API keys, no MCP setup — just Markdown your agent reads before it designs. One core `SKILL.md` plus **38 deep-dive references and 2 source maps** cover Apple HIG, Material 3 / M3 Expressive, Fluent 2, the Web, WCAG 2.2, production craft & anti-slop, UX writing, AI & agentic UX, research, design systems, and domain guides from checkout to offline.

It works with Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness, Hermes Agent, Cursor, Gemini CLI, GitHub Copilot and [70+ other harnesses](https://github.com/vercel-labs/skills/blob/main/docs/agents.md).

> **The result:** interfaces your agent can defend — right for the platform, accessible by default, with real copy, every state thought through, and a deliberate look instead of training-data averages.

## Start in one line

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

The installer pulls the latest skill straight from GitHub and copies it into every supported harness on your machine (Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness, Hermes Agent, and the shared `~/.agents/skills` directory). No Node.js required, and re-running it updates the skill. Prefer the `skills` CLI, a project-local install, a single harness, or a Claude Code plugin? [See all install options ↓](#install)

---

## Why it feels different

Plenty of agents can produce a decent-looking screen. Lodestar UI is about the decisions around the screen — and the ones that happen before anyone writes CSS.

- **Context before pixels.** The skill builds a small context pack first: user and task, visual direction, validated tokens, real content. That keeps output from collapsing into the same generic sans-serif + bright-accent template.
- **Rules with receipts.** Decisions name their source — "Apple HIG › Materials", "Material 3 › Buttons", "WCAG 2.2 SC 2.4.11", NN/g research — and authored heuristics are labelled *Synthesis*. No invented standards.
- **The whole state space.** Default, hover, focus, pressed, selected, disabled, loading, empty, partial, error, offline, permission-denied, long text, 200% text, RTL, dark mode, high contrast, reduced motion.
- **A loop, not a one-shot mockup.** Generate → critique against an anchored rubric → fix → re-verify. The skill treats "done" as passing the checklists and the production release gate, not as producing a pretty screenshot.
- **Clear priority when guidelines collide.** Accessibility, safety & legal → user goals & consent → platform conventions → product consistency → brand & aesthetics.
- **Current by default.** Sources were checked **December 2026**, with live links, plus a provenance map showing what is grounded in external research and what is authored workflow guidance.

---

<a id="examples"></a>

## See it in action

Real outputs, not mockups. Four isolated subagents received two identical briefs: one arm loaded Lodestar UI, the other was told not to use any skill or read the repository. Nothing in the HTML files was edited afterwards. The exact prompts, raw files, screenshots and method are in [`examples/`](examples/README.md).

### 1 · Landing page: Tidewater (a fictional finance app for freelancers)

<p align="center">
  <a href="examples/compare/landing-page-comparison.png"><img src="examples/compare/landing-page-comparison.png" alt="Side-by-side comparison of the Tidewater landing page: without the skill on the left, with Lodestar UI on the right" width="100%" /></a>
</p>

| | Without the skill | With Lodestar UI |
|---|---|---|
| **What it does well** | A polished editorial page with an interactive-looking forecast widget, three pricing tiers, a seven-question FAQ and a working sign-up demo. | A coherent "Harbor Ledger" direction: a worked sample year with chart and data table, two transparent plans, a grouped FAQ, and real dialog/focus states. |
| **Proof & honesty** | Invents a "Trusted by 8,400+ freelancers & solo studios" strip with six fictional client logos, a member testimonial and a "Most popular" badge; the data looks real. | No invented logos, testimonials or ratings. Figures are marked "Sample data"; a "What Tidewater doesn't do" section and a demo-only form/dialog explain the limits. |
| **Verification** | Semantic landmarks, focus states, reduced motion and layouts at 1440/768/390px checked; no automated accessibility audit reported. | Axe-core 4.14.1: **0 violations** at 1440px and 390px (dialogs/details open); no horizontal overflow at 1440/1024/768/390/360/320px; one network request — the document itself. |

Full-size: [without skill](examples/landing-page/without-skill.png) · [with Lodestar UI](examples/landing-page/with-skill.png) · full pages: [without](examples/landing-page/without-skill-full.jpg) / [with](examples/landing-page/with-skill-full.jpg) · source HTML in [`examples/landing-page/`](examples/landing-page/).

### 2 · Support dashboard: Kestrel (a fictional SaaS support team)

<p align="center">
  <a href="examples/compare/dashboard-comparison.png"><img src="examples/compare/dashboard-comparison.png" alt="Side-by-side comparison of the Kestrel support dashboard: without the skill on the left, with Lodestar UI on the right" width="100%" /></a>
</p>

| | Without the skill | With Lodestar UI |
|---|---|---|
| **What it does well** | A strong dark-sidebar ops console with a "Three calls for you right now" decision panel, live tabs/filters, team workload, a native ticket drawer and expandable metric methodology. | A calm "ops room, not a scoreboard": a 3-ticket SLA alert, decision-first priority queue, resolution SLA and response-rate context, light/dark themes, and one reconciled 72-ticket dataset behind every count. |
| **Data honesty & detail** | Metrics include targets, sample sizes and definitions — but the interface presents them as live ("Data as of 09:42 GMT") with no demo label. | Visible "Demo data" / "Demo workspace" labels; caveats such as "treat as directional, not a census"; "How these are calculated" details; totals reconcile across tabs, export and workload. |
| **Craft check** | The queue table shows a column-header collision ("PRIORITYCONVERSATION") at 1440px in the captured view. | Table headers render cleanly at 1440px; 28 interactive buttons, 11 media queries, working tabs/search/filters, row selection, bulk assign with validation and Undo. |

Full-size: [without skill](examples/dashboard/without-skill.png) · [with Lodestar UI](examples/dashboard/with-skill.png) · full pages: [without](examples/dashboard/without-skill-full.jpg) / [with](examples/dashboard/with-skill-full.jpg) · source HTML in [`examples/dashboard/`](examples/dashboard/).

**The honest takeaway:** both arms produced usable, attractive pages — the baseline was not a strawman. The skill's difference is mostly rigor: honest data provenance instead of invented proof, decisions traced to named rules, and a self-critique and verification loop. This is one run per arm, not a benchmark; read the prompts, agent reports and limits in [`examples/README.md`](examples/README.md).

---

<a id="usage"></a>

## What you can ask for

Once installed, the skill triggers automatically when a task involves UI or UX. You can also invoke it directly:

- **OpenCode** — mention `@lodestar-ui` or just ask a design question; the `skill` tool loads it.
- **Claude Code** — `/lodestar-ui` (skill install) or `/lodestar-ui:lodestar-ui` (plugin).
- **Antigravity / Hermes Agent** — `/lodestar-ui`.
- **Codex / DeepSeek Harness / others** — just ask in plain language.

| Ask your agent | What you get back |
|---|---|
| Design a checkout screen for iOS with Apple Pay, saved cards, and an address form. | A screen spec: layout, states, tokens, VoiceOver labels, and the platform rules behind each choice. |
| Review this dashboard for UX issues and WCAG 2.2 AA violations. | A severity-ranked review (Blocker / High / Medium / Low) with rule citations and concrete fixes. |
| Write the empty, loading, error, and permission-denied states for a "Team members" page. | Real copy and layout for every state — not "Something went wrong" placeholders. |
| Give me a component spec for FilterChip on Android: variants, states, keyboard, TalkBack, tokens. | Anatomy, all states, interaction, accessibility semantics, motion, and token references. |
| Audit this microcopy and rewrite the errors and buttons. | A context / current copy / rewrite table with rationale and character counts. |
| Design an approval flow for an AI agent that can send emails and edit files. | Agentic UX with confirmation, undo/cancel, audit trail, and human escalation. |
| Design a production-grade analytics dashboard using our `DESIGN.md` tokens, with no generic AI-dashboard look. | A decision-first dashboard plan, chart choices, density rules, states, and an anti-slop critique. |
| Design a SaaS landing page and pricing page backed by real proof and transparent pricing. | Page structure, hero/CTA rules, comparison table, pricing disclosure, FAQ, and public-page QA. |
| Redesign this product detail page using e-commerce discovery evidence. | PDP/category review covering search, facets, variants, reviews, shipping, and mobile behavior. |
| Write developer docs and CLI error output for our API. | Diátaxis-based IA, task/API reference structure, accessible code blocks, and helpful error copy. |

---

<a id="install"></a>

## Install & update

### Option 1 — One-line installers (recommended · no Node.js required)

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

The installers fetch the latest Lodestar UI from GitHub and copy the skill into every supported harness: Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness (DSH), Hermes Agent, and the universal `.agents/skills` directory. Re-run any time to update; previous copies are replaced cleanly.

```bash
# macOS / Linux — choose harnesses, project scope, custom dirs, or preview
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh -s -- --harness claude-code,codex,opencode,dsh
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh -s -- --project --harness all
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh -s -- --dir ./my-skills --dry-run
```

```powershell
# Windows — download install.ps1 for flags, or preset options via environment variables
.\install.ps1 --project --harness opencode,claude-code
$env:LODESTAR_HARNESS = 'claude-code,dsh'; irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

| Where it lands | Path |
|---|---|
| Claude Code | `~/.claude/skills/lodestar-ui` |
| Codex + universal `.agents` | `~/.agents/skills/lodestar-ui` |
| OpenCode | `~/.config/opencode/skills/lodestar-ui` |
| Google Antigravity | `~/.gemini/config/skills/lodestar-ui` |
| DeepSeek Harness (DSH) | `~/.dsh/skills/lodestar-ui` |
| Hermes Agent | `~/.hermes/skills/lodestar-ui` |

<details>
<summary><b>More ways to install: skills CLI, Claude Code plugin, OpenCode catalog, manual copy, or CLI from source</b></summary>

### Option 2 — Universal Agent Skills CLI (78+ harnesses)

Works with Claude Code, Codex, OpenCode, Antigravity, Hermes Agent, Cursor, Gemini CLI, GitHub Copilot, Cline, Windsurf, Zed, Roo Code, Amp, Kiro, Warp, Qwen Code and [70+ more](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). Requires Node.js 22.20+.

```bash
# Auto-detect installed agents, install globally
npx skills add ItsVilax/lodestar-ui -g

# Install globally into every agent the CLI supports
npx skills add ItsVilax/lodestar-ui -g --agent '*' -y

# Or pick your harnesses explicitly
npx skills add ItsVilax/lodestar-ui -g -a claude-code -a codex -a opencode -a antigravity -a hermes-agent -y

# Project-local instead of global: drop -g
npx skills add ItsVilax/lodestar-ui -a claude-code -y
```

- Windows tip: add `--copy` if symlinks are unavailable (`npx skills add ItsVilax/lodestar-ui -g -a claude-code --copy -y`).
- Update: `npx skills update -g`. Remove: `npx skills remove lodestar-ui -g -a claude-code`.

### Option 3 — Claude Code native plugin marketplace

```bash
claude plugin install lodestar-ui --marketplace ItsVilax/lodestar-ui
```

Or inside Claude Code:

```text
/plugin marketplace add ItsVilax/lodestar-ui
/plugin install lodestar-ui@lodestar
```

The plugin is namespaced, so invoke it as `/lodestar-ui:lodestar-ui`. If you prefer the plain `/lodestar-ui` command, use Option 1 or 2.

### Option 4 — OpenCode remote catalog (auto-synced via `opencode.jsonc`)

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "skills": [
    "https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/catalog/"
  ]
}
```

OpenCode fetches `catalog/index.json`, then `catalog/lodestar-ui/*` (all 41 files). The entry carries a `version`; bumping it refreshes cached copies.

### Option 5 — Manual copy

Copy `skills/lodestar-ui/` into your harness's skills directory:

```text
Claude Code        ~/.claude/skills/lodestar-ui/            (or .claude/skills/)
Codex              ~/.agents/skills/lodestar-ui/            (or .agents/skills/)
OpenCode           ~/.config/opencode/skills/lodestar-ui/   (or .opencode/skills/)
Antigravity        ~/.gemini/config/skills/lodestar-ui/     (or .agents/skills/)
DeepSeek Harness   ~/.dsh/skills/lodestar-ui/               (or .dsh/skills/)
Hermes Agent       ~/.hermes/skills/lodestar-ui/            (or .agents/skills/)
Universal          ~/.agents/skills/lodestar-ui/
```

### Option 6 — Installer CLI from a clone (Node.js 18+)

The CLI in `bin/lodestar-ui.mjs` has zero dependencies. Clone the repo and run it directly:

```bash
git clone https://github.com/ItsVilax/lodestar-ui.git
cd lodestar-ui

node bin/lodestar-ui.mjs install
node bin/lodestar-ui.mjs install --harness claude-code,codex,opencode,dsh
node bin/lodestar-ui.mjs install --project --harness all
node bin/lodestar-ui.mjs install --dir ./my-skills
node bin/lodestar-ui.mjs status
node bin/lodestar-ui.mjs remove --harness claude-code
```

> **Note:** the `lodestar-ui` npm package is prepared in this repository but is not published to the public npm registry yet — use the GitHub-based options above until it is.

</details>

<details>
<summary><b>Harness support matrix (Claude Code, Codex, OpenCode, Cursor, Gemini CLI, Copilot, and 70+ more)</b></summary>

In the table below, `--harness <id>` is the flag for either one-line installer, and `-a <id>` is the short form for `npx skills add ItsVilax/lodestar-ui -g -a <id> -y`. Harness IDs: `claude-code`, `codex`, `opencode`, `antigravity`, `dsh`, `hermes`, `agents`.

| Harness | Install with | Global location | Notes |
|---|---|---|---|
| **Claude Code** | `--harness claude-code` · `-a claude-code` · or the plugin | `~/.claude/skills/lodestar-ui` | Plugin → `/lodestar-ui:lodestar-ui`; skill → `/lodestar-ui` |
| **OpenAI Codex** | `--harness codex` · `-a codex` | `~/.agents/skills/lodestar-ui` | Loads from cross-tool `.agents/skills` |
| **OpenCode** | `--harness opencode` · remote catalog · `-a opencode` | `~/.config/opencode/skills/lodestar-ui` (native) / `~/.agents/skills/lodestar-ui` | Auto-invoked; mention `lodestar-ui` |
| **Google Antigravity** | `--harness antigravity` · `-a antigravity` | `~/.gemini/config/skills/lodestar-ui` | Workspace scope: `.agents/skills/lodestar-ui`; invoke `/lodestar-ui` |
| **DeepSeek Harness (DSH)** | `--harness dsh` · `-a deepseek-harness` | `~/.dsh/skills/lodestar-ui` | Project: `.dsh/skills/lodestar-ui`; DSH also reads `.agents/skills` |
| **Hermes Agent** | `--harness hermes` · `-a hermes-agent` | `~/.hermes/skills/lodestar-ui` | Invoke `/lodestar-ui` or browse `/skills` |
| **Cursor** | `npx skills add ItsVilax/lodestar-ui -g -a cursor -y` | `~/.agents/skills/lodestar-ui` | Via open `skills` CLI |
| **Gemini CLI** | `npx skills add ItsVilax/lodestar-ui -g -a gemini-cli -y` | `~/.agents/skills/lodestar-ui` | Via open `skills` CLI |
| **GitHub Copilot** | `npx skills add ItsVilax/lodestar-ui -g -a github-copilot -y` | `~/.agents/skills/lodestar-ui` | Via open `skills` CLI |
| **Cline, Windsurf, Zed, Amp, Roo Code, Kiro, Warp, Qwen Code, …** | `npx skills add ItsVilax/lodestar-ui -g -a <agent> -y` | per agent | Full agent IDs: [skills docs](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) |
| **Everything else** | `npx skills add ItsVilax/lodestar-ui -g --agent '*' -y` | per agent | Installs to all 78 supported agents |

Update / remove: re-run any installer to update. Remove with `node bin/lodestar-ui.mjs remove --harness <id>` from a clone, `npx skills remove lodestar-ui -g -a <id>`, or by deleting the `<skills-dir>/lodestar-ui` folder.

</details>

---

<a id="inside"></a>

## What's inside

The core [`SKILL.md`](skills/lodestar-ui/SKILL.md) stays compact (under 24 KB) so it loads quickly: operating model, priority order, universal design laws, cross-platform quick reference, playbooks, decision shortcuts, red flags, and deliverable conventions. Deep dives load on demand from `references/`:

| Area | Files | What it covers |
|---|---:|---|
| **Platforms & systems** | 5 | Apple HIG (Liquid Glass, iPhone Duo, Generative AI), Material 3 / M3 Expressive / Android, Fluent 2 / Windows 11, Web, and other platforms (HarmonyOS, One UI, KDE, GNOME, games, XR, TV, wearables, voice). |
| **Foundations & craft** | 8 | WCAG 2.2 accessibility, visual design, brand & art direction, typography, color & theming, iconography & imagery, motion & states, design engineering. |
| **Patterns & components** | 4 | Interaction patterns, page archetypes, power-user patterns, complex components. |
| **Content, marketing & docs** | 4 | UX writing, public/marketing pages, developer docs & DevTools UX, e-commerce product discovery. |
| **AI, agents & production craft** | 5 | AI UX, agentic & agent-facing design (MCP/A2A/ACP/AP2/NLWeb), verification & AI evaluation, production craft & anti-slop, generation playbook. |
| **Domain guides** | 8 | Offline & resilience, data-dense dashboards, commerce & subscriptions, identity/security/trust, notifications & messaging, global i18n/input, haptics/sound/voice, XR/auto/foldables. |
| **Research, systems & checklists** | 4 | Research methods, critique & redesign, design systems & tokens, checklists & spec/handoff templates. |
| **Sources & provenance** | 2 | Canonical links, research sources, provenance map (sourced vs. authored), and what changed in 2025–2026. |

<details>
<summary><b>Browse all 40 reference files</b></summary>

**Platforms & systems**
- [`apple-hig.md`](skills/lodestar-ui/references/apple-hig.md) — Apple HIG principles, foundations, patterns, components, inputs, per-platform rules, Liquid Glass, iPhone Duo, Generative AI.
- [`material-android.md`](skills/lodestar-ui/references/material-android.md) — Material 3, M3 Expressive, color/type/shape/motion/layout foundations, components, Android, Wear OS, TV, XR, Auto.
- [`microsoft-fluent.md`](skills/lodestar-ui/references/microsoft-fluent.md) — Fluent 2, Windows 11 principles, tokens, Mica/Acrylic, WinUI/Fluent React, Microsoft accessibility & writing.
- [`other-platforms.md`](skills/lodestar-ui/references/other-platforms.md) — HarmonyOS, One UI, KDE, GNOME, games, XR heuristics, TV, wearables, automotive, voice.
- [`web.md`](skills/lodestar-ui/references/web.md) — Semantic HTML, ARIA, focus/keyboard, forms, responsive, motion, Core Web Vitals, i18n, PWA, tokens.

**Foundations & craft**
- [`accessibility.md`](skills/lodestar-ui/references/accessibility.md) — WCAG 2.2 (including new criteria), semantics/ARIA, domain rules, platform features, legal context, testing.
- [`visual-design.md`](skills/lodestar-ui/references/visual-design.md) — Hierarchy, spacing/grid, typography, color, icons/imagery, motion, elevation/shape, dark mode, data viz, DTCG tokens, NN/g/Carbon/Polaris craft rules, AI-image review.
- [`brand-and-art-direction.md`](skills/lodestar-ui/references/brand-and-art-direction.md) — Brand system, logo/marks, distinctive assets, art direction, brand-in-product, human/handmade trust signals, brand anti-slop checklist.
- [`typography-craft.md`](skills/lodestar-ui/references/typography-craft.md) — Type roles/tokens, typeface selection/readability, measure/leading/tracking, variable fonts/OpenType, micro-typography, font loading/performance, script coverage/accessibility.
- [`color-and-theming.md`](skills/lodestar-ui/references/color-and-theming.md) — Tonal palettes (HCT/OKLCH), semantic roles/state layers, dark/HC/dynamic themes, contrast on rendered pixels, wide gamut/alpha, data-viz palettes, theming QA.
- [`iconography-and-imagery.md`](skills/lodestar-ui/references/iconography-and-imagery.md) — Icon systems/grid/stroke/usability testing, illustration style systems, photography/art direction, image delivery, AI-image review workflow, asset governance.
- [`motion-and-states.md`](skills/lodestar-ui/references/motion-and-states.md) — Motion principles/timing, transition patterns (container/shared-axis/fade/connected/View Transitions), micro-interactions, loading→content, button/state systems, reduced motion.
- [`design-engineering.md`](skills/lodestar-ui/references/design-engineering.md) — CSS layout/container queries/logical props/anchor positioning/`@starting-style`/View Transitions, LCP/INP/CLS, fonts/images, SPA focus/scroll, native parity, CI verification.

**Patterns & components**
- [`interaction-patterns.md`](skills/lodestar-ui/references/interaction-patterns.md) — Navigation/IA, onboarding, forms, loading, errors/empty states, modality, actions/menus, lists/tables, search, settings, auth, destructive actions, ethics.
- [`page-archetypes.md`](skills/lodestar-ui/references/page-archetypes.md) — Page blueprint template + app archetypes: auth, onboarding, settings/account, dashboard, search, list-detail, errors, billing/team; cross-page layouts.
- [`power-user-patterns.md`](skills/lodestar-ui/references/power-user-patterns.md) — Keyboard-first model, command palette, shortcuts, menus/context menus, inline editing, multi-select/bulk, drag-drop/reorder, panes/split view/tabs, undo/optimistic UI.
- [`complex-components.md`](skills/lodestar-ui/references/complex-components.md) — Deep specs: combobox/autocomplete/multi-select, date/time picker, upload/dropzone, rich text editor, data grid, tree, sliders/steppers, color picker, calendar, toast/banner, tooltip/popover, tours.

**Content, marketing & docs**
- [`content-ux-writing.md`](skills/lodestar-ui/references/content-ux-writing.md) — Voice/tone, UI copy patterns, accessible writing, localization, style conventions by platform.
- [`marketing-and-public-pages.md`](skills/lodestar-ui/references/marketing-and-public-pages.md) — Homepage/landing/pricing/comparison/trust/social proof/FAQ/about/contact, hero & carousel rules, text-over-image contrast, public-page states/QA.
- [`documentation-and-devtools-ux.md`](skills/lodestar-ui/references/documentation-and-devtools-ux.md) — Diátaxis docs IA, task/API/changelog anatomy, code samples/style guides, CLI & error output, VS Code/IDE extension UX, versioning/maintenance.
- [`ecommerce-product-discovery.md`](skills/lodestar-ui/references/ecommerce-product-discovery.md) — Baymard/NN/g homepage/category/PLP/PDP/search/facets, product media/variants/descriptions/reviews/shipping/returns/cross-sell, mobile/accessibility.

**AI, agents & production craft**
- [`ai-ux.md`](skills/lodestar-ui/references/ai-ux.md) — Interaction models, chat/copilot anatomy, output UX, agentic AI, memory, trust/safety, HAX 18 guidelines, evals, anti-patterns, 2026 pointers.
- [`agentic-and-agent-facing.md`](skills/lodestar-ui/references/agentic-and-agent-facing.md) — Agentic UX, agents as users (accessibility tree, vision, API), agent-ready interfaces, MCP/A2A/ACP/AP2/NLWeb, llms.txt caveat, strategic opt-outs.
- [`verification-and-ai-evaluation.md`](skills/lodestar-ui/references/verification-and-ai-evaluation.md) — Evidence standard, implementation test matrix, axe/Playwright/Storybook/Accessibility Inspector, screenshot review, Design2Code/UIClip/DesignBench, NN/g AI design studies (2024–2026), anti-slop evaluation rubric, judge calibration, freshness protocol.
- [`production-craft.md`](skills/lodestar-ui/references/production-craft.md) — Anti-slop evidence (NN/g 2024–2026), context pack (DESIGN.md/UX), generation protocol, visual craft bar, brand direction, visual testing, red flags, production release gate.
- [`generation-playbook.md`](skills/lodestar-ui/references/generation-playbook.md) — Mandatory AI generation sequence, templates (UX context pack, mock data, direction, page blueprint, state matrix), worked slop→production examples, anchored rubric, stop gates, multi-run evaluation.

**Domain guides**
- [`offline-and-resilience.md`](skills/lodestar-ui/references/offline-and-resilience.md) — web.dev offline UX rules, connectivity state model, offline-by-default vs save-for-offline, cost transparency, multi-device sync, conflict UX, checklist.
- [`data-dense-ui.md`](skills/lodestar-ui/references/data-dense-ui.md) — Tables, density, selection/bulk actions, filters, pagination/virtualization, states, keyboard/AT, dashboard archetypes/metrics, chart selection/craft, accessibility, scale checklist.
- [`commerce-and-subscriptions.md`](skills/lodestar-ui/references/commerce-and-subscriptions.md) — Baymard checkout findings, checkout/payment/wallet rules, subscriptions, cancellation, FTC/BEUC/OECD dark-pattern baseline, NN/g unsubscribe research.
- [`identity-security-and-trust.md`](skills/lodestar-ui/references/identity-security-and-trust.md) — Passkeys/FIDO UX, NIST 800-63B-4, RFC 9700, sessions/recovery/deletion, consent/privacy, Safety by Design, ICO Children's Code, Ofcom age assurance, moderation/report/appeal.
- [`notifications-and-messaging.md`](skills/lodestar-ui/references/notifications-and-messaging.md) — Channel choice by urgency (SMS/push/email/in-app), content anatomy, platform specifics, permission priming, interruptibility (CHI 2016), preferences & unsubscribe, email/newsletter visual craft & accessibility.
- [`global-and-input.md`](skills/lodestar-ui/references/global-and-input.md) — Text expansion, CLDR/ICU, names/addresses/phones, fonts/scripts, RTL/bidi, logical CSS, forms/autofill/IME/validation/complex fields, GOV.UK error patterns.
- [`haptics-sound-and-voice.md`](skills/lodestar-ui/references/haptics-sound-and-voice.md) — Apple/Android/Microsoft haptics principles, sound cues, multimodal voice/conversation design, privacy/accessibility checklists.
- [`surfaces-xr-auto-foldables.md`](skills/lodestar-ui/references/surfaces-xr-auto-foldables.md) — visionOS, Android XR (headsets vs glasses, additive displays), Meta Horizon OS, CarPlay/Android Auto, foldables/dual-screen postures, checklists.

**Research, systems & checklists**
- [`research-methods.md`](skills/lodestar-ui/references/research-methods.md) — Heuristics, qualitative/quantitative methods, test scripts, HEART/SUS/SEQ, A/B testing, synthesis.
- [`design-critique-and-redesign.md`](skills/lodestar-ui/references/design-critique-and-redesign.md) — Critique facilitation (NN/g), defining "good" for nondeterministic AI, judge–evaluate–iterate, evidence-based anti-slop defaults, redesign/change aversion/HEART, Nathan Curtis specs, DTCG 2025.10.
- [`design-systems.md`](skills/lodestar-ui/references/design-systems.md) — Token architecture, component specs, documentation, governance, learning from public systems, AI-friendly systems, Google Labs DESIGN.md + UX context, DTCG 2025.10.
- [`checklists.md`](skills/lodestar-ui/references/checklists.md) — Universal design review, WCAG release gate, forms, navigation, AI, platform-fit, agent-facing, offline, data-dense, commerce, identity/safety, i18n/input, haptics/voice, XR/auto, verification checklists, production anti-slop gate (§19), marketing/page archetypes/craft/power-user/design-engineering/e-commerce/docs-email checklists (§20–§25), spec/handoff templates.

**Sources & provenance**
- [`sources.md`](skills/lodestar-ui/references/sources.md) — Canonical links, research/protocol sources, visual/AI-craft research, evidence & provenance map, what changed in 2025–2026, update guide.
- [`sources-extensions.md`](skills/lodestar-ui/references/sources-extensions.md) — v1.3.0 source links (NN/g 2024–2026, Baymard 2026, platform/design-system docs, web standards, docs/style guides) + provenance map.

</details>

Also included in the repository: `.claude-plugin/marketplace.json` + `plugins/lodestar-ui/` (Claude Code plugin), `catalog/` (OpenCode HTTP catalog), `bin/lodestar-ui.mjs` (installer CLI), `install.sh`, `install.ps1`, and `examples/` with the raw HTML and screenshots used above.

---

<a id="dev"></a>

## Repository & development

<details>
<summary><b>Layout, build commands, validation and release checklist</b></summary>

```text
lodestar-ui/
├── skills/lodestar-ui/            # canonical skill source (edit here)
│   ├── SKILL.md
│   └── references/*.md
├── plugins/lodestar-ui/           # Claude Code plugin (generated skill copy + manifest + icon)
├── catalog/                       # OpenCode HTTP catalog (generated copy)
├── .claude-plugin/marketplace.json
├── bin/lodestar-ui.mjs            # installer CLI (published on npm)
├── scripts/build.mjs              # validation + sync
├── install.sh / install.ps1       # one-line installers
├── examples/                      # real with-skill / without-skill comparison artifacts
├── assets/                        # icon + README hero
├── package.json
├── CHANGELOG.md
└── LICENSE
```

`plugins/lodestar-ui/skills/lodestar-ui/` and `catalog/lodestar-ui/` are **generated** from `skills/lodestar-ui/` by `npm run build` — never edit them by hand.

```bash
npm run build                      # validate + sync plugin and catalog copies
npm run check                      # fail if generated copies are out of sync
npm test                           # check + CLI dry-run
claude plugin validate .           # validate Claude marketplace (if Claude Code is installed)
claude plugin validate ./plugins/lodestar-ui
npx skills add ./ --list           # verify discovery by the open skills CLI
```

Validation enforced by `scripts/build.mjs`:

- Agent Skills frontmatter: `name: lodestar-ui`, `description` ≤ 1024 chars.
- Antigravity portability limits: `SKILL.md` body ≤ 24,000 bytes; every file ≤ 800 lines and ≤ 45 KiB.
- Claude plugin/marketplace manifests match the package version.
- Plugin and catalog copies are byte-identical to `skills/lodestar-ui/`.

**Release checklist**

1. Edit `skills/lodestar-ui/` (canonical source).
2. Bump the version in `package.json`, `plugins/lodestar-ui/.claude-plugin/plugin.json`, and `skills/lodestar-ui/SKILL.md` (`metadata.version`).
3. Run `npm run build`; update `CHANGELOG.md`.
4. Commit and push; publish to npm with `npm publish --access public`.
5. Users update with `npx -y lodestar-ui install` (or `npx skills update -g`, re-running the one-liner, or `/plugin` update in Claude Code).

</details>

---

## Sources, freshness & license

Lodestar UI is a curated synthesis of public design guidelines; every source is linked in [`sources.md`](skills/lodestar-ui/references/sources.md) and [`sources-extensions.md`](skills/lodestar-ui/references/sources-extensions.md) (checked **December 2026**). It does not reproduce proprietary documentation — it encodes principles, thresholds, and decision rules in original words, with citations. For release-specific details, the skill instructs agents to verify live sources. Update cadence: after Apple WWDC, Google I/O, Microsoft Build, and W3C/WAI changes.

[MIT](LICENSE) © 2026 ItsVilax · Made for people who care how interfaces feel — and for the agents helping them ship.
