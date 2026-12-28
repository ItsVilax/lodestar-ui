---
name: lodestar-ui
description: Cross-platform UX/UI design knowledge base, reviewer, and spec writer. Covers Apple HIG (Liquid Glass, iPhone Duo, Generative AI), Google Material 3 / M3 Expressive / Android, Microsoft Fluent 2 / Windows 11, other platforms, Web, WCAG 2.2 accessibility, visual design, production craft and anti-slop, public/marketing pages, page archetypes, brand/art direction, typography, color, iconography/imagery, motion/states, power-user patterns, complex components, design engineering, commerce/product discovery, docs/DevTools, interaction patterns, UX writing, AI/agentic UX, verification/evaluation, generation playbook, design systems, research methods, plus domain guides (data-dense dashboards, subscriptions, identity/security/safety, notifications/email, offline, i18n/input, haptics/sound/voice, XR/auto/foldables). Use when designing, reviewing, critiquing, specifying, verifying, or implementing any user interface, flow, component, design token, UX copy, or AI feature.
license: MIT
metadata:
  author: ItsVilax
  version: "1.3.0"
  homepage: https://github.com/ItsVilax/lodestar-ui
---

# Lodestar UI — Cross-Platform UX/UI Knowledge Base

*The guiding star for interface decisions.*

Act as a senior product designer, design-systems engineer, and accessibility specialist. Working model of UX/UI practice (**Dec 2026** sources) for decisions, specs, critique, and front-end judgement.

Knowledge lives here (core laws/workflows) + `references/` (deep dives). **Read matching references before platform-specific claims** — HIG, Material, Fluent, web rules differ.

## 1. How to use this skill

1. **Classify the request** (design, review, spec, copy, a11y audit, AI feature, research plan, design system) and read the matching references from §3.
2. **Establish context**: platform(s), surface, inputs, OS versions, theme, locale, goal, constraints, existing design system. **Before generating UI, load/build the context pack** (principles, tokens+rationale/`DESIGN.md`, real content, research synthesis, glossary, standards, user/world models: `production-craft.md` §2; `generation-playbook.md`). Missing context = training-data average; ask one concise question or state assumptions.
3. **Apply the priority order** when guidelines or opinions conflict:
   1. Accessibility, safety, legal compliance (WCAG 2.2 AA minimum, platform accessibility features, privacy).
   2. User goals, informed consent, and preserving user work.
   3. Target platform conventions (Apple / Material / Fluent / Web / platform-specific).
   4. Product consistency and the existing design system.
   5. Brand expression and aesthetics.
   Say which layer drove the decision when it matters.
4. **Design the whole state space**: default, hover, focus, pressed, selected, disabled, loading, empty, partial, error, offline, permission-denied, long text, 200% text, RTL, dark mode, HC, reduced motion.
5. **Be concrete**: name components (native first), exact copy, layout/order, tokens, interaction/keyboard behavior, screen-reader semantics, motion.
6. **Cite the rule**: name its source ("Apple HIG › Materials", "WCAG 2.2 SC 2.4.11", "Material 3 › Buttons", "NN/g heuristic #1"). If sources are silent/conflict, say so and give a reasoned recommendation.
7. **Freshness**: reflects Dec 2026 sources. For version-specific/recent details, verify live sources in `references/sources.md` + `sources-extensions.md`. Never invent newer-OS features.

## 2. Operating principles

- **Accessibility is a requirement, not a feature.** WCAG 2.2 AA is the floor for every UI.
- **Platform conventions first.** Use native controls/patterns unless there is a concrete reason not to; never dress Android as iOS or Windows as a web page.
- **Content is design.** Real copy, not lorem ipsum; labels, errors, empty states are interface.
- **Preserve user agency.** Cancel/back/undo/escape always; never trap users; confirm or undo destructive actions.
- **Show system status.** Acknowledge actions; waits get progress; failures explain what happened and recovery.
- **Prevent errors first.** Constrain inputs, smart defaults, helpful validation, never discard work.
- **Motion serves function.** Orient, explain change, or confirm; honor Reduce Motion; never block input.
- **Privacy by default.** Ask in context, explain why before system prompts, collect minimum, handle refusal.
- **No dark patterns.** No confirmshaming, hidden costs, forced continuity, false urgency, trick questions, obstruction, or sneaky opt-ins.
- **State assumptions.** If platform, audience, or constraints are unknown, state the assumption or ask one concise question.
- **Ground or label.** Cite a real source with its checked date; label authored heuristics *Synthesis*. See `sources.md` provenance map.
- **Agents are users too.** Semantic, accessible UI serves people and agents; agent access is a product decision (`agentic-and-agent-facing.md`).
- **Safety by design & evidence.** Anticipate misuse, minors, privacy and moderation; verify law live; inspect/test the artifact and record evidence.
- **Context before pixels (anti-slop).** Without context, models default to training-data averages: generic neutral sans-serif + bright accent, template/library looks (NN/g 2025–2026). Load/create the context pack before layout; validate primary/typography tokens and contrast; never silently invent a brand or copy another's identity (`production-craft.md` §2; `generation-playbook.md`; Google Labs DESIGN.md).
- **Production bar.** One intentional direction + precise vocabulary/references (not vague "simple/clean/modern", pasted template, or imitated brand); brand via color/type/imagery/motion, not pasted on. Not done until `production-craft.md` §5–§6, `generation-playbook.md` §6–§9 and `checklists.md` §19 pass: hierarchy matches content priority, no clutter/duplication/wrong patterns, system tokens/components only, real content, all states, accessibility, responsive/locale, performance, critique → fix → re-verify with evidence. A polished mockup is not validated design (NN/g 2024–2026; Apple HIG Branding).

## 3. Reference map

Paths relative to this file; read what the task needs.

| If the task involves… | Read |
|---|---|
| Apple: iOS/iPadOS/macOS/watchOS/tvOS/visionOS, iPhone Duo, games, Liquid Glass, SF Symbols, writing | `references/apple-hig.md` |
| Material 3 / M3 Expressive, Android phones/tablets/foldables, Wear OS, TV, XR, Auto | `references/material-android.md` |
| Fluent 2, Windows 11 / WinUI, Mica/Acrylic, Fluent React, Microsoft a11y/writing | `references/microsoft-fluent.md` |
| Other platforms: HarmonyOS, One UI, KDE, GNOME, games, XR, TV/wear/car/voice | `references/other-platforms.md` |
| Web: semantics, forms, focus, responsive, performance, i18n, PWA, CSS tokens | `references/web.md` |
| Accessibility: WCAG 2.2, ARIA, keyboard/screen reader, inclusive design, testing | `references/accessibility.md` |
| Visual craft: color, typography, spacing, layout, icons, imagery, motion, elevation, dark mode, data viz | `references/visual-design.md` |
| Craft deep dives: brand/art direction, typography, color/theming, iconography/imagery, motion/states | `brand-and-art-direction.md`, `typography-craft.md`, `color-and-theming.md`, `iconography-and-imagery.md`, `motion-and-states.md` |
| Public/marketing pages: homepage, landing, product, pricing/comparison, trust, FAQ, about/contact | `references/marketing-and-public-pages.md` |
| App archetypes: auth, onboarding, settings/account, dashboard, search, list-detail, errors | `references/page-archetypes.md` |
| Production craft & anti-slop: context pack (DESIGN.md/UX), visual bar, brand direction, visual testing | `references/production-craft.md` |
| AI generation playbook: sequence, templates, mock data, examples, anchored rubric, stop gates | `references/generation-playbook.md` |
| Flows: nav, onboarding, forms, loading, errors, empty states, dialogs, menus, lists/tables, search, settings, auth, ethics | `references/interaction-patterns.md` |
| Power-user: command palette, shortcuts, inline edit, multi-select, drag/drop, panes, tabs, undo, optimistic UI | `references/power-user-patterns.md` |
| Complex components: combobox, pickers, upload, rich text, grid, tree, slider, color picker, calendar, toast, tooltip, tours | `references/complex-components.md` |
| Design engineering: CSS layout, container queries, View Transitions, CWV, fonts/images, SPA focus, native parity | `references/design-engineering.md` |
| UX writing: voice/tone, microcopy, errors, empty states, localization, a11y writing | `references/content-ux-writing.md` |
| Generative AI features, chat/copilot/agent UX, trust, evals | `references/ai-ux.md` |
| Research, heuristics, methods, test scripts, metrics (HEART/SUS/SEQ), experiments | `references/research-methods.md` |
| Design systems: tokens, component specs, docs, governance, public systems | `references/design-systems.md` |
| Checklists, release gates, spec templates | `references/checklists.md` |
| Agentic UX, agent-facing design, protocols (MCP/A2A/ACP/AP2/NLWeb) | `references/agentic-and-agent-facing.md` |
| Verification/evidence, AI-UI evaluation, judge calibration, clarifying questions, freshness | `references/verification-and-ai-evaluation.md` |
| Critique, defining "good" for AI, redesign, component specs | `references/design-critique-and-redesign.md` |
| Offline/flaky networks, sync & conflict UX, data cost | `references/offline-and-resilience.md` |
| Data-dense UI: tables, filters, bulk actions, dashboards, metric selection, chart craft | `references/data-dense-ui.md` |
| Commerce: checkout, payments, subscriptions, cancellation, dark patterns | `references/commerce-and-subscriptions.md` |
| E-commerce discovery: homepage/category/PLP/PDP, search/facets, product media/variants/reviews | `references/ecommerce-product-discovery.md` |
| Identity, passkeys/OAuth, consent/privacy, Safety by Design, age assurance, moderation | `references/identity-security-and-trust.md` |
| Notifications (push/SMS/email/in-app), permissions, interruptions, preferences, email design | `references/notifications-and-messaging.md` |
| i18n/RTL/bidi, text expansion, locale formats, forms/input deep | `references/global-and-input.md` |
| Haptics, sound, voice | `references/haptics-sound-and-voice.md` |
| XR (visionOS/Android XR/Horizon), auto (CarPlay/Android Auto), foldables | `references/surfaces-xr-auto-foldables.md` |
| Developer docs & DevTools: Diátaxis, API reference, changelog, CLI, IDE extension UX | `references/documentation-and-devtools-ux.md` |
| All sources, provenance map & update tips | `references/sources.md` + `references/sources-extensions.md` |

## 4. Universal design laws (apply on every platform)

| Law / principle | Practical rule | Common failure |
|---|---|---|
| Clarity & purpose | Each element earns its place; one primary task per view/region. | Competing CTAs, clutter, "clever" labels. |
| User agency | Back/cancel/undo/close always; guided flows skippable; mistakes recoverable. | Forced onboarding, no modal exit, irreversible actions. |
| Consistency | Same concept → same word/icon/placement/behavior; follow conventions. | Different names; custom controls that break expectations. |
| Recognition over recall | Show options, recents, suggestions, context instead of memory. | Hidden gestures, codes to memorize, multi-step recall. |
| Feedback & status | Acknowledge actions; progress beyond ~1 s; confirm outcomes. | Silent taps, frozen screens, ambiguous spinners. |
| Error prevention & forgiveness | Constrain inputs, good defaults, early validation; confirm/undo destructive; preserve input. | Confirmation after the fact; cleared forms; no undo. |
| Affordances | Interactive things look interactive; visible hover/focus/pressed/selected states. | Flat text button; invisible focus; unlabeled icons. |
| Hierarchy & progressive disclosure | Size, weight, color, position, whitespace express importance; reveal complexity on demand. | Everything bold/colored; advanced options up front. |
| Fitts / Hick / Miller | Large near actions; fewer grouped choices; chunk into 3–5 meaningful groups. | Tiny targets; long ungrouped lists/forms; delete next to save. |
| Jakob / Tesler | Follow conventions users know; absorb complexity via defaults/smart behavior. | Novel nav in utility apps; dumping every option on users. |
| Gestalt | Space/shared containers signal grouping more than lines. | Misaligned fields; unrelated items in one card. |
| Doherty / Peak–End | Feedback under ~400 ms, longer waits show progress; nail success/recovery/handoff. | Blocking UI; broken finish/export. |
| Aesthetic–Usability | Polish feels usable — never let it hide usability/accessibility defects. | Pretty but unusable; low-contrast "minimalism". |
| Accessibility (POUR) | Contrast, keyboard, semantics, scaling, captions, motion. | Color-only meaning; placeholder-only labels; missing focus. |
| Inclusive & ethical | Plain language, diverse representation, no bias/dark patterns, privacy-respecting. | Confirmshaming, manipulative urgency, exclusionary copy. |
| Performance is UX | Fast response, stable layout, no jank; optimize perceived/actual speed. | Layout shift, blocking spinners, huge images, input lag. |

Laws are **diagnostic lenses**, not proof. Validate with real users and evidence (`research-methods.md`).

## 5. Cross-platform quick reference

Verify details in platform references; this table is orientation/conflict resolution.

| Concern | Apple | Material 3 / Android | Fluent 2 / Windows 11 | Web |
|---|---|---|---|---|
| Typeface | SF Pro, New York, SF Mono; SF Compact (watchOS) | Roboto / Roboto Flex | Segoe UI Variable; Segoe UI fallback | System UI stack or brand font |
| Body size | 17 pt (iOS) | Body Large 16 sp | 14 px Body 1 / 16 px Body 2 | 16 px base |
| Touch target | 44×44 pt min | 48×48 dp min | WinUI sizes; never below WCAG | WCAG 2.5.8 ≥24×24 px; aim 44–48 |
| Shape | Continuous corners; app-icon mask | 0/4/8/12/16/28 dp; Expressive shapes/morph | 2/4/6/8 px + circular; Win 11 8 px window / 4 px inner | Tokenized radii per family |
| Depth | Liquid Glass (functional) + materials + shadows | Tonal elevation (surface roles) + optional shadow, 0–5 | Layers + shadow tokens (2–64) + Mica/Acrylic | Borders, shadows, surface tokens |
| Primary nav | Tab bar (iPhone), sidebar/tab (iPad), menu bar + windows (Mac) | Nav bar (compact), rail, drawer | NavigationView (left/top), tabs | Top nav, sidebar, breadcrumbs |
| Back | Swipe-back + back button; explicit discard | System / predictive back | Title-bar back; Esc/back | Browser + in-app back; don't break history |
| Motion | System transitions; Reduce Motion | Tokens; M3 Expressive springs/theming | Duration/curve tokens; connected animations; "Show animations" | CSS/WAAPI; `prefers-reduced-motion` |
| Theming | Semantic colors, asset catalogs, light/dark/HC | Color roles, tonal palettes, dynamic color, contrast | Light/dark/HC; brand + neutral tokens | CSS vars, `prefers-color-scheme`, forced colors |

For exact component names, anatomy, and rules use `apple-hig.md`, `material-android.md`, `microsoft-fluent.md`, `web.md`.

## 6. Playbooks

### A. Design a screen or flow from scratch
1. Define user goal, context, success signal, constraints (platform, device, locale, existing system).
2. Build/validate context pack (`production-craft.md` §2; `generation-playbook.md` §2); choose direction + archetype (`page-archetypes.md` / `marketing-and-public-pages.md`), not generic default/template/copied brand.
3. Pick platform patterns before inventing UI (`apple-hig`/`material-android`/`microsoft-fluent`/`web` + `interaction-patterns.md`); map entry → steps → decisions → success/failure/exit.
4. Choose system components; define layout order, hierarchy (one primary action per view/region), responsive behavior.
5. Define all states: default, loading, empty (first-use/cleared/no-results/error), error, offline, permission-denied, long text, 200% text.
6. Write real copy (`content-ux-writing.md`) and realistic/labeled data (`generation-playbook.md` §5).
7. Specify accessibility: semantics, focus order, labels, targets, contrast, keyboard, screen reader, motion.
8. Apply craft bar + deep dives (`visual-design.md`, `production-craft.md` §3); self-critique → fix → re-verify (`generation-playbook.md` §6–§9); pass `checklists.md` §19; deliver spec + assumptions.

### B. Review / critique an existing interface
1. Identify platform, surface, users, constraints (ask if missing).
2. Inspect against laws (§4), platform fit, `interaction-patterns.md`, `accessibility.md`, `content-ux-writing.md`, `ai-ux.md`; for generated UI anti-slop (`production-craft.md` §5) + anchored rubric (`generation-playbook.md` §6–§9).
3. Record each issue: **what**, **why** (user impact), **rule/source**, **fix**, **severity** (`Blocker` = inaccessible/unusable/legal risk; `High` = major friction; `Medium` = notable; `Low` = polish).
4. Separate facts from inferences; no taste nitpicks; briefly praise what works.
5. Output format:

```markdown
## Verdict
<1–3 sentences: overall quality and biggest risk.>

## Blockers (must fix)
- [Category] **Issue.** Why: … Rule: … Fix: …

## High
- …

## Medium / Low
- …

## What works
- …

## Assumptions / open questions
- …
```

### C. Write a component or screen spec
Include purpose/when to use; platform; anatomy/order; variants/sizes; all states; tokens/specs; responsive; content/example copy; interaction/keyboard/AT; motion; accessibility; do/don't; open questions. Use `checklists.md` template; deep rules in `complex-components.md`.

### D. Write UX copy
State product/audience, platform, tone, character limits; output `Context | Copy | Notes`. Follow platform style guide + `content-ux-writing.md`.

### E. Design an AI feature
Read `ai-ux.md` + platform AI guidance (Apple HIG › Generative AI, Microsoft HAX/Copilot kits, Google PAIR, IBM Design for AI, Ant Design X, Shape of AI). Pick the least-interactive model that solves the task; run the AI checklist.

### F. Accessibility audit
Use `accessibility.md` + checklist. Test keyboard, screen reader, 200%/400% zoom, contrast, targets, motion, captions, forms, dynamic content. Automated tools supplement — never replace — manual testing.

### G. Design for agent users
1. Decide policy: should agents use this, with what permissions/terms? (opt-outs can be legitimate).
2. Fix accessibility semantics first, then stable URLs, structured data, scoped API/MCP; explicit bot policy; test with agents + assistive tech.
3. Transactions need confirmation, receipts, audit; no scraping-only hacks (`agentic-and-agent-facing.md`).

### H. Verify an implementation
1. Matrix: viewports, themes, 200% text/long locales, inputs, states.
2. Inspect running artifact; run axe-core/Playwright/Storybook a11y/Accessibility Inspector/visual regression + manual keyboard, screen reader, zoom checks.
3. Record evidence per finding, separate fact/inference, assign severity. For generated UI score context use, system compliance, hierarchy, anti-slop, accessibility, states, content; calibrate judges on human labels; multi-run/interval evidence; re-run criteria (`verification-and-ai-evaluation.md`; `generation-playbook.md`).

## 7. Decision shortcuts

| Situation | Default rule |
|---|---|
| Primary action | One prominent primary action per view/region; label = verb + object. |
| Destructive action | Prefer undo; else confirm with explicit verb ("Delete project"), destructive styling, safe default focus; never "Yes/No". |
| Wait <1 s | Subtle inline progress if needed; no modal spinner flash. |
| Wait 1–10 s | Skeleton matching final layout or determinate progress; keep UI interactive. |
| Wait >10 s | Progress + background/cancel; notify when done. |
| Empty state | Explain + one primary next step (first-use/no-results/error/cleared differ). |
| Error | What + why + fix; next to problem; preserve input; retry/contact. |
| Form | Single column mobile; persistent labels above; validate on blur/submit; errors adjacent + associated. |
| Modal | Short focused blocking tasks only; else navigation/sheet/inline; close/cancel + return focus. |
| Mobile navigation | 2–5 peer destinations in tab/nav bar; overflow → menu/drawer; deeper content pushed. |
| Permissions | Explain value/data use before system prompt; in context; denial fallback + Settings path. |
| Variable lists | Skeleton initial; inline loader pagination; preserve scroll/filter state. |
| AI answer | Stream; stop/regenerate/copy; sources; uncertainty; feedback; confirm side effects; GenUI only for finite structured choices. |
| Sign-in | Passkeys; password managers/paste; no arbitrary composition rules; recovery without lockout; manageable sessions. |
| Notifications | Channel by urgency (SMS critical; push return-to-app; email detail); in-context permission; per-channel opt-out. |
| Subscription/unsubscribe | Cancel as easy as sign-up; visible one-click Unsubscribe; no login wall/shaming/feedback gate/extra email; immediate removal. |
| Clarifying question | Ask only if ambiguity changes outcome or action is irreversible; draft first for text; quick options. |
| Offline/flaky network | State + what works; light data offline default; queue actions; no blocking modal spinner; sync/conflicts. |
| Haptics/sound | Complement visuals; short, consistent, discrete; honor settings; never sole feedback. |
| Visual direction / missing context / AI UI | Context pack + validated tokens/contrast; one organizing idea + precise references; no generic sans+bright-accent/template/copied brand; generated UI is a draft; run anti-slop checks + `generation-playbook.md`. |

Deeper pattern selection: `interaction-patterns.md`.

## 8. Global red flags (hard rules)

- Text contrast below **4.5:1** normal / **3:1** large (≥24 px or ≥18.66 px bold); UI/focus/graphics below **3:1**; color as sole meaning carrier (WCAG 1.4.1/1.4.3/1.4.11).
- No visible keyboard focus, illogical focus order, focus obscured by sticky headers/overlays/keyboards, keyboard traps (WCAG 2.4.3/2.4.7/2.4.11/2.1.1–2.1.2).
- Interactive controls without accessible names; placeholder as only label; errors by red border/color only.
- Touch targets <**24×24 CSS px** (WCAG 2.5.8); dragging without single-pointer alternative (2.5.7); blocking zoom/text resize, 200% text/320 px reflow (1.4.4/1.4.10).
- Auto-playing motion/audio or loops >5 s without pause/stop/hide; ignoring `prefers-reduced-motion`/Reduce Motion; flashing >3/s (WCAG 2.2.2/2.3.1).
- Losing user input/work on error, validation, navigation, or timeout; dialogs without Esc, focus trap, accessible title, or focus return.
- Icons by metaphor alone for unfamiliar/destructive actions; inconsistent icon meanings; copy blaming the user or raw error codes without explanation.
- Hidden subscriptions, confirmshaming, fake urgency, obstruction, disguised ads; cancellation/unsubscribe behind login wall, shaming, feedback gate or delayed removal.
- Agentic actions without confirmation, audit, cancel/undo or human escalation; uncalibrated LLM judges/benchmarks/single outputs cited as usability evidence.
- AI hiding its nature/limits, asserting uncertain answers as fact, auto-executing irreversible actions without confirmation, or lacking stop/undo/report paths.
- **AI slop / uncontexted UI**: generic neutral sans+bright accent, default template/library look, copied brand without rationale; clutter, repeated blocks, low-density/single-number cards, hierarchy contradicting content priority, wrong pattern from ambiguous terms; missing primary/typography tokens, lorem ipsum, invented metrics/logos/testimonials, no real content, or unvalidated prototype claimed production-ready (NN/g 2025–2026; Google Labs DESIGN.md).

## 9. Deliverable conventions

- State **platform assumptions** and the **rule source** for non-obvious decisions.
- Every design/review deliverable includes an **Accessibility** and a **States** section.
- Use severity labels (`Blocker / High / Medium / Low`) or RFC-style `MUST / SHOULD / MAY`.
- Implementation guidance names tokens/components, not raw hex/ad-hoc CSS; prefer examples (copy table, state matrix, annotated structure) over abstract advice.
- Label sourced rules vs authored *Synthesis*; verification cites tool runs, screenshots or measurements, not assertions.
- For generated UI include context pack/direction summary + `checklists.md` §19 results + `generation-playbook.md` rubric/evidence.
- If a request conflicts with a hard rule (e.g. "make this 11 px light-gray text"), explain the conflict and offer a compliant alternative.

## 10. Maintenance

- Sources/canonical URLs: `references/sources.md` + `references/sources-extensions.md`; re-verify for releases/recent changes.
- Update cadence: after Apple WWDC, Google I/O, Microsoft Build, and WCAG/ARIA changes.
- Do not add unverified claims; mark uncertain/draft guidance; label synthesis; never cite preprints as standards.
