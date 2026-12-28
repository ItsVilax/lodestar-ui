# Documentation & Developer Tools UX — Working Reference

UX and content design for developer documentation, API references, docs sites, changelogs, CLI output, and IDE/DevTools extensions. Grounded in Diátaxis, Google developer documentation style guide, Microsoft Writing Style Guide, VS Code UX Guidelines, GitHub Primer, and WCAG 2.2. Checked **December 2026**.

Companion files: `content-ux-writing.md`, `web.md`, `page-archetypes.md`, `accessibility.md`.

---

## 1. Documentation information architecture (Diátaxis)

Diátaxis organizes docs into four distinct modes — don't mix them on one page (Diátaxis, [diataxis.fr](https://diataxis.fr/)):

| Mode | User need | Content shape | Avoid |
|---|---|---|---|
| **Tutorial** | Learning by doing (first success) | Guided lesson, concrete steps, guaranteed result, minimal explanation | Choices/branches, exhaustive reference, assuming expertise |
| **How-to guide** | Accomplishing a real task | Goal-oriented steps, prerequisites, realistic problem, options where relevant | Teaching basics, abstract theory, full API listing |
| **Reference** | Looking up exact information | Complete, accurate, consistent structure (params, types, defaults, errors), examples | Tutorial narrative, opinions, missing/outdated entries |
| **Explanation** | Understanding why/how it works | Discursive background, tradeoffs, architecture, context | Step-by-step instructions, reference tables |

**Navigation & findability:**
- Landing/getting-started page routes each audience to tutorial/how-to/reference; include prerequisites, installation, and a first-success path (`page-archetypes.md` §4; Diátaxis).
- Persistent sidebar/toc, breadcrumbs, section labels matching the four modes; cross-links between related modes (tutorial → reference → explanation); search with scoped results/suggestions; version switcher and "last updated" where versioned (NN/g › *Breadcrumbs*, 2026; *Information Architecture*; `interaction-patterns.md` §1/§9).
- Mobile: collapsible nav with clear current location, readable code blocks (horizontal scroll region with label) instead of broken wrapping; tables reflow in labelled scroll regions (`web.md` §2; `accessibility.md`).

---

## 2. Page anatomy (docs & API reference)

**Task/how-to/tutorial page:** descriptive H1 + one-line outcome; prerequisites; numbered steps with copyable code; expected output/verification; troubleshooting/errors; next steps/related; feedback ("Was this helpful?"). Front-load the answer (Google/Microsoft style guides; Diátaxis).
**API reference page:** resource/method title, summary, authentication/permissions, request (method, path, parameters table with type/required/default/description/constraints), code sample(s), response schema/example, error codes + causes/fixes, rate limits/pagination/versioning/deprecation notes, related endpoints. Use consistent field order and names; generated-from-spec where possible (Diátaxis; Google/Microsoft developer docs guidance; Stripe API reference conventions verified in docs).
**Changelog/release notes:** version/date, categorized changes (Added/Changed/Fixed/Deprecated/Removed/Security, as in this repo's CHANGELOG), migration notes for breaking changes, links to issues/docs; consistent location; RSS/email optional.
**Code samples:** syntax-highlighted with accessible contrast; copy button (keyboard focusable, announces "Copied"); language tabs if multiple (APG tabs, roving tabindex); complete runnable snippets (no `...` unless explained); tested in CI where possible; long lines scroll in labelled `role="region"`; no essential info only in comments.

---

## 3. Writing & style for developer audiences

- **Follow established style guides:** [Google developer documentation style guide](https://developers.google.com/style) and [Microsoft Writing Style Guide](https://learn.microsoft.com/en-us/style-guide/welcome/) cover sentence case, second person, active voice, front-loading, terminology, code formatting, link text, accessibility, global readiness. Pick one as the product's authority and document deviations.
- **Plain, task-focused language:** short sentences, active voice, "you", present tense, define jargon on first use; error messages say what happened, why, and how to fix (Microsoft Writing Style Guide; Google style guide; `content-ux-writing.md`).
- **Consistent terminology & code:** one term per concept; exact API/CLI/UI names in code font with consistent casing; don't localize code identifiers; link text descriptive ("Read the authentication guide", not "here").
- **AI-generated docs:** disclose where appropriate, review for hallucinated APIs/params/links, test every code sample, cite sources/version; label drafts (`ai-ux.md`; `verification-and-ai-evaluation.md` §5).
- **Localization:** prepare for translation (short sentences, no idioms), localize prose not identifiers, support RTL layout for Arabic/Hebrew UI, allow text expansion (`global-and-input.md`; `content-ux-writing.md` §5).

---

## 4. CLI & error output UX

*Synthesis — general rules assembled from platform/style guidance; verify against product CLI conventions.*

- **Discoverability:** consistent command grammar; `--help`/`-h` and `<cmd> --help` with examples; version flag; shell completion where supported; plain `--help` output readable without color or pager.
- **Output streams:** human-readable to stdout, diagnostics/errors to stderr; exit codes meaningful and documented; `--json`/machine-readable mode for scripts; don't break pipes with decorative output; respect `NO_COLOR`/non-TTY (no ANSI color when redirected) and `--no-color`; width-aware formatting but readable at 80 columns.
- **Progress & long tasks:** show progress/phase for long operations, allow Ctrl+C cancel cleanly, no spinner noise in non-TTY/CI logs; idempotent retries; clear success/failure summary.
- **Errors:** what failed, where (file/field/line/command), why, and the next command/fix; never print secrets/tokens; no stack traces by default (offer `--verbose`/debug mode); link to docs/error reference; stable error codes for automation.
- **Destructive commands:** explicit confirmation or `--yes` for scripts, show scope/count, safe defaults, dry-run where possible; never destructive by ambiguous default (`interaction-patterns.md` §12).
- **Accessibility:** don't rely on color alone (prefix ERROR/WARN, symbols/text); screen-reader-friendly linear output; avoid cursor-repositioning TUIs unless opt-in/accessible alternative.

---

## 5. IDE extensions & DevTools UI (VS Code and similar)

VS Code publishes [UX Guidelines](https://code.visualstudio.com/api/ux-guidelines/overview) for extensions; apply the same principles in other IDEs/DevTools:

- **Contribute to existing surfaces** before inventing: commands in Command Palette, menus in standard locations, settings via configuration schema, keybindings with platform conventions; use `when` clauses/context so actions appear only when relevant.
- **Use host theme variables/design tokens** (colors, typography, spacing) rather than hardcoded styles; support light/dark/high-contrast themes; don't imitate another IDE's chrome or draw custom title bars.
- **Views & webviews:** follow host patterns for tree views/lists; webviews must use theme variables, respect editor font size/zoom/accessibility, avoid heavy iframes, and have an accessible fallback or native alternative; avoid layout that breaks at narrow panels.
- **Notifications/progress:** use host notification/progress APIs rather than custom popups; don't modal-block; group/throttle notifications; preserve focus; cancellable progress for long tasks; undo/quick fix where relevant (VS Code UX Guidelines; `motion-and-states.md` §2.3).
- **Quick picks/inputs:** label inputs, show validation/errors, keyboard-first; avoid custom dialogs where native quick pick/input works; remember last choices; adapt to multi-root/workspace context.
- **Keyboard & accessibility:** all commands reachable via Command Palette; keybindings don't conflict with host defaults; focus outlines visible, screen-reader labels/roles on custom views, high-contrast support; test with host accessibility tools (VS Code UX Guidelines; `accessibility.md`).

---

## 6. Docs/DevTools trust & maintenance

- **Versioned, accurate docs:** docs version matches supported releases; deprecation notices with dates/migration paths; changelog; remove stale pages/redirect; "Edit this page"/feedback path; report broken links; code samples tested.
- **Search analytics & feedback:** log zero-result queries, improve synonyms/content; collect "helpful" + free-text feedback; measure task success (time to first successful API call/build) not page views (Google HEART; `research-methods.md`).
- **Onboarding for developers:** quickstart with auth setup, API key/env handling, minimal working example, sandbox/test mode, errors/auth troubleshooting, copy-pasteable curl/SDK snippets; don't require reading multiple pages to first success.
- **Accessibility & performance:** docs are web pages — headings/landmarks, skip links, keyboard, code block labels, contrast in light/dark, no layout shift from syntax highlighters, fast search (`web.md`; `accessibility.md`; `design-engineering.md`).
- **Security/legal:** never embed real secrets in examples; warn on token leakage; clearly mark beta/deprecated/enterprise features; license/open-source attribution.

---

## 7. Checklist

- [ ] Diátaxis modes separated; landing routes to first success; sidebar/breadcrumbs/search/versioning work.
- [ ] Task/API/changelog pages use consistent anatomy; front-loaded answers; complete params/responses/errors; versioned/deprecated clearly.
- [ ] Code samples copyable, complete, tested, accessible; code contrast/labels; language tabs follow APG.
- [ ] Style guide followed (Google/Microsoft), terminology consistent, links descriptive, localization-ready; AI content verified.
- [ ] CLI help/grammar/streams/exit codes/JSON/no-color/progress/cancel/error guidance; secrets not printed; destructive commands safe.
- [ ] IDE/DevTools extension uses host commands/settings/theme variables/notifications; no custom chrome; keyboard/AT/high-contrast works.
- [ ] Docs search/feedback/analytics/migration/cleanup process in place; accessibility/performance verified.
- [ ] No fabricated APIs/params/screenshots/metrics; evidence/tests recorded.

---

## 8. Sources

- **Diátaxis** — [diataxis.fr](https://diataxis.fr/) (tutorials, how-to guides, reference, explanation).
- **Google** — [Developer Documentation Style Guide](https://developers.google.com/style).
- **Microsoft** — [Writing Style Guide](https://learn.microsoft.com/en-us/style-guide/welcome/); [VS Code UX Guidelines](https://code.visualstudio.com/api/ux-guidelines/overview).
- **GitHub** — [Primer](https://primer.style/) patterns/components; **GitHub Docs** conventions.
- **Stripe** — [API reference / docs](https://docs.stripe.com/) patterns (methods, params, examples, errors, versioning; checked Dec 2026).
- **NN/g** — *Breadcrumbs* (2026); *Help and Documentation* heuristic #10; *Information Architecture* research; *Saving Scroll Position* (2025).
- **WCAG 2.2** (W3C).
- Full URLs: `sources.md` + `sources-extensions.md`.
