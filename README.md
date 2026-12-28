<p align="center">
  <img src="assets/icon.png" width="128" alt="Lodestar UI icon" />
</p>

<h1 align="center">Lodestar UI</h1>

<p align="center"><strong>The guiding star for interface decisions.</strong><br/>
A cross-platform UX/UI design knowledge base for AI agents.</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-f6c453.svg" /></a>
  <a href="https://agentskills.io"><img alt="Agent Skills compatible" src="https://img.shields.io/badge/Agent%20Skills-compatible-2ea44f.svg" /></a>
  <img alt="Version 1.0.0" src="https://img.shields.io/badge/version-1.0.0-1f3270.svg" />
</p>

---

**Lodestar UI** is an [Agent Skill](https://agentskills.io) that turns any compatible AI coding agent into a senior product designer, design-systems engineer, and accessibility specialist.

One `SKILL.md` core + **14 deep-dive references** (~3,100 lines, ~39,000 words): a complete, opinionated design base covering Apple HIG, Material 3 / M3 Expressive, Microsoft Fluent 2, Web, accessibility, UX writing, AI UX, research, and design systems.

- **Cross-platform**: Apple HIG (Liquid Glass, iPhone Duo, Generative AI), Material 3 / M3 Expressive / Android (phones, foldables, Wear OS, TV, XR, Auto), Fluent 2 / Windows 11, HarmonyOS, One UI, KDE, GNOME, games, XR, TV, wearables, cars, voice.
- **Cross-cutting**: WCAG 2.2, ARIA/APG, keyboard and screen reader behavior, visual craft, interaction patterns, UX writing, AI/agent UX, research methods, design tokens, governance.
- **Operational**: priority order when guidelines conflict, playbooks (design, review, spec, copy, AI feature, accessibility audit), decision shortcuts, hard red flags, checklists, and spec templates.
- **Current**: sources checked **December 2026**, with live-source links (Apple HIG JSON, Material sitemap, Claude/other docs) for freshness.

---

## Install

### Option 1 вЂ” Universal Agent Skills CLI (recommended В· 78+ harnesses)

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

### Option 2 вЂ” One-line installers (all major harnesses + DeepSeek Harness)

Self-contained installers (no Node.js required) download the latest Lodestar UI from GitHub and copy the skill into every supported harness, **including DeepSeek Harness (DSH)**, which the universal `skills` CLI does not cover yet.

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

Default: global install for **Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness (DSH), Hermes Agent**, and the universal `.agents/skills` directory (shared by Codex and other tools).

| Where it lands | Path |
|---|---|
| Claude Code | `~/.claude/skills/lodestar-ui` |
| Codex + universal `.agents` | `~/.agents/skills/lodestar-ui` |
| OpenCode | `~/.config/opencode/skills/lodestar-ui` |
| Google Antigravity | `~/.gemini/config/skills/lodestar-ui` |
| DeepSeek Harness (DSH) | `~/.dsh/skills/lodestar-ui` |
| Hermes Agent | `~/.hermes/skills/lodestar-ui` |

```bash
# macOS / Linux вЂ” choose harnesses, project scope, custom dirs, or preview
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh -s -- --harness claude-code,codex,opencode,dsh
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh -s -- --project --harness all
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh -s -- --dir ./my-skills --dry-run
```

```powershell
# Windows вЂ” download install.ps1 for flags, or preset options via environment variables
.\install.ps1 --project --harness opencode,claude-code
$env:LODESTAR_HARNESS = 'claude-code,dsh'; irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

Re-run the installer any time to update; re-running also cleanly replaces previous copies.

**Advanced вЂ” Node CLI** (same logic, plus `status`, `remove`, `harnesses`):

```bash
# npm 12+ requires --allow-git=all for GitHub packages; omit it on older npm
npx -y --allow-git=all github:ItsVilax/lodestar-ui install
npx -y --allow-git=all github:ItsVilax/lodestar-ui install --harness claude-code,codex,dsh
npx -y --allow-git=all github:ItsVilax/lodestar-ui status
npx -y --allow-git=all github:ItsVilax/lodestar-ui remove --harness claude-code
```

### Option 3 вЂ” Claude Code native plugin marketplace

```bash
# One command from your shell (adds the marketplace and installs the plugin)
claude plugin install lodestar-ui --marketplace ItsVilax/lodestar-ui
```

Or inside Claude Code:

```text
/plugin marketplace add ItsVilax/lodestar-ui
/plugin install lodestar-ui@lodestar
```

The plugin is namespaced, so invoke it as `/lodestar-ui:lodestar-ui`. If you prefer the plain `/lodestar-ui` command, use Option 1 or 2 instead (skill-only install into `~/.claude/skills/lodestar-ui`).

### Option 4 вЂ” OpenCode remote catalog (auto-synced via `opencode.jsonc`)

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "skills": [
    "https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/catalog/"
  ]
}
```

OpenCode fetches `catalog/index.json`, then `catalog/lodestar-ui/*` (all 15 files). The entry carries a `version`; bumping it refreshes cached copies. You can also install with Option 1 / 2 (`-a opencode`).

### Option 5 вЂ” Manual copy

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

| Harness | Easiest install | Global location | Notes |
|---|---|---|---|
| **Claude Code** | `npx skills add ItsVilax/lodestar-ui -g -a claude-code -y` В· or plugin В· or one-line installer | `~/.claude/skills/lodestar-ui` | Plugin в†’ `/lodestar-ui:lodestar-ui`; skill в†’ `/lodestar-ui` |
| **OpenAI Codex** | `npx skills add ItsVilax/lodestar-ui -g -a codex -y` В· or one-line installer | `~/.agents/skills/lodestar-ui` | Loads from cross-tool `.agents/skills` |
| **OpenCode** | `npx skills add ItsVilax/lodestar-ui -g -a opencode -y` В· or remote catalog В· or one-line installer | `~/.config/opencode/skills/lodestar-ui` (native) / `~/.agents/skills/lodestar-ui` | Auto-invoked; mention `lodestar-ui` |
| **Google Antigravity** | `npx skills add ItsVilax/lodestar-ui -g -a antigravity -y` В· or one-line installer | `~/.gemini/config/skills/lodestar-ui` | Workspace scope: `.agents/skills/lodestar-ui`; invoke `/lodestar-ui` |
| **DeepSeek Harness (DSH)** | One-line installer (`install.sh` / `install.ps1`) | `~/.dsh/skills/lodestar-ui` | Project: `.dsh/skills/lodestar-ui`; DSH also reads `.agents/skills` |
| **Hermes Agent** | `npx skills add ItsVilax/lodestar-ui -g -a hermes-agent -y` В· or one-line installer | `~/.hermes/skills/lodestar-ui` | Invoke `/lodestar-ui` or browse `/skills` |
| **Cursor** | `npx skills add ItsVilax/lodestar-ui -g -a cursor -y` | `~/.agents/skills/lodestar-ui` | Via open `skills` CLI |
| **Gemini CLI** | `npx skills add ItsVilax/lodestar-ui -g -a gemini-cli -y` | `~/.agents/skills/lodestar-ui` | Via open `skills` CLI |
| **GitHub Copilot** | `npx skills add ItsVilax/lodestar-ui -g -a github-copilot -y` | `~/.agents/skills/lodestar-ui` | Via open `skills` CLI |
| **Cline, Windsurf, Zed, Amp, Roo Code, Kiro, Warp, Qwen Code, вЂ¦** | `npx skills add ItsVilax/lodestar-ui -g -a <agent> -y` | per agent | Full agent IDs: [skills docs](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) |
| **Everything else** | `npx skills add ItsVilax/lodestar-ui -g --agent '*' -y` | per agent | Installs to all 78 supported agents |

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
```

---

## What's inside

| Reference | Covers |
|---|---|
| `SKILL.md` | Core model: priority order, universal laws, cross-platform quick reference, playbooks, decision shortcuts, red flags, deliverable conventions |
| `references/apple-hig.md` | Apple HIG principles, foundations, patterns, components, inputs, per-platform rules, Liquid Glass, iPhone Duo, Generative AI |
| `references/material-android.md` | Material 3, M3 Expressive, color/type/shape/motion/layout foundations, components, Android, Wear OS, TV, XR, Auto |
| `references/microsoft-fluent.md` | Fluent 2, Windows 11 principles, tokens, Mica/Acrylic, WinUI/Fluent React, Microsoft accessibility & writing |
| `references/other-platforms.md` | HarmonyOS, One UI, KDE, GNOME, games, XR heuristics, TV, wearables, automotive, voice |
| `references/web.md` | Semantic HTML, ARIA, focus/keyboard, forms, responsive, motion, Core Web Vitals, i18n, PWA, tokens |
| `references/accessibility.md` | WCAG 2.2 (including new criteria), semantics/ARIA, domain rules, platform features, legal context, testing |
| `references/visual-design.md` | Hierarchy, spacing/grid, typography, color, icons/imagery, motion, elevation/shape, dark mode, data viz, DTCG tokens |
| `references/interaction-patterns.md` | Navigation/IA, onboarding, forms, loading, errors/empty states, modality, actions/menus, lists/tables, search, settings, auth, destructive actions, ethics |
| `references/content-ux-writing.md` | Voice/tone, UI copy patterns, accessible writing, localization, style conventions by platform |
| `references/ai-ux.md` | Interaction models, chat/copilot anatomy, output UX, agentic AI, memory, trust/safety, HAX 18 guidelines, evals, anti-patterns |
| `references/research-methods.md` | Heuristics, qualitative/quantitative methods, test scripts, HEART/SUS/SEQ, A/B testing, synthesis |
| `references/design-systems.md` | Token architecture, component specs, documentation, governance, learning from public systems, AI-friendly systems |
| `references/checklists.md` | Universal design review, WCAG release gate, forms, navigation, AI, platform-fit checklists, spec/handoff templates |
| `references/sources.md` | Canonical links to every source, what changed in 2025вЂ“2026, update guide |

Also included: `.claude-plugin/marketplace.json` + `plugins/lodestar-ui/` (Claude Code plugin), `catalog/` (OpenCode HTTP catalog), `bin/lodestar-ui.mjs` (installer CLI), `install.sh`, `install.ps1`.

---

## Repository layout

```text
lodestar-ui/
в”њв”Ђв”Ђ skills/lodestar-ui/            # canonical skill source (edit here)
в”‚   в”њв”Ђв”Ђ SKILL.md
в”‚   в””в”Ђв”Ђ references/*.md
в”њв”Ђв”Ђ plugins/lodestar-ui/           # Claude Code plugin (generated copy + manifest + icon)
в”‚   в”њв”Ђв”Ђ .claude-plugin/plugin.json
в”‚   в”њв”Ђв”Ђ assets/icon.png
в”‚   в””в”Ђв”Ђ skills/lodestar-ui/вЂ¦
в”њв”Ђв”Ђ catalog/                       # OpenCode HTTP catalog (generated copy)
в”‚   в”њв”Ђв”Ђ index.json
в”‚   в””в”Ђв”Ђ lodestar-ui/вЂ¦
в”њв”Ђв”Ђ .claude-plugin/marketplace.json
в”њв”Ђв”Ђ bin/lodestar-ui.mjs            # installer CLI
в”њв”Ђв”Ђ scripts/build.mjs              # validation + sync
в”њв”Ђв”Ђ install.sh / install.ps1       # one-line installers
в”њв”Ђв”Ђ assets/icon.png
в”њв”Ђв”Ђ package.json
в”њв”Ђв”Ђ CHANGELOG.md
в””в”Ђв”Ђ LICENSE
```

The `plugins/lodestar-ui/skills/lodestar-ui/` and `catalog/lodestar-ui/` directories are **generated** from `skills/lodestar-ui/` by `npm run build` вЂ” never edit them by hand.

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

- Agent Skills frontmatter: `name: lodestar-ui`, `description` в‰¤ 1024 chars.
- Antigravity portability limits: `SKILL.md` body в‰¤ 24,000 bytes; every file в‰¤ 800 lines and в‰¤ 45 KiB.
- Claude plugin/marketplace manifests match the package version.
- Plugin and catalog copies are byte-identical to `skills/lodestar-ui/`.

**Release checklist**

1. Edit `skills/lodestar-ui/` (canonical source).
2. Bump the version in `package.json`, `plugins/lodestar-ui/.claude-plugin/plugin.json`, and `skills/lodestar-ui/SKILL.md` (`metadata.version`).
3. Run `npm run build`; update `CHANGELOG.md`.
4. Commit and push. Users update with `npx skills update -g`, re-running the Lodestar installer, or `/plugin` update in Claude Code.

Publishing the prepared npm package (`npm publish` once authenticated) enables `npx lodestar-ui install` without the `github:` prefix or `--allow-git=all` flag.

---

## Sources & freshness

Lodestar UI is a curated synthesis of public design guidelines; every source is linked in `references/sources.md` (checked **December 2026**). It does not reproduce proprietary documentation вЂ” it encodes principles, thresholds, and decision rules in original words, with citations. For release-specific details, the skill instructs agents to verify live sources.

Update cadence: after Apple WWDC, Google I/O, Microsoft Build, and W3C/WAI changes.

## License

[MIT](LICENSE) В© 2026 ItsVilax
