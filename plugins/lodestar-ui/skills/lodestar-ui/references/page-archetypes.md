# Page & Screen Archetypes — Working Reference

Blueprint catalog for common **app/product pages**, with required content blocks, hierarchy, states, responsive behavior, and failure modes. Public/marketing pages live in `marketing-and-public-pages.md`; flows/inputs live in `interaction-patterns.md`; section-level patterns live in the domain references.

Grounded in Material 3 canonical layouts, Apple HIG, Fluent 2/WinUI, NN/g page/component research (2015–2026), GOV.UK/USWDS patterns, and Carbon/Polaris/Primer/Atlassian patterns. Checked **December 2026**.

**Rule:** archetypes are decision scaffolds, not pasted templates. Pick one only after defining user goal, content model, platform, existing system, and one intentional direction (NN/g › *The Template Trap*, 2025; *Prompt to Design Interfaces*, 2025; see `production-craft.md` §2).

---

## 1. Page blueprint (fill before designing)

*Synthesis — template assembled from the cited page/flow rules.*

```markdown
# Page: <name> — <platform/surface>
User goal: <one sentence> | Primary task: <verb + object>
Entry points: <nav, deep link, notification, search, email>
Archetype + why: <e.g., list-detail because users scan many items then edit one>
Direction: <one organizing idea; precise references; tokens/system>
Content/data: <real source or realistic mock data model; volume/length/locale cases>
Hierarchy (top → bottom): <blocks with priority>
Primary action: <one> | Secondary/destructive: <...>
States: default / loading / empty(first-use, cleared, no-results, filtered) / partial / error / offline / permission / long text / 200% text / RTL / dark / high-contrast / reduced motion
Accessibility: semantics, focus order, labels, announcements, targets, contrast, keyboard
Responsive/adaptive: <navigation transform, panes, density, safe areas>
Analytics/success signal: <primary task completion + guardrails>
Assumptions / open questions: <...>
```

Every page deliverable includes **States** and **Accessibility** sections and names tokens/components, not raw hex/px (`SKILL.md` §9).

---

## 2. Cross-page layout models

| Model | Use when | Required behaviors | Sources |
|---|---|---|---|
| **Single-focus page** (auth, onboarding step, checkout step, confirmation) | One task, high focus, sensitive data | One primary action; minimal nav; back/exit without data loss; progress if multi-step; error summary; preserve input | `interaction-patterns.md` §3/§6; Apple HIG Onboarding; GOV.UK question/check-answers patterns |
| **Feed** | Browsing heterogeneous, frequently updated content | Scannable items, clear refresh/loading, filter/sort, no dead ends, pagination/load-more strategy, state preservation | M3 canonical layout › Feed |
| **List-detail** | Scanning a collection then inspecting/editing one item | List preserves scroll/selection/filters; detail back stack; deep links; empty detail; multi-column on wide screens, push navigation on compact | M3 canonical layouts › List-detail; Apple HIG split views |
| **Supporting pane** | Primary task plus secondary contextual content | Primary pane stays dominant; pane collapses to sheet/drawer on compact; state and focus management | M3 canonical layout › Supporting pane |
| **Dashboard / overview** | Monitoring metrics and drilling into exceptions | Decision-first metrics, timeframe/source, loading/empty/stale/partial, filters apply visibly, drill-down | `data-dense-ui.md` §4; `page-archetypes.md` §6 |
| **Settings / form page** | Editing preferences or account data | Grouped by intent; immediate vs explicit save consistent; explanations; error handling; restore defaults | `interaction-patterns.md` §10; Apple HIG Settings; GOV.UK patterns |
| **Conversational / generative page** | AI chat/copilot/agent workspace | Least-interactive model; streaming/stop; editable/undoable outputs; sources; history; privacy | `ai-ux.md`; `agentic-and-agent-facing.md` |

Adaptation rules: use window size/available space, not device names; navigation transforms (bottom bar ↔ rail ↔ drawer/sidebar for Apple; navigation bar/rail/drawer for Material; NavigationView for Fluent; top nav/sidebar for web); content-driven breakpoints; never hide essential content on small screens (`SKILL.md` §5; `material-android.md` §4; `interaction-patterns.md` §14).

---

## 3. Authentication pages (sign in, sign up, recovery, OTP)

**Purpose:** let returning/new users authenticate with minimal friction and recover safely.

**Required blocks & order:**
1. Clear product identity + task title ("Sign in", "Create account") — keep chrome minimal; no marketing takeover.
2. Authentication methods in priority order: passkeys first-class, SSO (Sign in with Apple/Google/enterprise) where relevant, email/phone as fallback; explain benefits before forcing account creation.
3. Fields with persistent labels above inputs, correct `autocomplete`/`inputmode`, show-password toggle, paste allowed; OTP accepts `one-time-code` autofill in one/paste-friendly input (`global-and-input.md` §3; `web.md` §2).
4. Account recovery path; "remember me/session" explanation; legal/consent only when needed; link to privacy/terms.
5. Help/contact path; rate-limit/error messages that don't blame or reveal account existence.

**States:** idle, validating, loading (label/width stable), invalid credentials, locked/throttled with wait time, expired link/code, password reset sent, success + redirect, offline.

**Rules & failure modes:**
- Allow password managers/paste; no arbitrary composition rules or memory puzzles (NIST SP 800-63B-4; WCAG 3.3.8; FIDO passkey UX guidelines in `identity-security-and-trust.md`).
- Error placement: inline + error summary on submit, focus first invalid, preserve input (GOV.UK error pattern; `global-and-input.md`).
- Don't use placeholder-only labels or disable submit silently; don't reveal whether an email exists unless policy requires; don't lose the user's work on session expiry (`web.md` §4).
- On mobile: single column, 16 px+ inputs to avoid zoom, large targets, safe areas, keyboard type/enterkeyhint correct.

**Sources:** Apple HIG phrase (see `identity-security-and-trust.md`); Material 3 text fields/buttons; GOV.UK patterns; NIST SP 800-63B-4; FIDO passkey UX guidelines; WCAG 2.2.

---

## 4. Onboarding & activation

**Purpose:** get users to first meaningful value quickly; teach in context.

**Required blocks & order:** value proposition → minimal setup (only what changes the experience; skip allowed) → first-action guidance/templates/examples/import → contextual tips while working → progress/checklist that can be dismissed → activation measurement.

**Rules:**
- Optimize **time-to-first-value**; let users browse/start before account/payment/permissions where possible; ask only for information that changes the experience (NN/g › onboarding research; `interaction-patterns.md` §2).
- Prefer **just-in-time contextual learning** over front-loaded tutorial carousels; tours are skippable, interactive, replayable in Help; no forced personalization surveys (NN/g › *Mobile-App Onboarding*, *Onboarding Tutorials*; `interaction-patterns.md` §2).
- First-run empty state explains what appears, why it matters, offers primary CTA + templates/import/examples (`interaction-patterns.md` §5).
- Measure activation (first key action) and time-to-value, not tour completion; A/B test onboarding length.
- AI features: explain capabilities/limits/data use with concrete examples, not hype (`ai-ux.md` §3).

**States:** first-run empty, in-progress checklist, skipped/dismissed, completed, error/retry, offline. **Accessibility:** focus order, screen-reader announcements, no motion-only cues, dismissible dialogs with focus return.

**Sources:** Apple HIG Onboarding; NN/g *Mobile-App Onboarding: An Analysis of Components and Techniques*; NN/g *Onboarding Tutorials*; NN/g *New AI Users Onboarding*; Material 3 onboarding/empty-state guidance.

---

## 5. Settings, preferences & account

**Purpose:** let users understand and change account, appearance, notifications, security, privacy, billing.

**Required blocks & order:** page title + search (if long) → groups by user intent (Account, Security, Notifications, Privacy & data, Appearance, Billing, Help/About) → per-setting label/description/current state/control → destructive actions separated at bottom.

**Rules:**
- Group by user intent, most important first; advanced options in labelled section; settings searchable when numerous (`interaction-patterns.md` §10).
- Immediate-apply toggles/radios show feedback; multi-field forms use explicit Save; **never mix ambiguous apply behavior** on the same page; offer "Reset to default"; undo/confirm destructive reset (`interaction-patterns.md` §10, §12).
- Explain consequences; link to OS/system settings when platform controls permission; show current state/sync status; persist preferences and follow system theme by default.
- Account & security: passkeys/2FA, active sessions/devices, connected accounts, data export/delete, sign out; deletion/recovery clear (`identity-security-and-trust.md`).
- Notifications: per-category/channel controls, frequency/digest, quiet hours, in-context permission request; unsubscribe easy (`notifications-and-messaging.md`).
- Accessibility: fieldsets/legends for groups, labels not value-only, target sizes, error association, 200% text; no color-only state.

**States:** saved, saving, save failed + retry (preserve edits), permission denied, loading skeleton, empty (no connected accounts/sessions), disabled-by-policy with explanation.

**Sources:** Apple HIG Settings; Material 3 settings/list patterns; NN/g settings/forms research; GOV.UK Design System; `interaction-patterns.md` §10; `identity-security-and-trust.md`.

---

## 6. Dashboard (first-run vs populated)

**Purpose:** answer decision questions at a glance and route users to action/detail — not display every metric.

**First-run / empty dashboard:** explain what will appear, connect/import data or choose template, show sample/preview clearly labelled, primary CTA; no fake live-looking numbers (`interaction-patterns.md` §5; `production-craft.md` §5).

**Populated dashboard:**
1. Header: title, scope/account, global time range + comparison, refresh/updated timestamp, filters/saved views.
2. Primary question/metrics first: a small set of decision metrics with definition, unit, timeframe, comparison/target, trend; no vanity/single-number cards dominating (`data-dense-ui.md` §4; NN/g › *Prompt to Design Interfaces*).
3. Detail: trend charts, breakdowns, tables with drill-down; group related metrics; one card = one question; consistent card anatomy.
4. Exceptions/alerts: what changed, why, next action; link to underlying records.
5. Actions: filter/drill/export/share (scope explicit); permissions respected.

**States:** loading skeletons matching layout, empty, partial/data unavailable ("Data unavailable for 2 of 6 regions"), stale timestamp, error + retry, permission-limited, real-time updating (announce politely; pause while editing).
**Accessibility:** chart title as takeaway, text summary + data table alternative, keyboard/touch tooltips, patterns/labels not color alone, reduced motion (`data-dense-ui.md` §4; `visual-design.md` §8).
**Responsive:** single-column reflow, summary before charts, horizontal-scroll tables with labelled region, don't shrink charts below legibility.

**Sources:** M3 canonical layout/feed/supporting pane; Carbon dashboards/data viz; Apple HIG Charting Data; NN/g dashboards/chart research (see `data-dense-ui.md`).

---

## 7. Search results & no-results

**Purpose:** help users find known items or explore a collection.

**Required blocks:** visible search input with label/clear; query restated; result count; sort + active filters as removable chips; scannable result rows/cards with matched context; pagination/load-more (position-preserving for directories); recovery when zero results.

**Rules:**
- Autofocus only when user opens search; recent/suggested queries; debounce while typing (~200–400 ms) and announce result counts politely; preserve query/filters/scroll on back (`interaction-patterns.md` §9).
- No-results: restate query, suggest corrections, remove filters, popular/alternative items — never dead end.
- Filters: show active filters, live counts, mobile sheet with "Show N results"/Reset, state in URL where useful (`web.md` §4; `data-dense-ui.md` §3).
- Accessibility: combobox/listbox per APG; labelled search; announce counts; target sizes; keyboard reachable results.

**States:** initial, typing/suggesting, loading, results, zero results, filtered-to-zero, error/retry, offline/cached, partial results.

**Sources:** NN/g search/filter guidance; Baymard on-site search research; WAI-ARIA APG combobox; `interaction-patterns.md` §9.

---

## 8. List-detail, detail & edit pages

**Purpose:** scan a collection and inspect/edit one item without losing place.

**Required blocks:** collection view (search/filter/sort, selection if needed, item identity/metadata) + detail pane/page (title, status, key facts, primary/secondary actions, related records, activity). On compact screens: list → pushed detail with back; on wide screens: list + detail side-by-side.

**Rules:**
- Preserve scroll, filters, selection, unsaved drafts when moving between list/detail (`interaction-patterns.md` §1; NN/g › *Saving Scroll Position*, 2025).
- Deep links open the exact item with sensible back stack; back returns to previous state; don't trap in modals for deep hierarchies (`interaction-patterns.md` §0–§1).
- Row/card click vs explicit action not conflicting; selection mode with contextual actions (`interaction-patterns.md` §8).
- Inline edit or detail edit? Choose by task frequency/risk; explicit Save/Cancel when multiple fields; validate on blur/submit; preserve work; confirm/undo destructive (`interaction-patterns.md` §3, §12; `power-user-patterns.md`).
- Long content wraps/expands; missing fields show explicit "Not provided" not blank.

**States:** loading skeleton rows/detail, empty collection, empty detail (select an item/to create), error, permission-denied, deleted/archived with undo, dirty/unsaved.

**Sources:** M3 canonical layouts (list-detail, supporting pane); Apple HIG split views/navigation; Carbon/Polaris detail-page patterns; NN/g scroll position.

---

## 9. Error, 404/500, maintenance & offline pages

**Purpose:** explain what happened, preserve work, offer recovery.

**Rules:**
- Message anatomy: what happened + why (if useful) + how to fix/next step; blameless, plain language, no stack traces/secrets/raw codes alone (`interaction-patterns.md` §5; `content-ux-writing.md` §3).
- 404: human explanation + search + home/popular links + contact; keep brand/voice consistent; don't dead-end.
- 500/system: apologize, state whether data was saved, retry/reload, recovery path, status/contact link; preserve drafts where possible.
- Maintenance: schedule/time window if known, status link, notify option; offline: cached content + what still works, queued actions, sync states (`offline-and-resilience.md`).
- Accessibility: page title, heading, live regions not needed for full-page errors; focus main heading on load; skip links; no auto-redirect without notice.

**Sources:** NN/g error-message research (`error-message-guidelines`, `errors-forms-design-guidelines`, `hostile-error-messages`, 2024–2026); `interaction-patterns.md` §5; `offline-and-resilience.md`.

---

## 10. Billing, subscription & workspace/team pages

- **Billing/subscription** (see `commerce-and-subscriptions.md` for full rules): current plan, price/billing period, renewal date, usage/limits, invoices/receipts, payment methods, update/cancel as easy as sign-up, no retention maze, prorating/tax explained, trial/grace states, expired/locked states with clear recovery.
- **Workspace/team/admin:** members/roles/permissions, invitations, pending/expired states, SSO/SCIM where applicable, audit log, data export, ownership transfer/destructive workspace deletion with strong confirmation and grace/undo; role-based empty states/disabled actions explain missing permission (`identity-security-and-trust.md`).
- **Invite/accept flow:** show inviter/workspace context, minimal fields, preserve return path, handle expired/invalid/used invites with next steps.

---

## 11. Page QA checklist

- [ ] Archetype and rationale stated; page blueprint filled; no generic template pasted unadapted.
- [ ] One primary task/action; hierarchy matches content priority; blocks ordered by user decision path.
- [ ] Real content/data model supplied; realistic lengths, volumes, locales, missing/error cases.
- [ ] All states defined and reachable in the artifact (not just described): loading, empty variants, partial, error, offline, permission, disabled, long text, 200% text, RTL, dark/HC, reduced motion.
- [ ] Navigation/back/deep links/scroll/filter/selection preservation work; dialogs close with Esc and return focus.
- [ ] Accessibility: semantics, labels, focus order, announcements, contrast, targets, keyboard, motion; tested per `accessibility.md`.
- [ ] Responsive/adaptive: compact ↔ medium ↔ expanded layouts verified; safe areas; no hidden essential content.
- [ ] Trust & safety: no dark patterns, honest costs/consent, safe defaults, privacy explained.
- [ ] Performance budgets considered; images/fonts reserve space; no layout shift (`design-engineering.md`).

---

## 12. Sources

- **Material 3**: Layout canonical examples — [Feed](https://m3.material.io/foundations/layout/canonical-examples/feed), [List-detail](https://m3.material.io/foundations/layout/canonical-examples/list-detail), [Supporting pane](https://m3.material.io/foundations/layout/canonical-examples/supporting-pane), breakpoints/adaptive design.
- **Apple HIG**: [Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding), [Settings](https://developer.apple.com/design/human-interface-guidelines/settings), [Searching](https://developer.apple.com/design/human-interface-guidelines/searching), Layout, Split views, Navigation.
- **Fluent 2 / WinUI**: NavigationView, settings, layout, dialogs.
- **Federal/public patterns**: [GOV.UK Design System patterns](https://design-system.service.gov.uk/patterns/), [USWDS patterns](https://designsystem.digital.gov/patterns/).
- **Enterprise design systems**: [Carbon patterns](https://carbondesignsystem.com/patterns/overview/), [Polaris patterns](https://polaris.shopify.com/patterns), [Primer patterns](https://primer.style/product/patterns/), [Atlassian patterns](https://atlassian.design/patterns).
- **NN/g**: *Mobile-App Onboarding*; *Onboarding Tutorials*; *New AI Users Onboarding*; *Empty States in Complex Applications*; *Saving Scroll Position*; *Tabs Used Right*; *Breadcrumbs*; *Confirmation Dialog*; *Error Message Guidelines*; *Hostile Error Messages*; *Prompt to Design Interfaces*; *The Template Trap*.
- **WAI-ARIA APG**: [Patterns](https://www.w3.org/WAI/ARIA/apg/patterns/); **WCAG 2.2**.
- Full URLs: `sources.md` + `sources-extensions.md`.
