<p align="center">
  <img src="assets/icon.png" width="128" alt="Lodestar UI icon" />
</p>

<h1 align="center">Lodestar UI</h1>

<p align="center"><strong>The guiding star for interface decisions.</strong><br/>
A cross-platform UX/UI design knowledge base for AI agents.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/lodestar-ui"><img alt="npm" src="https://img.shields.io/npm/v/lodestar-ui.svg" /></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-f6c453.svg" /></a>
  <a href="https://agentskills.io"><img alt="Agent Skills compatible" src="https://img.shields.io/badge/Agent%20Skills-compatible-2ea44f.svg" /></a>
</p>

---

**Lodestar UI** is an [Agent Skill](https://agentskills.io) that turns any compatible AI coding agent into a senior product designer, design-systems engineer, and accessibility specialist.

One `SKILL.md` core + **38 deep-dive references + 2 source maps**: a complete, opinionated design base covering Apple HIG, Material 3 / M3 Expressive, Microsoft Fluent 2, Web, accessibility, production craft & anti-slop, UX writing, AI & agentic UX, agent-facing design, verification & AI evaluation, research, design systems and domain guides.

- **Cross-platform**: Apple HIG (Liquid Glass, iPhone Duo, Generative AI), Material 3 / M3 Expressive / Android (phones, foldables, Wear OS, TV, XR, Auto), Fluent 2 / Windows 11, HarmonyOS, One UI, KDE, GNOME, games, XR, TV, wearables, cars, voice.
- **Cross-cutting**: WCAG 2.2, ARIA/APG, keyboard and screen reader behavior, visual craft, production craft & anti-slop (context packs, DESIGN.md, visual quality bar, visual testing), public/marketing pages, page archetypes, brand/art direction, typography/typesetting, color systems/theming, iconography/illustration/photography, motion/states, power-user patterns, complex components, design engineering, interaction patterns, UX writing, AI/agentic UX, agent-facing design (agents as users, MCP/A2A/ACP/AP2/NLWeb), verification & AI evaluation, generation playbook, research methods, design tokens, governance.
- **Domain guides**: offline & resilience, data-dense dashboards/charts, e-commerce discovery/checkout/payments/subscriptions, identity/security/privacy/safety, notifications/email, i18n/RTL/input/forms, haptics/sound/voice, XR/automotive/foldables, developer docs/DevTools, critique/anti-slop/redesign.
- **Evidence-aware**: sourced rules carry dated primary links; authored heuristics are labeled *Synthesis*; a provenance map in `sources.md` shows what is grounded vs authored.
- **Operational**: priority order when guidelines conflict, playbooks (design, review, spec, copy, AI feature, a11y audit, agent-facing, verify implementation), decision shortcuts, hard red flags, checklists, and spec templates.
- **Current**: sources checked **December 2026**, with live-source links (Apple HIG JSON, Material sitemap, vendor docs, research, protocols) for freshness.

---

## Install

### Option 1 — npm / npx (fastest · all major harnesses + DeepSeek Harness)

```bash
# Install globally into every supported harness (Claude Code, Codex, OpenCode,
# Google Antigravity, DeepSeek Harness, Hermes Agent + universal .agents)
npx -y lodestar-ui install

# Pick harnesses / scope / custom directory
npx -y lodestar-ui install --harness claude-code,codex,opencode,dsh
npx -y lodestar-ui install --project --harness all
npx -y lodestar-ui install --dir ./my-skills

# Inspect / remove
npx -y lodestar-ui status
npx -y lodestar-ui remove --harness claude-code
```

Requires Node.js 18+. Package: [`lodestar-ui` on npm](https://www.npmjs.com/package/lodestar-ui).

Default: global install for **Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness (DSH), Hermes Agent**, and the universal `.agents/skills` directory (shared by Codex and other tools).

| Where it lands | Path |
|---|---|
| Claude Code | `~/.claude/skills/lodestar-ui` |
| Codex + universal `.agents` | `~/.agents/skills/lodestar-ui` |
| OpenCode | `~/.config/opencode/skills/lodestar-ui` |
| Google Antigravity | `~/.gemini/config/skills/lodestar-ui` |
| DeepSeek Harness (DSH) | `~/.dsh/skills/lodestar-ui` |
| Hermes Agent | `~/.hermes/skills/lodestar-ui` |

Re-run the install command any time to update; it cleanly replaces previous copies.

### Option 2 — Universal Agent Skills CLI (78+ harnesses)

Works with **Claude Code, Codex, OpenCode, Antigravity, Hermes Agent, Cursor, Gemini CLI, GitHub Copilot, Cline, Windsurf, Zed, Roo Code, Amp, Kiro, Warp, Qwen Code** and [70+ more](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). Requires Node.js 22.20+.

```bash
# Auto-detect installed agents, install globally
npx skills add ItsVilax/lodestar-ui -g

# Install globally into every agent the CLI supports (one command)
npx skills add ItsVilax/lodestar-ui -g --agent '*' -y

# Or pick your harnesses explicitly
npx skills add ItsVilax/lodestar-ui -g -a claude-code -a codex -a opencode -a antigravity -a hermes-agent -y

# Project-local instead of global: drop -g
npx skills add ItsVilax/lodestar-ui -a claude-code -y
```

- Windows tip: add `--copy` if symlinks are unavailable (`npx skills add ItsVilax/lodestar-ui -g -a claude-code --copy -y`).
- Update: `npx skills update -g`. Remove: `npx skills remove lodestar-ui -g -a claude-code`.

### Option 3 — One-line installers (no Node.js required)

Self-contained installers download the latest Lodestar UI from GitHub and copy the skill into every supported harness (same locations as Option 1), **including DeepSeek Harness (DSH)**.

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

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

### Option 4 — Claude Code native plugin marketplace

```bash
# One command from your shell (adds the marketplace and installs the plugin)
claude plugin install lodestar-ui --marketplace ItsVilax/lodestar-ui
```

Or inside Claude Code:

```text
/plugin marketplace add ItsVilax/lodestar-ui
/plugin install lodestar-ui@lodestar
```

The plugin is namespaced, so invoke it as `/lodestar-ui:lodestar-ui`. If you prefer the plain `/lodestar-ui` command, use Option 1, 2, or 3 instead (skill-only install into `~/.claude/skills/lodestar-ui`).

### Option 5 — OpenCode remote catalog (auto-synced via `opencode.jsonc`)

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "skills": [
    "https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/catalog/"
  ]
}
```

OpenCode fetches `catalog/index.json`, then `catalog/lodestar-ui/*` (all 41 files). The entry carries a `version`; bumping it refreshes cached copies. You can also install with Option 1, 2, or 3.

### Option 6 — Manual copy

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

---

## Harness support matrix

Every harness ID below can also be installed directly with `npx -y lodestar-ui install --harness <id>` (IDs: `claude-code`, `codex`, `opencode`, `antigravity`, `dsh`, `hermes`, `agents`).

| Harness | Easiest install | Global location | Notes |
|---|---|---|---|
| **Claude Code** | `npx -y lodestar-ui install --harness claude-code` · or `npx skills add … -a claude-code` · or plugin | `~/.claude/skills/lodestar-ui` | Plugin → `/lodestar-ui:lodestar-ui`; skill → `/lodestar-ui` |
| **OpenAI Codex** | `npx -y lodestar-ui install --harness codex` · or `npx skills add … -a codex` | `~/.agents/skills/lodestar-ui` | Loads from cross-tool `.agents/skills` |
| **OpenCode** | `npx -y lodestar-ui install --harness opencode` · or remote catalog · or `npx skills add … -a opencode` | `~/.config/opencode/skills/lodestar-ui` (native) / `~/.agents/skills/lodestar-ui` | Auto-invoked; mention `lodestar-ui` |
| **Google Antigravity** | `npx -y lodestar-ui install --harness antigravity` · or `npx skills add … -a antigravity` | `~/.gemini/config/skills/lodestar-ui` | Workspace scope: `.agents/skills/lodestar-ui`; invoke `/lodestar-ui` |
| **DeepSeek Harness (DSH)** | `npx -y lodestar-ui install --harness dsh` · or one-line installer | `~/.dsh/skills/lodestar-ui` | Project: `.dsh/skills/lodestar-ui`; DSH also reads `.agents/skills` |
| **Hermes Agent** | `npx -y lodestar-ui install --harness hermes` · or `npx skills add … -a hermes-agent` | `~/.hermes/skills/lodestar-ui` | Invoke `/lodestar-ui` or browse `/skills` |
| **Cursor** | `npx skills add ItsVilax/lodestar-ui -g -a cursor -y` | `~/.agents/skills/lodestar-ui` | Via open `skills` CLI |
| **Gemini CLI** | `npx skills add ItsVilax/lodestar-ui -g -a gemini-cli -y` | `~/.agents/skills/lodestar-ui` | Via open `skills` CLI |
| **GitHub Copilot** | `npx skills add ItsVilax/lodestar-ui -g -a github-copilot -y` | `~/.agents/skills/lodestar-ui` | Via open `skills` CLI |
| **Cline, Windsurf, Zed, Amp, Roo Code, Kiro, Warp, Qwen Code, …** | `npx skills add ItsVilax/lodestar-ui -g -a <agent> -y` | per agent | Full agent IDs: [skills docs](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) |
| **Everything else** | `npx skills add ItsVilax/lodestar-ui -g --agent '*' -y` | per agent | Installs to all 78 supported agents |

Update / remove: re-run the install command to update. Remove with `npx -y lodestar-ui remove --harness <id>` (or `remove` for all global harnesses), `npx skills remove lodestar-ui -g`, or delete the `<skills-dir>/lodestar-ui` folder.

---

## Usage

Once installed, the agent sees `lodestar-ui`'s name and description on every turn and loads the full skill when a task matches. You can also invoke it explicitly:

- **OpenCode**: mention `@lodestar-ui` or ask a design question; the `skill` tool loads it.
- **Claude Code**: `/lodestar-ui` (skill install) or `/lodestar-ui:lodestar-ui` (plugin).
- **Antigravity / Hermes Agent**: `/lodestar-ui`.
- **Codex / DSH / others**: just ask; the skill triggers automatically.

Example prompts:

```text
Design a checkout screen for iOS with Apple Pay, saved cards, and an address form.
Review this dashboard for UX issues and WCAG 2.2 AA violations.
Write the empty, loading, error, and permission-denied states for a "Team members" page.
Give me a component spec for FilterChip on Android (variants, states, keyboard, TalkBack, tokens).
Audit this microcopy and rewrite the errors and buttons.
Design an approval flow for an AI agent that can send emails and edit files.
Design a production-grade analytics dashboard; use the existing DESIGN.md tokens and avoid generic AI-dashboard slop.
Design a SaaS landing page and pricing page backed by real proof and transparent pricing — no generic hero + three cards.
Set a production type system and color system (light/dark/HC + tokens) for our brand; verify contrast in every theme.
Redesign this product detail page and category page using e-commerce discovery evidence; audit search, filters, variants, and reviews.
Write developer docs and CLI error output for our API using Diátaxis and accessible code blocks.
```

---

## What's inside

| Reference | Covers |
|---|---|
| `SKILL.md` | Core model: priority order, universal laws, cross-platform quick reference, playbooks, decision shortcuts, red flags, anti-slop production bar, deliverable conventions |
| `references/apple-hig.md` | Apple HIG principles, foundations, patterns, components, inputs, per-platform rules, Liquid Glass, iPhone Duo, Generative AI |
| `references/material-android.md` | Material 3, M3 Expressive, color/type/shape/motion/layout foundations, components, Android, Wear OS, TV, XR, Auto |
| `references/microsoft-fluent.md` | Fluent 2, Windows 11 principles, tokens, Mica/Acrylic, WinUI/Fluent React, Microsoft accessibility & writing |
| `references/other-platforms.md` | HarmonyOS, One UI, KDE, GNOME, games, XR heuristics, TV, wearables, automotive, voice |
| `references/web.md` | Semantic HTML, ARIA, focus/keyboard, forms, responsive, motion, Core Web Vitals, i18n, PWA, tokens |
| `references/accessibility.md` | WCAG 2.2 (including new criteria), semantics/ARIA, domain rules, platform features, legal context, testing |
| `references/visual-design.md` | Hierarchy, spacing/grid, typography, color, icons/imagery, motion, elevation/shape, dark mode, data viz, DTCG tokens, NN/g/Carbon/Polaris craft rules, AI-image review (deep dives below) |
| `references/brand-and-art-direction.md` | Brand system, logo/marks, distinctive assets, art direction, brand-in-product, human/handmade trust signals, brand anti-slop checklist |
| `references/typography-craft.md` | Type roles/tokens, typeface selection/readability, measure/leading/tracking, variable fonts/OpenType, micro-typography, font loading/performance, script coverage/accessibility |
| `references/color-and-theming.md` | Tonal palettes (HCT/OKLCH), semantic roles/state layers, dark/HC/dynamic themes, contrast on rendered pixels, wide gamut/alpha, data-viz palettes, theming QA |
| `references/iconography-and-imagery.md` | Icon systems/grid/stroke/usability testing, illustration style systems, photography/art direction, image delivery, AI-image review workflow, asset governance |
| `references/motion-and-states.md` | Motion principles/timing, transition patterns (container/shared-axis/fade/connected/View Transitions), micro-interactions, loading→content, button/state systems, reduced motion |
| `references/production-craft.md` | Anti-slop evidence (NN/g 2024–2026), context pack (DESIGN.md/UX), generation protocol, visual craft bar, brand direction, visual testing, red flags, production release gate |
| `references/generation-playbook.md` | Mandatory AI generation sequence, templates (UX context pack, mock data, direction, page blueprint, state matrix), worked slop→production examples, anchored rubric, stop gates, multi-run evaluation |
| `references/marketing-and-public-pages.md` | Homepage/landing/pricing/comparison/trust/social proof/FAQ/about/contact, hero & carousel rules, text-over-image contrast, public-page states/QA |
| `references/page-archetypes.md` | Page blueprint template + app archetypes: auth, onboarding, settings/account, dashboard, search, list-detail, errors, billing/team; cross-page layouts |
| `references/power-user-patterns.md` | Keyboard-first model, command palette, shortcuts, menus/context menus, inline editing, multi-select/bulk, drag-drop/reorder, panes/split view/tabs, undo/optimistic UI |
| `references/complex-components.md` | Deep specs: combobox/autocomplete/multi-select, date/time picker, upload/dropzone, rich text editor, data grid, tree, sliders/steppers, color picker, calendar, toast/banner, tooltip/popover, tours |
| `references/design-engineering.md` | CSS layout/container queries/logical props/anchor positioning/`@starting-style`/View Transitions, LCP/INP/CLS, fonts/images, SPA focus/scroll, native parity, CI verification |
| `references/ecommerce-product-discovery.md` | Baymard/NN/g homepage/category/PLP/PDP/search/facets, product media/variants/descriptions/reviews/shipping/returns/cross-sell, mobile/accessibility |
| `references/documentation-and-devtools-ux.md` | Diátaxis docs IA, task/API/changelog anatomy, code samples/style guides, CLI & error output, VS Code/IDE extension UX, versioning/maintenance |
| `references/interaction-patterns.md` | Navigation/IA, onboarding, forms, loading, errors/empty states, modality, actions/menus, lists/tables, search, settings, auth, destructive actions, ethics |
| `references/content-ux-writing.md` | Voice/tone, UI copy patterns, accessible writing, localization, style conventions by platform |
| `references/ai-ux.md` | Interaction models, chat/copilot anatomy, output UX, agentic AI, memory, trust/safety, HAX 18 guidelines, evals, anti-patterns, 2026 pointers |
| `references/agentic-and-agent-facing.md` | Agentic UX (Microsoft Learn/Design, Google Cloud, NN/g), agents as users (accessibility tree, vision, API), agent-ready interfaces, MCP/A2A/ACP/AP2/NLWeb, llms.txt caveat, strategic opt-outs |
| `references/verification-and-ai-evaluation.md` | Evidence standard, implementation test matrix, axe/Playwright/Storybook/Accessibility Inspector, screenshot review, Design2Code/UIClip/DesignBench, NN/g AI design studies (2024–2026), anti-slop evaluation rubric, judge calibration, clarifying-question research, freshness protocol |
| `references/design-critique-and-redesign.md` | Critique facilitation (NN/g), defining "good" for nondeterministic AI, judge–evaluate–iterate, evidence-based anti-slop defaults + `production-craft.md` pointer, redesign/change aversion/HEART, Nathan Curtis specs, DTCG 2025.10 |
| `references/offline-and-resilience.md` | web.dev offline UX rules, connectivity state model, offline-by-default vs save-for-offline, cost transparency, multi-device sync, conflict UX, checklist |
| `references/data-dense-ui.md` | Tables, density, selection/bulk actions, filters, pagination/virtualization, states, keyboard/AT, dashboard archetypes/metrics, chart selection/craft, accessibility, scale checklist |
| `references/commerce-and-subscriptions.md` | Baymard checkout findings, checkout/payment/wallet rules, subscriptions, cancellation, FTC/BEUC/OECD dark-pattern baseline, NN/g unsubscribe research (discovery in `ecommerce-product-discovery.md`) |
| `references/identity-security-and-trust.md` | Passkeys/FIDO UX, NIST 800-63B-4, RFC 9700, sessions/recovery/deletion, consent/privacy, Safety by Design, ICO Children's Code, Ofcom age assurance, moderation/report/appeal |
| `references/notifications-and-messaging.md` | Channel choice by urgency (SMS/push/email/in-app), content anatomy, platform specifics, permission priming, interruptibility (CHI 2016), preferences & unsubscribe, email/newsletter visual craft & accessibility |
| `references/global-and-input.md` | Text expansion, CLDR/ICU, names/addresses/phones, fonts/scripts, RTL/bidi, logical CSS, forms/autofill/IME/validation/complex fields, GOV.UK error patterns |
| `references/haptics-sound-and-voice.md` | Apple/Android/Microsoft haptics principles, sound cues, multimodal voice/conversation design, privacy/accessibility checklists |
| `references/surfaces-xr-auto-foldables.md` | visionOS, Android XR (headsets vs glasses, additive displays), Meta Horizon OS, CarPlay/Android Auto, foldables/dual-screen postures, checklists |
| `references/research-methods.md` | Heuristics, qualitative/quantitative methods, test scripts, HEART/SUS/SEQ, A/B testing, synthesis |
| `references/design-systems.md` | Token architecture, component specs, documentation, governance, learning from public systems, AI-friendly systems, Google Labs DESIGN.md + UX context, DTCG 2025.10 |
| `references/checklists.md` | Universal design review, WCAG release gate, forms, navigation, AI, platform-fit, agent-facing, offline, data-dense, commerce, identity/safety, i18n/input, haptics/voice, XR/auto, verification checklists, production anti-slop gate (§19), marketing/page archetypes/craft/power-user/design-engineering/e-commerce/docs-email checklists (§20–§25), spec/handoff templates |
| `references/sources.md` | Canonical links, research/protocol sources, visual/AI-craft research, evidence & provenance map, what changed in 2025–2026, update guide; points to `sources-extensions.md` |
| `references/sources-extensions.md` | v1.3.0 source links (NN/g 2024–2026, Baymard 2026, platform/design-system docs, web standards, docs/style guides) + provenance map |

Also included: `.claude-plugin/marketplace.json` + `plugins/lodestar-ui/` (Claude Code plugin), `catalog/` (OpenCode HTTP catalog), `bin/lodestar-ui.mjs` (installer CLI), `install.sh`, `install.ps1`.

---

## Repository layout

```text
lodestar-ui/
├── skills/lodestar-ui/            # canonical skill source (edit here)
│   ├── SKILL.md
│   └── references/*.md
├── plugins/lodestar-ui/           # Claude Code plugin (generated copy + manifest + icon)
│   ├── .claude-plugin/plugin.json
│   ├── assets/icon.png
│   └── skills/lodestar-ui/…
├── catalog/                       # OpenCode HTTP catalog (generated copy)
│   ├── index.json
│   └── lodestar-ui/…
├── .claude-plugin/marketplace.json
├── bin/lodestar-ui.mjs            # installer CLI (published on npm)
├── scripts/build.mjs              # validation + sync
├── install.sh / install.ps1       # one-line installers
├── assets/icon.png
├── package.json
├── CHANGELOG.md
└── LICENSE
```

The `plugins/lodestar-ui/skills/lodestar-ui/` and `catalog/lodestar-ui/` directories are **generated** from `skills/lodestar-ui/` by `npm run build` — never edit them by hand.

---

## Development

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

Published on npm as [`lodestar-ui`](https://www.npmjs.com/package/lodestar-ui).

---

## Sources & freshness

Lodestar UI is a curated synthesis of public design guidelines; every source is linked in `references/sources.md` + `references/sources-extensions.md` (checked **December 2026**). It does not reproduce proprietary documentation — it encodes principles, thresholds, and decision rules in original words, with citations. For release-specific details, the skill instructs agents to verify live sources.

Update cadence: after Apple WWDC, Google I/O, Microsoft Build, and W3C/WAI changes.

## License

[MIT](LICENSE) © 2026 ItsVilax
