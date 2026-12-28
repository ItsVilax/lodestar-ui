# Changelog

All notable changes to Lodestar UI are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/) and [Semantic Versioning](https://semver.org/).

## [1.0.0] — 2026-12-28

### Added
- Initial public release of **Lodestar UI** (formerly built as `ux-ui-design` in a private project).
- Published on npm as [`lodestar-ui`](https://www.npmjs.com/package/lodestar-ui): `npx -y lodestar-ui install`.
- `skills/lodestar-ui/SKILL.md` — core operating model: priority order, universal design laws, cross-platform quick reference, playbooks, decision shortcuts, red flags, deliverable conventions.
- 14 deep-dive references: Apple HIG (Liquid Glass, iPhone Duo, Generative AI), Material 3 / M3 Expressive / Android, Fluent 2 / Windows 11, other platforms, Web, accessibility (WCAG 2.2), visual design, interaction patterns, UX writing, AI UX, research methods, design systems, checklists, and sources (checked December 2026).
- Installers and distribution channels:
  - Open Agent Skills ecosystem via `npx skills add ItsVilax/lodestar-ui` (Claude Code, Codex, OpenCode, Antigravity, Hermes Agent, Cursor, Gemini CLI, Copilot, and 70+ more).
  - Self-contained one-line installers (`install.sh`, `install.ps1`; no Node.js required) covering Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness (DSH), Hermes Agent, universal `.agents/skills`, and custom directories.
  - `lodestar-ui` Node CLI for advanced use (`install`, `status`, `remove`, `harnesses`, `--project`, `--dir`, `--dry-run`).
  - Claude Code plugin marketplace (`.claude-plugin/marketplace.json` + `plugins/lodestar-ui`).
  - OpenCode HTTP catalog (`catalog/index.json` + files, usable as a `skills` entry in `opencode.json`).
- CI workflow validating frontmatter, portability limits, catalog/plugin sync, and CLI dry run.
