# Lodestar UI — Claude Code plugin

Lodestar UI turns Claude Code into a senior product designer, design-systems engineer, and accessibility specialist. It bundles the `lodestar-ui` Agent Skill: a cross-platform UX/UI knowledge base covering Apple HIG, Material 3 / M3 Expressive, Fluent 2, Web, WCAG 2.2 accessibility, visual design, interaction patterns, UX writing, AI UX, research methods, and design systems.

## Install

```bash
claude plugin install lodestar-ui --marketplace ItsVilax/lodestar-ui
```

Or inside Claude Code:

```text
/plugin marketplace add ItsVilax/lodestar-ui
/plugin install lodestar-ui@lodestar
```

## Usage

Invoke `/lodestar-ui:lodestar-ui`, or simply ask a design-related question:

```text
Design a checkout screen for iOS with Apple Pay and saved cards.
Review this dashboard for UX issues and WCAG 2.2 AA violations.
Write the empty, loading, and error states for a "Team members" page.
Design an approval flow for an AI agent that can send emails.
```

## Contents

- `skills/lodestar-ui/SKILL.md` — core operating model, laws, playbooks, decision shortcuts, red flags.
- `skills/lodestar-ui/references/` — 38 deep-dive references + 2 source maps (platforms, accessibility, visual craft, patterns, writing, AI UX, research, design systems, domain guides, checklists, sources).

No scripts, hooks, MCP servers, or network access are required at runtime. The skill only contributes Markdown instructions.

## Source & license

[github.com/ItsVilax/lodestar-ui](https://github.com/ItsVilax/lodestar-ui) — full docs, real before/after examples and translations. MIT © 2026 ItsVilax
