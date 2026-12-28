# Design Systems — Working Reference

What a design system is, token architecture, component documentation, governance, and how to learn from public systems. Canonical links are in `sources.md` + `sources-extensions.md`; AI-friendly context in `production-craft.md` / `generation-playbook.md`.

---

## 1. What a design system is

A design system is a shared, governed system of **foundations/tokens, components, patterns, content, accessibility, code, tooling, documentation, and people/process** that lets teams build consistent, accessible products faster.

It is **not just a UI kit**. A complete system includes:

- **Principles/values** — how the team makes design decisions.
- **Foundations** — color, typography, spacing, layout, motion, elevation, shape, iconography, states, accessibility.
- **Design tokens** — machine-readable decisions consumed by design and code.
- **Components** — reusable UI building blocks with behavior, states, accessibility, code.
- **Patterns & templates** — recurring flows (forms, navigation, errors, onboarding, settings, tables, AI patterns).
- **Content** — voice/tone, microcopy patterns, terminology, localization rules.
- **Documentation & tooling** — docs site, Storybook, Figma libraries, linters, tests.
- **Governance** — ownership, contribution, versioning, deprecation, adoption metrics.

**Value**: consistency, speed, accessibility/quality by default, shared language between design and engineering, lower design debt, easier onboarding.

---

## 2. When to use what

- **Platform system first**: Apple HIG + native components; Material 3 + Compose/Views; Fluent 2 + Fluent UI React/WinUI; Web = semantic HTML + accessible primitives (React Aria/Radix/Headless UI) + your tokens. Use the platform's controls unless there's a concrete reason not to.
- **Adopt an existing open-source system** when its brand fit, components, accessibility, and maintenance are strong (Carbon, Primer, Polaris, Playbook, GOV.UK, USWDS, Backpack, Clarity, EUI…). Customize via **tokens/themes and composition** — don't fork internals.
- **Build a custom system** when multiple products/teams need a shared brand language, existing libraries can't meet domain/accessibility needs, or you need a shared source of truth for design + code. Start small: tokens + a few core components + docs + governance; grow from real demand.
- **Don't copy another brand's system wholesale.** Copy the reasoning, structure, and documentation patterns — not the visual skin.

---

## 3. Design tokens

### Three-tier architecture
1. **Primitive/global tokens** — raw values: `blue-600 = #1A73E8`, `space-4 = 16px`, `radius-2 = 8px`, `font-size-3 = 20px`, `duration-fast = 150ms`.
2. **Semantic/alias tokens** — intent/role mapped to primitives: `color.bg.surface`, `color.text.primary`, `color.text.secondary`, `color.action.primary`, `color.action.primary-hover`, `color.border.subtle`, `color.focus.ring`, `color.status.error`, `space.gap.md`, `radius.control`, `elevation.overlay`.
3. **Component tokens** — component-specific decisions referencing semantic tokens: `button.primary.bg`, `button.primary.bg-hover`, `button.primary.text`, `card.padding`, `dialog.radius`.

### Naming rules
- Consistent structure: category → concept → variant → state → scale.
- **Semantic names, not visual ones** (`text.danger`, not `red-text`) so themes can change.
- Document purpose of every token; avoid endless aliases of aliases; one concept = one token; no duplicate concepts.
- Components consume **component/semantic tokens only** — never raw hex/px.

### Theming
- Themes swap **semantic** values (light, dark, high contrast, brand, density); component tokens inherit automatically.
- Verify contrast/pairings per theme; support platform mappings (CSS custom properties, Swift/Asset catalogs, Jetpack Compose, WinUI resource dictionaries).
- Theme switching should be live and persistent; respect system preference by default.

### Format & pipeline
- Use the **W3C DTCG Format Module 2025.10** (Oct 2025) as canonical source: `$type`, `$value`, `$description`, aliases `{group.token}`. See [designtokens.org](https://www.designtokens.org/TR/2025.10/format/).
- **Agent-readable design context: Google Labs DESIGN.md** (open-sourced Apr 2026; alpha/draft, not a W3C standard). It combines YAML tokens (colors, typography, rounded, spacing, motion, components) with Markdown prose explaining what values are for and how to apply them, organized in a fixed section order: Overview → Colors → Typography → Layout → Elevation & Depth → Shapes → Motion & Micro-interaction → Voice & Content Strategy → Components → Do's and Don'ts. Token references use `{path.to.token}`; components may point to external files via `@path`; tokens are normative and prose supplies intent. Its linter warns when colors exist without a `primary` token ("agents will auto-generate one"), when typography tokens are missing ("agents will use default fonts"), and when component foreground/background pairs fail WCAG AA (4.5:1); it also checks broken references, orphaned tokens, section order, and unknown keys. Use DESIGN.md alongside DTCG (DTCG for token interchange; DESIGN.md for agent-facing visual identity + rationale) and export to DTCG/Tailwind where supported (Google Labs › DESIGN.md; NN/g › *UX-Context Design*, Jul 2026; see `production-craft.md` §2).
- **UX context beyond visuals**: NN/g describes a "UX.md"-style context (a hypothesis, not a standard) alongside DESIGN.md: research synthesis as constraints, interaction standards, glossary, user models, and world/context-of-use models; curated, machine-readable, kept next to the product, and continuously updated as AI outputs reveal gaps (NN/g › *UX-Context Design*, Jul 2026).
- Pipeline: Tokens Studio/Figma variables or JSON → build (Style Dictionary or custom) → CSS vars, Swift, Compose, XML, Tailwind, docs.
- Version tokens with semver; deprecate with migration notes; publish changelog.

```json
{
  "color": {
    "blue": { "600": { "$type": "color", "$value": "#1A73E8" } },
    "action": {
      "primary": {
        "bg": { "$type": "color", "$value": "{color.blue.600}", "$description": "Primary action background" },
        "text": { "$type": "color", "$value": "#FFFFFF" }
      }
    }
  },
  "space": {
    "4": { "$type": "dimension", "$value": "16px" }
  }
}
```

### Anti-patterns
- Hardcoded hex/px in components; theme-specific overrides buried in code; token explosion without ownership; naming tokens after colors/px; skip semantic layer; unversioned token changes.

---

## 4. Component system

- **Anatomy**: container/root, slots (leading/trailing icon, label, helper/error text, actions), interactive regions, sizes/density, variants.
- **Required states**: default/rest, hover (pointer), focus-visible, pressed/active, selected, disabled, read-only, loading, error/invalid, dragged, indeterminate (where relevant). Every state has token-driven visuals and programmatic semantics; don't ship a component without focus, disabled, and error states.
- **Variants & sizes**: keep the API small; prefer composition/slots over combinatorial variants; document when to use each variant (e.g., buttons: primary one per region, secondary, tertiary/subtle, destructive). Visual hierarchy must stay consistent across components.
- **Behavior spec**: click/tap, keyboard (Tab/Enter/Space/Arrows/Esc), screen reader role/name/state/announcements, focus management/return, hover/tooltip, async/loading, validation timing, responsive behavior, RTL, touch targets, reduced motion, forced colors.
- **Accessibility baked in**: semantic/native controls, ARIA only when needed, focus ring, contrast tokens, target size, reduced motion, forced-colors; automated axe tests + manual keyboard/screen-reader tests, in CI/Storybook where possible.
- **Design–code parity**: shared tokens; Figma variables mapped to code; same variants/states; Code Connect/Storybook examples; visual regression + interaction tests; test on supported browsers/platforms, text scaling, RTL.
- **Content**: document default copy, character limits, localization notes, error/empty copy; components must survive long/translated strings and 200% text.
- **Versioning**: semver, changelog, deprecation warnings, migration guides/codemods, removal windows; no silent breaking changes.

### Expert spec practice (Nathan Curtis)
Nathan Curtis (EightShapes) — *Component Specifications* (2023) and *Spec-Driven UI Component Development* (2026): a spec captures what a component **is** and **does** — anatomy, variants, states, tokens/dimensions, behavior, content, accessibility, and code/tests — not just static redlines. Keep specs machine-readable where possible so design, code, docs and AI tooling stay aligned. See `design-critique-and-redesign.md` §5.

### Component documentation template
1. **What it is / when to use / when not to use**
2. Anatomy (annotated)
3. Variants, sizes, density
4. States and behavior (incl. loading/async/errors)
5. Interaction & keyboard / screen reader semantics
6. Content guidelines & example copy
7. Tokens/specs (spacing, size, color, type, motion)
8. Code: install/import + example
9. Do / Don't with visuals
10. Accessibility requirements & test notes
11. Related components / patterns
12. Changelog/version

---

## 5. Documentation & tooling

- Docs are a product: searchable, versioned, code-connected, example-driven, owned, and regularly audited for staleness.
- Essential pages: getting started, design principles, foundations, tokens, components, patterns, content style guide, accessibility statement/guide, contribution guide, roadmap/changelog, migration guides, FAQ, support.
- Use live examples (Storybook, StackBlitz, Figma links), real content, code snippets, and "recipes" for common tasks; include keyboard/screen reader notes and test recipes.
- Single source of truth for tokens; generated token docs; visual regression snapshots; link docs to code and design.
- Make docs **machine-readable** where possible (Markdown/JSON, token JSON, component manifests, OpenAPI-like metadata, MCP servers such as Carbon MCP, clean HTML) — helps AI agents and tooling.

---

## 6. Governance & contribution

- **Operating model**: centralized (core team owns all), federated (product teams contribute, core governs), or hybrid (most common). Define decision rights, contribution process, SLAs, support channels.
- **Contribution/RFC workflow**: problem & use cases → existing alternatives → proposed API/design → accessibility, content, tests, docs, migration → design/API review → build + tests + docs + visual review → release → adoption follow-up.
- **Backlog**: prioritize by demand × reuse × strategic fit; prefer patterns first, components when clearly repeated; avoid one-off components in the core.
- **Release management**: cadence, semver, changelog, deprecation policy, breaking-change windows, codemods, LTS where needed.
- **Adoption**: measure component/token coverage, duplicate components, accessibility defects, docs coverage/satisfaction, contribution cycle time; provide office hours, migration support, champions, onboarding.
- **Quality gates in CI**: lint/types, unit/interaction tests, axe accessibility, visual regression, bundle size, browser/device matrix, docs present, token-only styling rules.
- **Enforcement is part of governance.** NN/g's *Your Design System Needs an Enforcer* (Mar 2026) argues consistency promises fail without someone actively enforcing rules and helping teams follow them; combine a clear owner/advocate with automated checks (tokens/lint/a11y/visual regression), contribution support, and adoption metrics — enforcement is guidance + guardrails, not policing. Maturity practices: NN/g › *Design System Maturity* (Jul 2026), *Lean Design System Teams* (May 2026), *Design Systems vs. Style Guides* (Apr 2026).

---

## 7. Learning from public systems

| System | Best for learning | Distinctive strengths |
|---|---|---|
| **Apple HIG** | Platform conventions, interaction patterns, materials, motion, accessibility, writing, iPhone Duo/new form factors | Native platform depth + Liquid Glass, Generative AI guidance |
| **Material 3 / M3 Expressive** | Color roles/dynamic color, type/shape/motion systems, adaptive window classes, expressive components, Desktop/Watches/XR guides | Research-driven, deep token/component system |
| **Fluent 2 / Windows 11** | Cross-platform Microsoft system, Mica/Acrylic materials, keyboard/accessibility, Copilot AI kits, Windows conventions | Design + code parity, AI-focused kits |
| **IBM Carbon** | Enterprise depth: 2x Grid, foundations, patterns, data viz, Carbon for AI, contribution docs, MCP | Enterprise patterns, governance, AI guidance |
| **GOV.UK Design System** | Public-sector clarity, accessibility, content design, patterns + components + research, open code | Gold standard for plain language and accessible transactions |
| **USWDS** | Federal accessibility, tokens, templates, patterns, design principles | Open, accessible, public-sector breadth |
| **Adobe Spectrum + React Aria** | Cross-platform foundations, component docs, accessible interaction behavior | Accessibility-first component primitives |
| **Atlassian Design System** | Product foundations, tokens, content, accessibility | Mature cross-product system |
| **GitHub Primer** | Product + brand systems, tokens/primitives, accessibility, Octicons | Clear docs, strong brand/product split |
| **Shopify Polaris** | Embedded app patterns, web components, content/patterns | Commerce admin domain guidance |
| **Salesforce Lightning DS** | Enterprise component breadth, themes | Large-scale CRM patterns |
| **eBay Playbook / Wise / Backpack / BBC GEL / SAP Fiori / AWS Cloudscape / PatternFly** | Domain-specific enterprise, commerce, fintech, travel, media, cloud patterns | Real-world pattern libraries |
| **Ant Design / TDesign / Arco** | Spec-style design documentation, data-dense enterprise UIs | Detailed design specs and components (Chinese ecosystems) |
| **Ant Design X / Shape of AI / PAIR** | AI interface patterns | AI UX patterns and components |
| **Component Gallery / Adele** | Comparing how many systems solve the same component | Meta-learning across systems |

---

## 8. AI-friendly design systems (2026)

- Expose **tokens as JSON** (DTCG), component metadata/manifests, docs as clean Markdown/HTML, examples with code, accessible names/states, and versioned changelogs.
- Package **machine-readable + prose context** for agents: DESIGN.md-style tokens with rationale/do's and don'ts, component files, and UX context (research synthesis, interaction standards, glossary, user/world models) (Google Labs › DESIGN.md; NN/g › *UX-Context Design*, Jul 2026). Validate tokens and contrast in CI; missing `primary`/typography tokens silently push agents to auto-generate colors/default fonts (DESIGN.md lint rules).
- Some systems provide **MCP servers or machine-readable docs** (e.g., Carbon MCP); clean docs + `llms.txt` help agents.
- When AI generates UI: give it the system's tokens/components/rules (this skill), require token-only styling and platform-native components, and run accessibility/visual checks; don't let it invent ad-hoc components. NN/g's Nov 2026 study found AI-generated designs met more criteria when given synthesized findings + recommendations than raw comments, and its May 2025 tool review found prototype generators failed to integrate real design systems — context and verification remain your job (see `verification-and-ai-evaluation.md`, `production-craft.md`).

---

## 9. Design system QA checklist

- [ ] Foundations/tokens documented, versioned, three-tier, with light/dark/high-contrast/brand themes.
- [ ] Components have anatomy, variants, sizes, all states, keyboard/AT behavior, content rules, accessibility notes, do/don't, code example, changelog.
- [ ] Accessibility built in and tested (automated + manual): targets, focus, contrast, reduced motion, text scaling.
- [ ] Design–code parity verified (tokens/variants/states); visual regression + interaction tests in CI.
- [ ] Contribution/RFC process, ownership, SLAs, and support channels documented and used.
- [ ] Versioning/semver/changelog/deprecation/migration policy in place.
- [ ] Adoption measured; docs searchable, fresh, and feedback-driven.
- [ ] Platform-native conventions/tokens respected; third-party systems extended via tokens, not forked.
- [ ] Machine-readable docs/tokens exist for AI/agent consumption with guardrails (DTCG + DESIGN.md-style tokens/rationale + UX context; lint validates primary/typography tokens and contrast).
- [ ] Enforcement/ownership in place: named steward/advocate, contribution help, CI gates, adoption/quality metrics, maturity plan (NN/g 2026).
- [ ] Review new components/patterns via spec→code→tests→docs→visual review; no one-off components in core without demand/reuse case.
