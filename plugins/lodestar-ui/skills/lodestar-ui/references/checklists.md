# Checklists & Templates

Use with the playbooks in `SKILL.md`. Copy the relevant checklist into the deliverable and adapt scope. **Don't mark an item "pass" without evidence** (screenshot, test, measurement, or explicit assumption).

---

## 1. Universal design review checklist (any screen or flow)

### Problem & context
- [ ] User goal, primary task, and success outcome are clear.
- [ ] Platform, device/surface, input modalities, locale, constraints are known (or assumptions stated).
- [ ] Entry points and next steps are clear; the flow fits existing IA/navigation.

### Hierarchy & layout
- [ ] One primary focus per view; one primary action per view/region; secondary/tertiary actions subordinate.
- [ ] Title/labels match the user's goal; content ordered by importance.
- [ ] Alignment, spacing, grouping (proximity) consistent; nothing cramped or arbitrarily spaced.
- [ ] Responsive/adaptive at smallest/largest sizes, orientation changes, split view, foldables/hinges, large text, long translations.
- [ ] Safe areas/insets respected (bars, keyboard, cutouts, home indicator).

### Navigation & flow
- [ ] Current location visible; back/cancel/close always available; platform back behavior preserved.
- [ ] State (scroll, filters, input) preserved on back/return.
- [ ] Destructive/irreversible actions confirmed or undoable; unsaved work protected.
- [ ] No dead ends: empty/error/locked states offer a next step.

### States & feedback
- [ ] Default, hover, focus, pressed, selected, disabled, loading, empty, partial, error, offline, permission-denied states defined.
- [ ] Feedback within 0.1–1 s; waits show skeleton/progress; long tasks can be canceled or backgrounded.
- [ ] Success messages specific; errors explain what/why/fix and preserve work.
- [ ] Loading/empty/error copy is real, final copy.

### Content
- [ ] Labels, buttons, links, errors, empty states are specific and consistent.
- [ ] Buttons: verb + object; destructive verb repeated in confirmation; no vague OK/Yes for consequential actions.
- [ ] Terminology consistent; platform capitalization followed; no jargon/ALL CAPS.

### Accessibility
- [ ] Contrast: text 4.5:1 (large 3:1); UI/focus/graphics 3:1; color not the sole signifier.
- [ ] Keyboard path complete; visible focus; logical order; no traps; Esc/Enter/Space/arrows behave.
- [ ] Screen reader: names, roles, states, headings, landmarks, errors, live announcements, dialog focus.
- [ ] Touch targets ≥24×24 (aim 44–48); drag/multipoint gestures have single-pointer alternatives.
- [ ] Text scaling 200% and reflow at 320 px; no clipping/overlap/loss.
- [ ] Reduced motion honored; captions/transcripts/alt text present; no autoplay audio/video; no >3 flashes/s.

### Platform fit
- [ ] Native patterns/components used (tab bar/nav bar, NavigationView, Material components, web semantics).
- [ ] Platform-specific behavior handled (iPhone Duo postures, iPad multitasking, Mac menu bar/shortcuts, Android predictive back/insets, Windows keyboard/focus/materials, Web history/URLs).
- [ ] Permissions requested in context with pre-explanation; denial handled.

### AI (if applicable)
- [ ] AI use justified; interaction model deliberate; AI labeled where needed.
- [ ] Control: edit/stop/regenerate/accept/reject/undo; no auto-overwrite; sources/citations shown.
- [ ] Failures/refusals/limits have recovery; feedback/report path exists.
- [ ] Consequential/agentic actions confirmed, permission-scoped, logged, cancelable.
- [ ] Privacy: data minimization, memory controls, consent, enterprise controls.

### Quality
- [ ] Performance: no jank, blocking spinners, or layout shift; images optimized; interactions responsive.
- [ ] Dark mode/high contrast verified; tokens used; no hardcoded colors.
- [ ] No dark patterns; copy/settings honest; consent equal-weight.
- [ ] Long content, edge cases, small/large devices tested.

---

## 2. Accessibility release gate (WCAG 2.2 AA quick check)

### Perceivable
- [ ] **1.1.1** Informative images/icons/controls have text alternatives; decorative images hidden.
- [ ] **1.2.2 / 1.2.4** Captions for prerecorded/live media; **1.2.3 / 1.2.5** audio description/media alternative where needed.
- [ ] **1.3.1** Structure/relationships exposed semantically (headings, lists, tables, labels, landmarks).
- [ ] **1.3.4** Orientation not restricted unless essential.
- [ ] **1.3.5** Input purpose autocomplete tokens used for user data.
- [ ] **1.4.1** Color is not the only means of conveying information.
- [ ] **1.4.3** Contrast: 4.5:1 normal text; 3:1 large text.
- [ ] **1.4.4 / 1.4.10** 200% resize and 320 px reflow without loss or 2D scrolling.
- [ ] **1.4.11** 3:1 non-text contrast for UI components, states, focus, meaningful graphics.
- [ ] **1.4.12** Text spacing overrides don't break layout.
- [ ] **1.4.13** Hover/focus content is dismissible, hoverable, persistent.
- [ ] **1.4.2** Audio auto-playing >3 s has pause/stop/volume control.

### Operable
- [ ] **2.1.1 / 2.1.2** All functionality keyboard operable; no keyboard trap.
- [ ] **2.1.4** Single-character shortcuts can be disabled/remapped/focus-only.
- [ ] **2.2.1 / 2.2.6** Time limits adjustable; inactivity timeout warned and data preserved.
- [ ] **2.2.2** Moving/blinking/auto-updating content >5 s can be paused/stopped/hidden.
- [ ] **2.3.1** No flashing more than 3 times per second.
- [ ] **2.4.3** Logical focus order.
- [ ] **2.4.4** Link purpose clear from text/context.
- [ ] **2.4.6** Descriptive headings and labels.
- [ ] **2.4.7 / 2.4.11** Visible focus; focus not entirely obscured by author content.
- [ ] **2.5.1** Multipoint/path gestures have single-pointer alternatives.
- [ ] **2.5.3** Visible label text is part of the accessible name.
- [ ] **2.5.7** Dragging has a single-pointer alternative.
- [ ] **2.5.8** Pointer targets ≥24×24 CSS px (or sufficient spacing/equivalent).

### Understandable
- [ ] **3.1.1 / 3.1.2** Page and part language set.
- [ ] **3.2.3 / 3.2.4** Consistent navigation and identification.
- [ ] **3.2.6** Help mechanisms in consistent relative order.
- [ ] **3.3.1 / 3.3.2** Errors identified in text; labels/instructions provided.
- [ ] **3.3.3 / 3.3.4** Error suggestions provided; legal/financial/data submissions reversible/checked/confirmed.
- [ ] **3.3.7** No redundant re-entry of previously provided information.
- [ ] **3.3.8** No unavoidable cognitive test for authentication; paste/password managers work.

### Robust
- [ ] **4.1.2** Name, role, state/value exposed and updated for all UI components.
- [ ] **4.1.3** Status messages announced without moving focus.

### Evidence
- [ ] Keyboard-only pass completed.
- [ ] Screen reader pass (desktop + mobile) completed.
- [ ] 200%/400% zoom + text spacing + large text checked.
- [ ] Contrast + high contrast/forced-colors + grayscale checked.
- [ ] Reduced motion + pause/stop + captions checked.
- [ ] Automated scan clean (axe/Lighthouse/Accessibility Insights); manual/user testing with disabled participants completed.

---

## 3. Forms checklist

- [ ] Single column on mobile; logical grouped sections; progress indicator for multi-step.
- [ ] Persistent labels above fields; required/optional indicated in text; instructions/format examples before input.
- [ ] Correct `type`, `inputmode`, `autocomplete` tokens; appropriate field widths.
- [ ] Validation on blur/submit; specific inline errors + error summary; focus first invalid; data preserved; no clearing.
- [ ] Paste allowed; password managers/passkeys/autofill/OTP autofill work; show-password available.
- [ ] No redundant entry; drafts/autosave; warn before leaving dirty form; review/confirm for payments/legal/irreversible.
- [ ] Submit prevents double-submit with visible progress; errors restore state; success is specific and clear.
- [ ] Accessible: `fieldset/legend`, `aria-describedby`/`aria-invalid`, focus management, target sizes.

---

## 4. Navigation, search & IA checklist

- [ ] IA reflects user mental models and vocabulary; labels clear; ≤3 levels on mobile unless justified.
- [ ] Top-level destinations limited (2–5 mobile; rail/sidebar for more); selected state visible and programmatic.
- [ ] Back/system back/history works; state preserved; deep links open correctly; 404/not-found handled.
- [ ] Search discoverable on content-heavy products; suggestions; no-results recovery; filters preserved.
- [ ] Settings grouped by intent, explained plainly; advanced options progressive; reset/destructive safe.
- [ ] Onboarding skippable, just-in-time, non-blocking; permissions asked in context.

---

## 5. AI feature checklist (condensed; details in `ai-ux.md`)

- [ ] Real user problem; interaction model chosen deliberately; in-context entry; onboarding/examples.
- [ ] Disclosure of AI nature, limits, data use; labeling where needed.
- [ ] Control: edit prompt, stop, regenerate, accept/reject, copy/insert, undo; no auto-overwrite.
- [ ] Streaming/loading; failure modes (network, refusal, rate limit, timeout, insufficient context) each have recovery.
- [ ] Sources/citations; honest uncertainty; output editable and structured; formatting sanitized.
- [ ] Agentic: plan preview, least privilege, confirmation for consequential/irreversible actions, audit log, cancel/rollback, human handoff.
- [ ] Privacy: memory view/edit/delete/off, temporary chat, data minimization, consent, enterprise controls.
- [ ] Safety: guardrails, bias/harm testing, age-appropriate, high-stakes handling, abuse reporting.
- [ ] Feedback (thumbs + reason + report/correction) acted on; offline evals + online metrics + monitoring.
- [ ] Accessibility: keyboard, final-result announcements, alt text, reduced motion, captions for voice.
- [ ] Cost/latency transparency; behavior-change notices; no dark patterns.
- [ ] Tested with real users (trust calibration, diverse languages/disabilities, red-teaming).

---

## 6. Platform-fit checklists

### Apple (iOS/iPadOS/macOS/watchOS/tvOS/visionOS/games)
- [ ] Native navigation (tab bar / sidebar / menu bar / focus engine / ornaments); standard back.
- [ ] Safe areas, bars, keyboard, Dynamic Island, home indicator, hinge (iPhone Duo) respected.
- [ ] Dynamic Type, VoiceOver, Reduce Motion/Transparency, Increase Contrast, Differentiate Without Color.
- [ ] 44×44 pt targets; semantic/system colors; light/dark verified.
- [ ] Liquid Glass only in functional layer; opaque fallbacks; legible over content.
- [ ] Alerts/action sheets/sheets/popovers used correctly; destructive verbs explicit; discard confirmed.
- [ ] Privacy prompts preceded by explanation; denial handled.
- [ ] iPhone Duo postures, iPad multitasking, Mac windows/menus tested.
- [ ] App icon rules; SF Symbols not used as logo.
- [ ] Generative AI: disclosure, revert/retry, feedback, guardrails.

### Android / Material 3
- [ ] M3 components and hierarchy (one filled/primary button per region; FAB for a single constructive action).
- [ ] 48×48 dp targets; edge-to-edge insets (status/nav bars, cutout, IME) handled; system bar icons legible.
- [ ] Predictive/system back works; state preserved across back, rotation, process death.
- [ ] Window size classes/panes; foldable hinge/posture; multi-window.
- [ ] Font scale 200%; TalkBack names/roles/states/headings; logical focus.
- [ ] Contrast, color-not-alone, high-contrast/color correction.
- [ ] Dynamic color + brand fallback; surface roles/dark theme.
- [ ] "Remove animations" respected; no blocking/looping motion.
- [ ] Permissions in context; Photo Picker; notification channels in context.
- [ ] Wear OS / TV / XR / Auto specifics where applicable.
- [ ] M3 Expressive used purposefully; accessibility and performance verified.

### Microsoft / Fluent 2 / Windows 11
- [ ] Windows 11 principles: effortless, calm, personal, familiar, complete + coherent.
- [ ] Fluent tokens for color/type/radius/spacing/shadow/motion; no raw values.
- [ ] Light/dark/high contrast; accent color; contrast verified.
- [ ] Mica on window base, Acrylic on transient surfaces, solid fallbacks; legible over materials.
- [ ] Keyboard-only pass: focus visuals, Esc/Enter/arrows/F6/access keys, shortcuts discoverable.
- [ ] Narrator/UI Automation names/roles/states/help/live announcements; accessible errors.
- [ ] Resizing, snap, multi-monitor, DPI scaling, text scaling, RTL/bidi handled.
- [ ] ContentDialog safe default + explicit verb + focus return; InfoBar/TeachingTip/Toast appropriately.
- [ ] NavigationView/title bar/back behavior consistent; state restored.
- [ ] "Show animations" respected; Fluent React FluentProvider/theme/slots/a11y preserved.
- [ ] Copilot/AI patterns: disclosure, control, graceful failure, feedback.

### Web
- [ ] Landmarks/headings/h1/page title/lang/dir/skip link.
- [ ] Real `<button>` for actions, `<a href>` for navigation.
- [ ] Keyboard pass with `:focus-visible`; no traps; focus not obscured; dialogs manage focus.
- [ ] Screen reader pass: names/roles/states/errors/live regions; APG behavior for custom widgets.
- [ ] Zoom 200%, reflow 320 px, text spacing, long translations.
- [ ] Contrast, forced-colors/high contrast, color-not-alone.
- [ ] `prefers-reduced-motion`; no autoplay audio/video; pausable motion.
- [ ] Forms: labels, autocomplete, inline errors, focus first error, paste allowed, passkeys.
- [ ] Touch targets, hover-only content alternatives, safe areas/dvh.
- [ ] Performance LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 (p75); loading/error/offline states.
- [ ] i18n: ICU, RTL, Intl formats, no fixed-width text containers.
- [ ] SPA: URLs/back/refresh/deep links; focus + title updated on route change.
- [ ] Privacy prompts in context; consent equal-weight; no dark patterns.
- [ ] PWA (if applicable): manifest/icons, offline state, update flow.
- [ ] Automated axe/Lighthouse clean + manual testing done.

---

## 7. Component spec template

```markdown
# <Component name> — <Platform>

**Status / owner / version:** …
**Purpose:** what problem it solves; **When to use / When not to use:** …

## Anatomy
- <root/container, slots, icon, label, helper/error text, actions>

## Variants & sizes
- <variant list with usage rules; sizes/density>

## States
default | hover | focus-visible | pressed | selected | disabled | read-only | loading | error

## Specs & tokens
- spacing / height / width / radius / color roles / typography / elevation / icons / motion tokens

## Behavior & interaction
- click/tap, long-press, hover, focus, async/loading, validation timing, responsive behavior, RTL

## Keyboard
- keys, roving tabindex/focus order, shortcuts, Esc/Enter/Space

## Screen reader
- role, accessible name, state/value, descriptions, announcements, focus management

## Content
- label rules, default copy, character limits, localization notes, error/empty examples

## Accessibility requirements
- contrast, targets, reduced motion, text scaling, forced colors, test notes

## Do / Don't
- ✅ …   🚫 …

## Code
- import + minimal example; props/slots summary

## Related / Changelog
```

---

## 8. Screen / flow spec template

```markdown
# <Flow / Screen name>

**Platform(s) / surface(s) / assumptions:** …
**User goal:** …  **Success metric:** …
**Entry points:** …

## Layout hierarchy (top → bottom)
1. <primary focus>  2. …  **Primary action:** …  **Secondary actions:** …

## Components & tokens
- <component> — <tokens/variant/size>

## States matrix
| State | Behavior / UI |
|---|---|
| Default / Loading / Empty (first-use, cleared, no-results, filtered, error) / Error / Offline / Permission denied / Long text / 200% text | |

## Copy
| Context | Final copy | Notes |
|---|---|---|

## Interaction & navigation
- back/cancel/exit, deep links, state preservation, destructive handling

## Accessibility
- semantics, focus order, labels/announcements, targets, contrast, motion, scaling

## Motion & transitions
- tokens, reduced-motion fallback

## Edge cases / assumptions / open questions
- …

## QA
- checklist results / blockers
```

---

## 9. Design handoff checklist

- [ ] Specs use tokens/components (no raw hex/px; redlines only where needed).
- [ ] All states, breakpoints, content lengths/localization, error/empty/loading included.
- [ ] Accessibility annotations: focus order, names/roles, announcements, targets, contrast, motion.
- [ ] Motion specs: duration/easing + reduced-motion alternative.
- [ ] Assets exported (icons, illustrations, images; formats, dark variants, sizes).
- [ ] Final copy (no lorem ipsum), character limits, localization notes.
- [ ] Links to design files, prototypes, acceptance criteria.

---

## 10. Agent self-check (when this skill is used)

- [ ] Platform reference consulted before platform-specific claims.
- [ ] Non-obvious rules cited (HIG / M3 / Fluent / WCAG SC / NN/g).
- [ ] Assumptions and unknowns stated.
- [ ] Accessibility and state coverage included in every deliverable.
- [ ] No invented specs or features; freshness caveats where relevant.
