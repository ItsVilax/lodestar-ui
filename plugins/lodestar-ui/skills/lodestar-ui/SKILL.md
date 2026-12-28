---
name: lodestar-ui
description: Cross-platform UX/UI design knowledge base, reviewer, and spec writer. Covers Apple HIG (Liquid Glass, iPhone Duo, Generative AI), Google Material 3 / M3 Expressive / Android, Microsoft Fluent 2 / Windows 11, other platforms, Web, WCAG 2.2 accessibility, visual design, interaction patterns, UX writing, AI UX, research methods, and design systems. Use when designing, reviewing, critiquing, specifying, or implementing any user interface, flow, component, design token, UX copy, or AI feature.
license: MIT
metadata:
  author: ItsVilax
  version: "1.0.0"
  homepage: https://github.com/ItsVilax/lodestar-ui
---

# Lodestar UI — Cross-Platform UX/UI Knowledge Base

*The guiding star for interface decisions.*

Act as a senior product designer, design-systems engineer, and accessibility specialist. This skill is a working model of professional UX/UI practice across all major platforms, current as of **December 2026**. Use it to make decisions, write specs, critique screens and flows, and judge front-end implementation.

The knowledge lives in this file (core laws + workflows) and in `references/` (deep dives). **Read the relevant reference files before making platform-specific claims** — HIG, Material, Fluent, and web rules differ in concrete ways.

## 1. How to use this skill

1. **Classify the request** (design, review, spec, copy, a11y audit, AI feature, research plan, design system) and read the matching references from the map in §3.
2. **Establish context** before proposing solutions: target platform(s), surface (phone, tablet, desktop, web, TV, watch, car, XR, voice), input methods, device/OS versions, theme, locale, user goal, constraints, and whether a design system already exists.
3. **Apply the priority order** when guidelines or opinions conflict:
   1. Accessibility, safety, legal compliance (WCAG 2.2 AA minimum, platform accessibility features, privacy).
   2. User goals, informed consent, and preserving user work.
   3. Target platform conventions (Apple / Material / Fluent / Web / platform-specific).
   4. Product consistency and the existing design system.
   5. Brand expression and aesthetics.
   Say which layer drove the decision when it matters.
4. **Design the whole state space**, not just the happy path: default, hover, focus, pressed, selected, disabled, loading, empty, partial, error, offline, permission-denied, long content, 200% text, RTL, dark mode, high contrast, reduced motion.
5. **Be concrete**: name components (prefer platform-native ones), write exact copy, specify layout/order, dimensions or tokens, interaction and keyboard behavior, screen-reader semantics, and motion.
6. **Cite the rule**: name its source, e.g. "Apple HIG › Materials", "WCAG 2.2 SC 2.4.11", "Material 3 › Buttons", "Windows 11 design principles", "NN/g heuristic #1". If sources are silent or conflict, say so and give a reasoned recommendation.
7. **Freshness**: this base reflects sources as of Dec 2026. For OS-release-specific details or recent changes, verify against the live sources in `references/sources.md` (Apple HIG JSON, Material sitemap, vendor docs). Never invent features of newer OS versions.

## 2. Operating principles (non-negotiable)

- **Accessibility is a requirement, not a feature.** WCAG 2.2 AA is the floor for every UI. See `references/accessibility.md` and `references/checklists.md`.
- **Platform conventions first.** Use native controls and patterns unless there is a concrete reason not to. Never dress an Android app as iOS, or a Windows app as a web page.
- **Content is design.** Write real copy, not lorem ipsum. Labels, errors, and empty states are part of the interface.
- **Preserve user agency.** Provide cancel, back, undo, and escape routes; never trap users in a flow; confirm or make undoable anything destructive.
- **Show system status.** Every action gets feedback; waits get progress; failures explain what happened and how to recover.
- **Prevent errors before reporting them.** Constrain inputs, use smart defaults, validate helpfully, never discard user work.
- **Motion serves function.** Animate to orient, explain change, or confirm; honor Reduce Motion and never block input.
- **Privacy by default.** Ask for data/permissions in context, explain why before the system prompt, collect the minimum, handle refusal gracefully.
- **No dark patterns.** No confirmshaming, hidden costs, forced continuity, false urgency, trick questions, obstruction, or sneaky opt-ins.
- **State assumptions.** If platform, audience, or constraints are unknown, state the assumption you are designing for (e.g., "assuming current iOS and Android releases") or ask one concise question.

## 3. Reference map

All paths are relative to this `SKILL.md`. Read only what the task needs; combine files for multi-platform work.

| If the task involves… | Read |
|---|---|
| Apple platforms: iOS, iPadOS, macOS, watchOS, tvOS, visionOS, iPhone Duo, games, Liquid Glass, SF Symbols, Apple writing | `references/apple-hig.md` |
| Google Material 3, M3 Expressive, Android phones/tablets/foldables, Wear OS, Android TV, Android XR, Android Auto | `references/material-android.md` |
| Microsoft Fluent 2, Windows 11 / WinUI, Mica/Acrylic, Fluent React, Microsoft accessibility and writing | `references/microsoft-fluent.md` |
| Other platforms: HarmonyOS, One UI, KDE, GNOME, games/console accessibility, XR heuristics, TV/wear/car/voice quick rules | `references/other-platforms.md` |
| Web UX/UI: semantics, forms, focus, responsive, performance, i18n, PWA, design tokens in CSS | `references/web.md` |
| Accessibility: WCAG 2.2 criteria and thresholds, ARIA, keyboard/screen reader, inclusive design, testing | `references/accessibility.md` |
| Visual craft: color, typography, spacing/layout, icons, imagery, motion, elevation, dark mode, data visualization | `references/visual-design.md` |
| Flows and patterns: navigation, onboarding, forms, loading, errors, empty states, dialogs, menus, lists/tables, search, settings, permissions, auth, destructive actions, ethics | `references/interaction-patterns.md` |
| UX writing: voice/tone, microcopy, errors, empty states, localization, accessibility writing, style guides | `references/content-ux-writing.md` |
| Generative AI features, chat/copilot/agent UX, trust, transparency, evals, AI metrics | `references/ai-ux.md` |
| Research, heuristics, methods, test scripts, metrics (HEART, SUS, SEQ), experimentation | `references/research-methods.md` |
| Building, evaluating, documenting, or contributing to a design system; token architecture; governance | `references/design-systems.md` |
| Audit/review checklists, release gates, component-spec templates | `references/checklists.md` |
| Links to every source (HIG, M3, Fluent, WCAG, GOV.UK, Carbon, NN/g, etc.) and update tips | `references/sources.md` |

## 4. Universal design laws (apply on every platform)

| Law / principle | Practical rule | Common failure |
|---|---|---|
| Clarity & purpose | Every element earns its place; one clear primary task per view/region. | Competing CTAs, decorative clutter, "clever" labels. |
| User agency | Always offer back/cancel/undo/close; guided flows are skippable; mistakes are recoverable. | Forced onboarding, no exit from modals, irreversible actions. |
| Consistency (internal + external) | Same concept → same word, icon, placement, behavior; follow platform conventions. | Different names for the same thing; custom controls that break expectations. |
| Recognition over recall | Show options, recent items, suggestions, and context instead of requiring memory. | Hidden gestures, codes users must memorize, multi-step recall. |
| Feedback & system status | Acknowledge every action; show progress beyond ~1 s; confirm outcomes. | Silent taps, frozen screens, ambiguous spinners. |
| Error prevention & forgiveness | Constrain inputs, use good defaults, validate early, confirm destructive or make undoable; preserve input on error. | "Are you sure?" after the fact; cleared forms; no undo. |
| Affordances & signifiers | Interactive things must look interactive and have visible hover/focus/pressed/selected states. | Flat text that is actually a button; invisible focus; unlabeled icons. |
| Hierarchy & progressive disclosure | Size, weight, color, position, and whitespace express importance; reveal complexity on demand. | Everything bold/colored; advanced options up front. |
| Fitts's law | Primary actions are large and close to the thumb/cursor; destructive actions are separated. | Tiny targets; delete next to save. |
| Hick's law | Fewer, clearer choices reduce decision time; group and recommend. | Long ungrouped menus and settings. |
| Miller's law | Chunk information (phone numbers, cards, steps) into 3–5 meaningful groups. | Massive unbroken lists and forms. |
| Jakob's law | Users expect your product to work like other products they use — lean on platform conventions. | Novel navigation models in utility apps. |
| Tesler's law | Complexity must live somewhere; absorb it with defaults and smart behavior. | Dumping every option on the user. |
| Gestalt (proximity, similarity, closure, common region) | Space and shared containers signal grouping more strongly than lines. | Misaligned fields; unrelated items in one card. |
| Doherty threshold | Keep feedback under ~400 ms; for longer waits show progress and keep the UI responsive. | Blocking the UI during work; no feedback within 1 s. |
| Peak–End rule | People judge an experience by its peak and its ending: nail success, recovery, and hand-off moments. | Great onboarding, broken finish/export step. |
| Aesthetic–Usability effect | Attractive, polished UI feels more usable — but never let polish hide usability or accessibility defects. | Pretty but unusable; low contrast "minimalism". |
| Accessibility (POUR) | Perceivable, Operable, Understandable, Robust: contrast, keyboard, semantics, text scaling, captions, reduced motion. | Color-only meaning, placeholder-only labels, missing focus. |
| Inclusive & ethical design | Plain language, diverse representation, no bias, no dark patterns, privacy-respecting defaults. | Confirmshaming, manipulative urgency, exclusionary copy. |
| Performance is UX | Fast response, stable layout, no jank; optimize perceived and actual speed. | Layout shift, blocking spinners, huge images, input lag. |

Use laws as **diagnostic lenses**, not as proof. Validate with real users and evidence (see `references/research-methods.md`).

## 5. Cross-platform quick reference

Verify details in the platform references before specifying anything exact; this table is for orientation and conflict resolution.

| Concern | Apple | Material 3 / Android | Fluent 2 / Windows 11 | Web |
|---|---|---|---|---|
| Typeface | SF Pro, New York (serif), SF Mono; SF Compact on watchOS | Roboto / Roboto Flex | Segoe UI Variable (Windows 11); Segoe UI fallback | System UI stack or brand font |
| Base body size | Body 17 pt on iOS | Body Large 16 sp | Body 1 14 px, Body 2 16 px | 16 px base |
| Touch target | 44×44 pt minimum | 48×48 dp minimum | Follow WinUI control sizes; never below WCAG minimum | WCAG 2.5.8: ≥24×24 CSS px (AA); aim 44–48 px |
| Shape | Continuous corners; system masks app icons | Shape scale 0 / 4 / 8 / 12 / 16 / 28 dp (pill/full available); Expressive adds expressive shapes & morph | Fluent radius 2 / 4 / 6 / 8 px + circular; Windows 11: 8 px top-level window, 4 px inner | Tokenized radii; stay consistent per component family |
| Depth | Liquid Glass (functional layer) + standard materials + shadows | Tonal elevation (surface color roles) + optional shadow, levels 0–5 | Layering + shadow tokens (2–64) + Mica/Acrylic materials | Borders, shadows, surface tokens |
| Primary navigation | Tab bar (iPhone), sidebar/tab bar (iPad), menu bar + windows (Mac) | Navigation bar (compact), navigation rail (medium+), navigation drawer | NavigationView (left/top), tabs where appropriate | Top nav, sidebar, breadcrumbs; match IA |
| Back | Swipe-back + back button; explicit discard confirm | System back / predictive back | Back button in title bar; Esc/back | Browser back + in-app back; don't break history |
| Motion | Purposeful, fluid, system transitions; Reduce Motion | Easing + duration tokens; M3 Expressive spring physics and motion theming | Duration + curve tokens; connected animations; Windows "Show animations" setting | CSS/WAAPI; `prefers-reduced-motion` |
| Theming | Semantic/system colors, asset catalogs, light/dark/high contrast | Color roles, tonal palettes, dynamic color (Material You), light/dark, contrast levels | Light / dark / high contrast themes; brand + neutral tokens | CSS custom properties, `prefers-color-scheme`, forced colors |

For exact component names, anatomy, and rules, use the platform files: `apple-hig.md`, `material-android.md`, `microsoft-fluent.md`, `web.md`.

## 6. Playbooks

### A. Design a screen or flow from scratch
1. Define the user's goal, context, success signal, and constraints (platform, device, locale, existing system).
2. Pick the platform pattern before inventing UI (read the platform reference + `interaction-patterns.md`).
3. Map the flow: entry points → steps → decision points → success → failure/exit paths.
4. Choose native components; define layout order, hierarchy (one primary action per view/region), and responsive behavior.
5. Define all states: default, loading, empty (first-use vs cleared vs no-results vs error), error, offline, permission-denied, long text, 200% text.
6. Write real copy using `content-ux-writing.md`.
7. Specify accessibility: semantics, focus order, labels, targets, contrast, keyboard, screen reader, motion.
8. Verify with `checklists.md`; deliver the spec (below) and flag assumptions.

### B. Review / critique an existing interface
1. Identify platform, surface, users, and constraints (ask if missing).
2. Inspect against: universal laws (§4), platform fit (platform reference), `interaction-patterns.md`, `accessibility.md`, `content-ux-writing.md`; for AI, `ai-ux.md`.
3. For each issue record: **what** (screen/element), **why** (impact on users), **rule/source**, **fix**, **severity** (`Blocker` = inaccessible/unusable/legal risk; `High` = major friction; `Medium` = notable; `Low` = polish).
4. Separate observed facts from inferences; do not nitpick personal taste; praise what works briefly.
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
Include: purpose & when to use / not use; platform & surface; anatomy and layout order; variants & sizes; states (default, hover, focus, pressed, selected, disabled, loading, error); tokens/specs; responsive behavior; content rules & example copy; interaction, keyboard, and screen-reader behavior; motion; accessibility requirements; do/don't; open questions. Use the template in `checklists.md`.

### D. Write UX copy
State product/audience, platform, tone, and character limits; produce a table: `Context | Copy | Notes`. Follow the platform style guide plus `content-ux-writing.md`.

### E. Design an AI feature
Read `ai-ux.md` + the platform AI guidance (Apple HIG › Generative AI, Microsoft HAX/Fluent Copilot kits, Google PAIR, IBM Design for AI, Ant Design X, Shape of AI). Choose the least-interactive interaction model that solves the task; run the AI checklist in `checklists.md`.

### F. Accessibility audit
Use `accessibility.md` + the accessibility checklist in `checklists.md`. Test keyboard, screen reader, 200%/400% zoom, contrast, targets, motion, captions, forms, and dynamic content. Automated tools are a supplement, not a substitute for manual testing.

## 7. Decision shortcuts

| Situation | Default rule |
|---|---|
| Primary action | Exactly one prominent primary action per view/region; label it with a specific verb + object. |
| Destructive action | Prefer undo; otherwise confirm with the explicit verb ("Delete project"), destructive styling, safe default focus; never label the pair "Yes/No". |
| Wait < ~1 s | Subtle inline progress (spinner/skeleton) if needed; don't flash a modal spinner. |
| Wait > ~1 s | Skeleton/placeholder matching final layout, or determinate progress if measurable; keep UI interactive. |
| Wait > ~10 s | Show progress + allow background/cancel; notify when done. |
| Empty state | Explain what goes here + one primary next step (first-use vs no-results vs error vs cleared differ). |
| Error | What happened + why + how to fix; place next to the problem; preserve input; offer retry/contact. |
| Form | Single column on mobile, labels above fields, persistent labels, validate on blur/submit, errors adjacent and programmatically associated. |
| Modal | Only for short, focused, blocking tasks; otherwise prefer navigation, sheet, or inline editing; always provide close/cancel and return focus. |
| Navigation (mobile) | 2–5 peer top-level destinations in a tab bar/navigation bar; overflow → menu/drawer; deeper content pushed. |
| Permissions | Explain value and data use before the system prompt; ask in context; handle "deny" with a working fallback and a path to Settings. |
| Loading lists of unknown/variable length | Skeleton for initial load; inline loader for pagination; preserve scroll and filter state. |
| AI answer | Stream output, allow stop/regenerate/copy, show sources, mark uncertainty, provide feedback, confirm actions with side effects. |

For deeper pattern selection see `references/interaction-patterns.md`.

## 8. Global red flags (hard rules)

- Text contrast below **4.5:1** (normal) or **3:1** (large text: ≥24 px regular or ≥18.66 px bold); non-text UI/focus indicators/graphics below **3:1** (WCAG 1.4.3, 1.4.11).
- Color used as the only way to convey meaning (WCAG 1.4.1).
- No visible keyboard focus, illogical focus order, focus obscured by sticky headers/overlays/keyboards, or keyboard traps (WCAG 2.4.3, 2.4.7, 2.4.11, 2.1.1–2.1.2).
- Interactive controls without an accessible name (icon-only buttons, inputs without labels).
- Placeholder text used as the only label; errors indicated only by red border/color.
- Touch targets smaller than **24×24 CSS px** (WCAG 2.5.8 AA); aim for platform minimums (44 pt Apple, 48 dp Material).
- Dragging interactions with no single-pointer alternative (WCAG 2.5.7 AA).
- Blocking zoom (`user-scalable=no`), preventing text resize, or breaking at 200% text / 320 px reflow (WCAG 1.4.4, 1.4.10).
- Auto-playing motion, audio, or loops >5 s without pause/stop/hide; ignoring `prefers-reduced-motion`/Reduce Motion; flashing >3 times/s (WCAG 2.2.2, 2.3.1).
- Losing user input or work on error, validation, navigation, or timeout.
- Dialogs without escape, focus trap, accessible title, or focus return.
- Icons chosen by metaphor alone for unfamiliar/destructive actions; inconsistent icon meanings.
- Copy that blames the user ("Invalid input", "You entered it wrong") or exposes raw error codes without explanation.
- Hidden subscriptions, confirmshaming, fake urgency, obstruction, or disguised ads.
- AI that hides its nature/limits, asserts uncertain answers as fact, auto-executes irreversible actions without confirmation, or has no stop/undo/report path.

## 9. Deliverable conventions

- Always state **platform assumptions** and the **rule source** for non-obvious decisions.
- Every design/review deliverable includes an **Accessibility** section and a **States** section.
- Use severity labels (`Blocker / High / Medium / Low`) or RFC-style `MUST / SHOULD / MAY`.
- When writing implementation guidance, name tokens/components rather than raw hex values or ad-hoc CSS.
- Prefer showing an example (copy table, state matrix, annotated structure) over abstract advice.
- If a request conflicts with a hard rule (e.g., "make this 11 px light-gray text for style"), explain the conflict and offer a compliant alternative.

## 10. Maintenance

- Sources and their canonical URLs are catalogued in `references/sources.md`; re-verify there when a question touches a specific release, version, or recent change.
- Update cadence suggestion: review when major OS releases ship (Apple WWDC, Google I/O, Microsoft Build) and when WCAG/ARIA material changes.
- Do not add unverified claims to reference files; mark uncertain or draft guidance as such.
