# Changelog

All notable changes to Lodestar UI are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/) and [Semantic Versioning](https://semver.org/).

## [1.3.0] — 2026-12-29

### Added
- 13 new deep-dive references + a second source map (all sources checked December 2026; authored workflow/template assembly labeled *Synthesis*):
  - `marketing-and-public-pages.md` — homepage/landing/pricing/comparison/trust/social proof/FAQ/about/contact, hero/carousel rules, image-over-text contrast, public-page states/QA (NN/g homepage/product/PLP/comparison/social-proof/trust/FAQ/contact/price/carousel/AI-fatigue/Liquid Glass research; Baymard; WCAG).
  - `page-archetypes.md` — page blueprint template + app archetypes (auth, onboarding, settings/account, dashboard, search, list-detail, errors, billing/team), cross-page layouts (M3 canonical layouts, Apple HIG, GOV.UK/USWDS/Carbon/Polaris/Primer/Atlassian patterns, NN/g).
  - `brand-and-art-direction.md` — brand identity system, logo/marks, distinctive assets, art direction, brand-in-product, handmade/human trust signals, AI brand-asset review (Apple HIG Branding, IBM Design Language, Google/Polaris/Atlassian/Linear docs, NN/g 2024–2026).
  - `typography-craft.md` — type roles/tokens, typeface selection/readability, measure/leading/tracking, variable fonts/OpenType, micro-typography, font loading/performance, scripts/accessibility (Google Fonts Knowledge, web.dev, W3C CSS Fonts 4/Text 4, Material/Apple/Fluent/Carbon, NN/g).
  - `color-and-theming.md` — HCT/OKLCH tonal palettes, semantic roles/state layers, light/dark/HC/dynamic themes, rendered-pixel contrast, wide gamut/alpha, data-viz palettes, theme QA (Material color system/Color Utilities, W3C CSS Color 4/5, Chrome, Carbon/Polaris/Atlassian/Apple/Windows, NN/g dark-mode/contrast research).
  - `iconography-and-imagery.md` — icon system/grid/stroke/usability testing, illustration style systems, photography/art direction, image delivery, AI-image review workflow, asset governance (Apple SF Symbols, Material/IBM/Atlassian/Polaris/Carbon icons+illustrations, NN/g icon/photo/AI-image/handmade research).
  - `motion-and-states.md` — motion timing/principles, transition patterns (Material transitions/M3 Expressive, Fluent connected animation, View Transitions), micro-interactions, loading→content/skeletons, button/interaction states, reduced motion (M3, Apple HIG, Carbon, Chrome/MDN, NN/g button-state/skeleton research).
  - `power-user-patterns.md` — keyboard-first model, command palette, shortcuts, menus/context menus, inline editing, multi-select/bulk, drag-drop/reorder, panes/split view/tabs, undo/redo, optimistic UI (Apple HIG, Windows/Fluent, VS Code UX Guidelines, WAI-ARIA APG, NN/g menu/keyboard/tab/scroll research, WCAG 2.5.7).
  - `complex-components.md` — deep specs for combobox/autocomplete, date/time pickers, file upload/dropzone, rich text editor, data grid, tree, sliders/steppers, color picker, calendar, toast/banner, tooltip/popover, coach marks, specialized inputs (APG patterns, Apple/Material/Fluent/Carbon/Polaris/Primer/Atlassian/Spectrum/React Aria docs, NN/g).
  - `design-engineering.md` — CSS layout/container queries/logical props/`@starting-style`/anchor positioning/View Transitions/scroll-driven progressive enhancement, LCP/INP/CLS, fonts/images, SPA focus/scroll/errors, native parity, CI verification (web.dev, MDN, Chrome, W3C CSS specs, platform docs).
  - `ecommerce-product-discovery.md` — Baymard 2026 product-page benchmark + homepage/category/PLP/PDP/search/facets/product media/variants/descriptions/reviews/shipping/returns/cross-sell, mobile/accessibility (Baymard, NN/g, WCAG).
  - `generation-playbook.md` — mandatory AI generation sequence, fill-in templates (UX context pack, mock-data brief, direction brief, page blueprint, state matrix), worked slop→production examples, anchored 0/1/2 rubric, stop/fix gates, reference-image analysis, multi-run evaluation (NN/g 2025–2026 context/prompt/critique/eval/mock-data research; Google Labs DESIGN.md; Berkeley 2026).
  - `documentation-and-devtools-ux.md` — Diátaxis docs IA, task/API/changelog anatomy, code samples/style guides, CLI/error UX, VS Code/IDE extension UX, versioning/maintenance (Diátaxis, Google/Microsoft style guides, VS Code UX Guidelines, Primer, Stripe docs, NN/g).
  - `sources-extensions.md` — source URLs + provenance map for all v1.3.0 additions.
- Extended `data-dense-ui.md`: dashboard archetypes, decision-first metrics, preattentive attributes, chart selection/craft/honesty, dashboard states, accessibility (NN/g dashboard/chart research, FT Visual Vocabulary, Datawrapper, Carbon, Apple HIG Charting Data).
- Extended `notifications-and-messaging.md` §7: email/newsletter structure, content, HTML/render constraints, dark mode/screen-reader testing, unsubscribe/List-Unsubscribe (NN/g email/newsletter research, Mailchimp style guide, WCAG).
- Added 2025–2026 research updates: NN/g handmade designs, Liquid Glass usability critique, dark-mode user expectations, skeleton screens, button states, icon testing, link visualization, carousels, text-over-images, GenUI buttons/checkboxes + GenUI vs vibe coding, PACED AI disclosure, AI chatbot guidelines, single-output vs multi-run evaluation, realistic mock data, design-system enforcer/maturity/lean teams, after-critique follow-through/disposables.
- `checklists.md` §20–§25: marketing/public pages, page archetypes, craft deep dives, power-user/complex components, design engineering, e-commerce/docs/email; §18–§19 updated for multi-run eval, anchored rubric and generation playbook.

### Changed
- `SKILL.md` reference map/playbooks/red flags updated for new references; body stays ≤24,000 bytes.
- `production-craft.md`, `visual-design.md`, `interaction-patterns.md`, `ai-ux.md`, `verification-and-ai-evaluation.md`, `design-systems.md`, `design-critique-and-redesign.md`, `commerce-and-subscriptions.md` cross-linked and updated with 2026 findings.
- `sources.md` now points to `sources-extensions.md` for new links/provenance; README counts/coverage/source notes updated.
- Version bumped to 1.3.0 (package, plugin, marketplace, SKILL metadata).

## [1.2.0] — 2026-12-29

### Added
- `references/production-craft.md` — production craft & anti-slop reference grounded in NN/g 2024–2026 research, Google Labs DESIGN.md, IBM Design Language / Carbon, Apple HIG, Material 3, Fluent 2, Polaris, GOV.UK and WCAG 2.2:
  - evidence on why AI output defaults to generic/“slop” (average-of-training-data, generic sans-serif + bright accents, Shadcn/Tailwind defaults, Frankenstein layouts, wrong patterns, clutter/duplication, single-number cards, verification burden);
  - context-first generation protocol: DESIGN.md-style tokens + rationale, UX context (research synthesis, interaction standards, glossary, user/world models), real content/mock data, token/contrast validation;
  - intentional direction, product design principles, brand expression, precise prompt/reference vocabulary (no “simple/clean/modern”, templates or copied brands);
  - sourced visual craft bar (grid, hierarchy, typography, color/layering, gradients/shadows/glass, motion, imagery + AI-image review, IBM quality ethos);
  - critique → iterate → verify loop with user visual-testing methods (5-second, first-click, preference, desirability, eyetracking/A-B), anti-slop red flags and production release gate.
- `checklists.md` §19 “Production-grade AI design gate (anti-slop)” + §10 self-check additions.
- `visual-design.md`: NN/g/Carbon/Polaris craft specifics (grid, spacing scales, type weight/color, palette/state/layering rules, gradients/shadows/glass, productive vs expressive motion, AI image review, expanded checklist) with sources.
- `design-systems.md` §3/§8/§9: Google Labs DESIGN.md format/linter rules, NN/g UX-context (DESIGN.md/UX.md hypothesis), validation gates.
- `design-critique-and-redesign.md` §3/§6/§7: expanded anti-slop evidence and pointers to `production-craft.md`.
- `verification-and-ai-evaluation.md` §2.4/§3: NN/g 2024–2026 AI prototyping, prompt, UX-context, survey/debt and AI-image findings; expanded evaluation rubric.
- `research-methods.md` §5: visual-design testing methods (5-second, first-click, preference, desirability) with pointer to the full protocol.
- `sources.md`: new NN/g 2020–2026 visual/AI craft sources, Google Labs DESIGN.md, IBM Design Language principles, Carbon foundations, GOV.UK principles, Polaris web components; provenance map/gaps/what-changed/verification note updated.
- `SKILL.md`: anti-slop operating principles (context before pixels, intentional direction, production bar), 1.2.0, reference-map row, playbook/decision-shortcut/red-flag/deliverable updates (body kept under 24,000-byte limit).
- README updated for 26 references, production-craft coverage and lists.

### Changed
- Version bumped to 1.2.0.

## [1.1.0] — 2026-12-29

### Added
- 11 new deep-dive references grounded in primary sources and research checked December 2026 (authored heuristics labeled *Synthesis*):
  - `agentic-and-agent-facing.md` — Microsoft Learn/Design agent guidance, NN/g "AI Agents as Users", Google Cloud responsible-use, EU AI Act Art. 50, MCP/A2A/ACP/AP2/NLWeb protocols, WebArena, agent-ready interface rules.
  - `verification-and-ai-evaluation.md` — evidence standard, test matrix, axe-core/Playwright/Storybook/Apple Accessibility Inspector, screenshot review, Design2Code/DesignBench/UIClip, NN/g AI design studies, judge–evaluate–iterate calibration, Berkeley 2026 clarification timing, LLM calibration research, freshness protocol.
  - `design-critique-and-redesign.md` — NN/g critique facilitation and AI-era critique, anti-slop defaults, change aversion/incremental redesign, HEART, Nathan Curtis spec practice, DTCG 2025.10.
  - `offline-and-resilience.md` — web.dev offline UX guidelines, Android offline-first, Ink & Switch local-first, sync/conflict UX, data cost.
  - `data-dense-ui.md` — tables, filters, bulk actions, pagination/virtualization, states, keyboard/AT, dashboards/charts (Carbon, Material, Apple, FT Visual Vocabulary, Datawrapper).
  - `commerce-and-subscriptions.md` — Baymard checkout research, payments/wallets, subscription lifecycle, FTC/BEUC/OECD dark-pattern baseline, NN/g unsubscribe research.
  - `identity-security-and-trust.md` — NIST SP 800-63B-4, FIDO passkey UX, RFC 9700, consent/privacy, eSafety Safety by Design, ICO Children's Code, Ofcom age assurance, TSPA moderation/appeals.
  - `notifications-and-messaging.md` — NN/g transactional-notification and unsubscribe studies, platform notification guidance, permission priming, CHI 2016 interruptibility.
  - `global-and-input.md` — W3C i18n, Unicode bidi, CLDR/ICU, RTL, text expansion, forms/autofill/IME/validation (GOV.UK, WHATWG, WCAG).
  - `haptics-sound-and-voice.md` — Apple/Android/Microsoft haptics, Windows sound, Google Conversation Design, Alexa VUI guide.
  - `surfaces-xr-auto-foldables.md` — visionOS, Android XR (headsets vs wired glasses), Meta Horizon OS, CarPlay/Android Auto, foldables/dual-screen.
- `checklists.md` §11–§18: agentic/agent-facing, offline, data-dense, commerce/subscriptions/notifications, identity/safety, global/input, haptics/voice/surfaces, verification & AI evaluation.
- `sources.md` §10–§16: testing tools, agentic/AI research, domain references, critique/specs, evidence & provenance map (sourced vs synthesis), updated 2025–2026 changes and update guide.
- `SKILL.md`: new operating principles (ground or label, agents are users, safety by design & evidence), reference-map rows, playbooks G (agent users) and H (verify an implementation), decision shortcuts, red flags, provenance labeling.
- `ai-ux.md` §15 and `design-systems.md`: 2026 agentic UX/evaluation pointers, DTCG Format Module 2025.10, Nathan Curtis spec practice, NN/g context evidence.
- README updated for 25 references and new coverage.

### Changed
- Version bumped to 1.1.0.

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
