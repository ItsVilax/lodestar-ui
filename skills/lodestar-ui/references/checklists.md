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
- [ ] Non-obvious rules cited (HIG / M3 / Fluent / WCAG SC / NN/g / research / tool docs) with checked dates.
- [ ] Sourced rules separated from authored *Synthesis*.
- [ ] Assumptions and unknowns stated.
- [ ] Accessibility and state coverage included in every deliverable.
- [ ] Implementation/review claims backed by evidence (tool run, screenshot, test) or explicitly marked unverified.
- [ ] No invented specs, features, benchmarks or protocol statuses; freshness caveats where relevant.
- [ ] For generated UI: context pack used; anti-slop red flags (`production-craft.md` §5) checked; production gate §19 run; context/direction summary included.

---

## 11. Agentic & agent-facing checklist (details in `agentic-and-agent-facing.md`)

- [ ] Agent use case justified; autonomy level (suggest → draft → act with approval → autonomous) chosen; per-tool/domain settings.
- [ ] Policy decision made: should agents access this product, under what terms/permissions? Opt-outs legitimate.
- [ ] Plan/scope preview, least privilege, contextual confirmations for consequential actions, receipts/audit, cancel/stop/undo, human escalation.
- [ ] Prompt-injection defenses; untrusted content never treated as instructions; secrets not exposed.
- [ ] Semantic HTML/native controls, names/roles/states, labels (no icon-only/ambiguous links), predictable navigation/forms, structure matches visual grouping.
- [ ] Machine-readable states/errors; stable URLs; structured data; documented scoped API/MCP; explicit bot policy and accessible bot defenses.
- [ ] Agent tasks tested (success, recovery, token/cost) alongside human usability and assistive-tech tests.
- [ ] EU AI Act Art. 50 / applicable transparency duties verified live.

---

## 12. Offline & resilience checklist (details in `offline-and-resilience.md`)

- [ ] States defined: online, slow/flaky, offline, reconnecting, stale data, update available, sync pending, conflict, failed.
- [ ] State + remaining capabilities communicated; "device disconnected" vs "service/network down" distinguished; plain action-based copy.
- [ ] Light data works offline by default; heavy data has findable save-for-offline with size/cost; offline library visible; storage/eviction explained.
- [ ] Queued changes preserved; sync status visible; conflicts explained with non-destructive resolution; nothing silently lost.
- [ ] No blocking modal spinners; skeleton/progress feedback; content stays browsable.
- [ ] Multiple cues (label + icon + color); screen-reader announcements for state changes.
- [ ] Low-bandwidth/low-end/slow-CPU paths tested; low-quality options; data-saving respected.

---

## 13. Data-dense UI checklist (details in `data-dense-ui.md`)

- [ ] Container matches task (table vs cards vs detail); density mode appropriate and optionally adjustable.
- [ ] Sort, selection (incl. indeterminate select-all), bulk action bar with count/scope, destructive confirm/undo, row menus, pagination/load-more/virtualization chosen deliberately.
- [ ] Filters visible/removable with chips, clear-all, result counts; filter/sort/page preserved in URL/back; empty/no-results/error distinguished.
- [ ] Long content, 200% text, RTL, locale formats, permission-limited views handled.
- [ ] Real table/grid semantics + APG keyboard model; live announcements for sort/selection/loading/counts; targets adequate.
- [ ] Charts answer a decision; correct type; accessible palette + non-color cues; title/timeframe/units/source; text/table alternative; empty/loading/partial/error/stale states.
- [ ] Performance at scale verified; export scope explicit; async progress/notification.

---

## 14. Commerce, subscriptions & notifications checklist (details in `commerce-and-subscriptions.md`, `notifications-and-messaging.md`)

### Checkout & payments
- [ ] Total cost early (shipping/taxes/fees); guest checkout; cart preserved across errors/steps/devices; single-column mobile flow; persistent labels; autofill tokens.
- [ ] Wallet buttons follow platform HIG; 3DS/SCA/auth steps explained, cancellable, retry-safe; payment failures explained without blame.
- [ ] Errors inline + summary, focus first invalid, data preserved; double-submit prevented; confirmation/receipt clear.
- [ ] Accessibility (WCAG 3.3.4 for financial data, targets, passkeys/password managers); no dark patterns (FTC/BEUC/OECD categories).

### Subscriptions & unsubscribe
- [ ] Price per billing period, renewal date, trial terms, cancellation policy clear before opt-in; consent unbundled/explicit.
- [ ] Cancel/unsubscribe as easy as sign-up; visible one-click "Unsubscribe"; no login wall, feedback gate, shaming, pre-checked stay, resubscribe push, extra email; immediate or short-delay removal.
- [ ] Optional feedback after completion; per-channel controls; marketing vs transactional consent separated.

### Notifications
- [ ] Channel chosen by urgency/expectation (SMS critical/time-sensitive; push non-urgent return-to-app; email detail/in-app history); local/cultural norms considered.
- [ ] Headline states purpose, key facts front-loaded, deep link to exact destination, concise/localized.
- [ ] Permission requested in context with value explanation; denial fallback; no nagging.
- [ ] Platform channel/category rules; frequency caps/quiet hours/digests; transactional vs marketing separated; analytics monitored.

---

## 15. Identity, security, privacy & trust-and-safety checklist (details in `identity-security-and-trust.md`)

- [ ] Passkeys first-class and explained; recovery without lockout; password managers/paste allowed; no arbitrary composition rules; throttling and breach checks.
- [ ] OAuth/third-party sign-in follows RFC 9700; consent screen shows scope/data clearly.
- [ ] Sessions/devices list, revoke, new sign-in notice, step-up re-auth for sensitive actions.
- [ ] Account deletion/data export findable, explained, confirmed; no obstruction.
- [ ] Permissions requested in context with value explanation; denial fallback; consent equal-weight, granular, withdrawable.
- [ ] Safety by Design: provider responsibility, user empowerment, transparency/accountability addressed.
- [ ] Report/block/mute/appeal flows reachable, low-friction, specific categories, status communicated, consequences explained, reporter not exposed.
- [ ] Minors: age-appropriate defaults, data-minimal age assurance where required, parental tools; crisis resources localized/current.
- [ ] Fraud/scam warnings specific; sensitive data masked; privacy notice plain-language; legal claims linked and dated.

---

## 16. Global design & input checklist (details in `global-and-input.md`)

- [ ] No fixed-size text containers; 30–40% expansion and pseudo-locale tested; longest locales verified.
- [ ] Locale APIs for dates/numbers/currency/plurals; ICU messages; no sentence concatenation; names/addresses/phones flexible.
- [ ] Fonts cover scripts with fallbacks; CJK line-height comfortable; no tofu.
- [ ] RTL: `dir` + logical CSS, mirrored directional icons, non-mirrored logos/media/numbers, bidi isolation for mixed text; tested in Arabic/Hebrew.
- [ ] Fields: persistent labels, correct `type`/`inputmode`/`autocomplete`; paste/password managers/OTP autofill work; IME composition not broken.
- [ ] Validation on blur/submit; error summary + inline text, focus first invalid, input preserved; plain-language errors.
- [ ] Complex inputs (date/phone/address/password/CAPTCHA) accessible and locale-aware; drag has alternatives; drafts preserved; no redundant entry (WCAG 3.3.7).

---

## 17. Haptics, sound, voice & surfaces checklist (details in `haptics-sound-and-voice.md`, `surfaces-xr-auto-foldables.md`)

- [ ] Every haptic/sound cue has a visual/accessible equivalent; UI works with all feedback off; system/user settings honored.
- [ ] Haptics short, consistent, semantic, importance/frequency-scaled; platform constants prioritized; fallback for devices without rich haptics; no buzzy one-shots for UI.
- [ ] Sounds purposeful, non-looping, mute/DND-aware, not startling; captions/transcripts for spoken content.
- [ ] Voice: multimodal, short turns, discoverable suggestions, confirm consequential actions, repair ASR errors, barge-in/stop, privacy controls, inclusive speech.
- [ ] XR: comfort/ergonomics (FOV, distance, posture, motion sickness, stable frame rate); multimodal input + visible hover/focus; accessibility; least immersion that works; opaque vs additive display colors.
- [ ] Car: template-compliant, glanceable, voice-first, minimal text, no distracting interaction while moving, night mode, connection loss handled.
- [ ] Foldables: postures/hinge, resize/multi-window, state restoration, adaptive panes, insets; tested across fold/unfold transitions.

---

## 18. Verification & AI evaluation checklist (details in `verification-and-ai-evaluation.md`)

- [ ] Test matrix set: surfaces/viewports, themes (light/dark/HC), 200% text/zoom, long/RTL locales, inputs, states.
- [ ] Automated: axe-core, Playwright/Storybook a11y, Accessibility Inspector audits, visual regression, token/style linting — results recorded.
- [ ] Manual: keyboard, screen reader, zoom/reflow, contrast over rendered pixels, motion/reduced motion, forms, content, performance (p75 CWV).
- [ ] Findings: observed facts separated from inferences; rule/source cited; severity assigned; unverified items marked.
- [ ] AI-generated UI: task fit, design-system compliance, accessibility, state coverage, content truthfulness, robustness, human calibration of judges; full criteria re-run after changes.
- [ ] Benchmarks treated as fidelity/quality proxies, not proof of usability; freshness/fact claims verified live or labeled.

---

## 19. Production-grade AI design gate (anti-slop; details in `production-craft.md`)

### Context & direction
- [ ] Context pack read/built before generation: organizing idea, product-specific design principles, tokens + rationale (DESIGN.md-style), real content/data, research synthesis, interaction standards, glossary, user/world models (NN/g 2026; Google Labs DESIGN.md); templates and mandatory sequence in `generation-playbook.md` §1–§5.
- [ ] Token validation: `primary` + typography tokens present; references resolve; component foreground/background pairs ≥4.5:1; large text/UI ≥3:1 (DESIGN.md lint rules; WCAG 2.2).
- [ ] One intentional direction + precise visual vocabulary/references; not vague "simple/clean/modern", not a pasted template, not an imitated brand (NN/g 2024–2026).
- [ ] Brand expressed through color/type/imagery/motion, integrated not pasted; recognizable without the logo (Apple HIG Branding; IBM Design Language 2026).

### Content, structure & hierarchy
- [ ] Real content/data; no lorem ipsum, generic placeholder copy, fake metrics/logos/testimonials, or obvious AI copy/graphics that distract from the core value (NN/g 2025–2026).
- [ ] Primary task/focus matches prominence; hierarchy matches content priority; one primary action per view/region; ≤3 type sizes; 30–50% scale difference for the key element (NN/g 2020–2025).
- [ ] Related info grouped; flow logical general → specific; no wrong pattern from ambiguous nouns; no clutter, duplicate/repeated blocks, prominent low-density containers, or single-number cards (NN/g 2025).
- [ ] Grid/alignment/key lines; spacing tokens; whitespace groups content and lets the eye rest; no crowded page (Carbon; NN/g 2023–2025).
- [ ] Typography: disciplined family/weights; neutral running text; comfortable leading/line length; no excess styles (NN/g 2023–2025; Carbon).
- [ ] Color: restrained palette, neutral-dominant + purposeful accent, consistent roles/states, contrast verified on rendered pixels; gradients/shadows/glass follow NN/g/Carbon rules (NN/g 2023–2026; Carbon; WCAG).
- [ ] Imagery: purposeful, direct, inclusive, cropped intentionally, dark variants; AI images reviewed for purpose/representation/authenticity/errors/context/provenance and labeled where required (NN/g 2023–2026).
- [ ] Motion: productive vs expressive; purposeful/responsive/meticulous/unobtrusive; duration/easing tokens; reduced-motion/static alternative; no blocking/looping/flashing (Carbon; WCAG 2.2.2/2.3.1).
- [ ] Platform/native patterns & component system only; all states; accessibility; responsive/locale; performance; no dark patterns (see §1–§2, §6).

### Verification
- [ ] Self-critique against context + anti-slop red flags; fix; re-run full criteria after any change (NN/g 2026).
- [ ] Inspect rendered artifact/screenshots + DOM/tools; record evidence, separate facts/inferences, severity (`verification-and-ai-evaluation.md`).
- [ ] Visual/brand perception tested with users when risk warrants: 5-second, first-click, preference (detectable differences, limited elements changed, counterbalanced), open/closed word choice, 3–5 trait ratings; behavioral eyetracking/A-B as appropriate (NN/g 2024).
- [ ] Prototype clearly framed as draft; no "polished mockup = validated design" claims; AI judges calibrated on human labels; multiple representative inputs/repeated runs/confidence intervals, not one output; no unverified claims (NN/g 2025–2026).
- [ ] Anti-slop red flags all clear (`production-craft.md` §5); anchored generation rubric passed without blockers (`generation-playbook.md` §6–§9).

---

## 20. Marketing & public pages checklist (details in `marketing-and-public-pages.md`)

- [ ] Purpose/audience/primary task clear above the fold; real content/examples/product visuals; no generic AI copy or fake proof.
- [ ] Trust: real identity, pricing/terms, contact channels, policies, reviews; social proof genuine.
- [ ] Hero text contrast over rendered image/scrim; carousel only if necessary with pause/controls/no essential info only in later slides.
- [ ] Comparison/pricing tables honest/complete/scannable/mobile-accessible; total cost/renewal/cancellation up front.
- [ ] FAQ/about/contact answer real questions; states (loading/empty/error/404/offline); WCAG AA + localization + performance; intentional non-template direction.

## 21. Page archetype checklist (details in `page-archetypes.md`)

- [ ] Archetype + rationale + filled page blueprint; primary task/action one; hierarchy matches content priority.
- [ ] Archetype-specific blocks: auth (passkeys/recovery/errors/preserve input), onboarding (time-to-value/skippable/JIT), settings (grouped, consistent apply, explanations), dashboard (decision metrics/no vanity cards, empty vs populated, stale/partial), search (counts/no-results recovery), list-detail (scroll/filter/deep-link preservation), errors (blame-free recovery).
- [ ] All states reachable in artifact; back/deep links/scroll/focus preserved; responsive compact↔expanded; safe areas.
- [ ] Accessibility + no dark patterns + performance verified.

## 22. Brand, type, color, imagery, motion checklist (details in `brand-and-art-direction.md`, `typography-craft.md`, `color-and-theming.md`, `iconography-and-imagery.md`, `motion-and-states.md`)

- [ ] Brand: positioning/principles/organizing idea; logo lockups/clear space/misuse; distinctive assets; art-direction brief; passes "logo-covered" test; no copied brand.
- [ ] Typography: semantic roles ≤3 visible sizes; licensed/subset fonts + fallbacks; micro-typography; numerals/OpenType; 200% text; script/RTL; no images of text.
- [ ] Color: perceptual tonal ramps + roles; neutral-dominant accent; state layers; rendered-pixel contrast; dark/HC/forced-colors; colorblind-safe data viz; no color-only meaning.
- [ ] Icons/imagery: one family/grid/stroke; recognizability/interpretation tested; named icon-only controls; purposeful/inclusive imagery; licensed/provenance; AI images audited/labeled; responsive/dark variants.
- [ ] Motion/states: purpose test; productive vs expressive; transition pattern matches relationship; button states + focus visible/programmatically exposed; skeleton/loading choice; reduced motion; no autoplay/scroll-jack.

## 23. Power-user & complex components checklist (details in `power-user-patterns.md`, `complex-components.md`)

- [ ] Keyboard-only walk of core tasks; shortcuts follow conventions, discoverable/remappable, no AT conflicts; command palette (if any) isn't sole path.
- [ ] Menus/context menus/toolbars keyboard + APG/platform behavior; destructive separated; context menus have visible alternative.
- [ ] Inline edit, multi-select (scope + bulk bar), drag/drop (non-drag alternative WCAG 2.5.7 + announce), panes (keyboard resize/separator semantics), tabs (APG), undo/redo, optimistic rollback.
- [ ] Complex components: native/APG complete; combobox/date picker/file upload/rich editor/grid/tree/slider/color picker/calendar/toast/tooltip/coach marks all have states + keyboard/AT + responsive/content rules.

## 24. Design engineering checklist (details in `design-engineering.md`)

- [ ] Layout Grid/Flex/container queries/logical properties; 320 px reflow + 200% text; safe areas/dvh; state/focus/scroll preserved.
- [ ] LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 (p75); hero not lazy-loaded; dimensions reserved; fonts licensed/subset/preload/fallback-metrics; third parties controlled.
- [ ] SPA: URLs, titles, route focus/announcement, back/forward, scroll restoration, error boundaries, no theme flash; dialogs inert/focus return; forms autofill/IME/paste.
- [ ] Advanced CSS/View Transitions/scroll-driven are progressive; reduced motion; native parity (Dynamic Type, semantics, insets, HC/dynamic color).

## 25. E-commerce discovery & docs/email checklist (details in `ecommerce-product-discovery.md`, `documentation-and-devtools-ux.md`, `notifications-and-messaging.md` §7)

- [ ] E-commerce: homepage/category path to products; PLP cards/filters/facets/URL state/mobile filter sheet; search suggestions/no-results; PDP media + buy box first (no main-section horizontal tabs), variants as buttons/swatches, size guide, in-scale images, real reviews incl. negative, shipping/returns linked from main content; no dark patterns; Baymard/WCAG checks.
- [ ] Docs/DevTools: Diátaxis modes separated; task/API/changelog anatomy; copyable tested code; CLI streams/exit codes/errors/no-color/progress; IDE extension uses host tokens/commands/notifications/keyboard/AT; versioning/migration/search.
- [ ] Email: sender/subject/preheader, one goal/CTA, responsive single-column, alt text/plain-text alternative, dark-mode/client/screen-reader tested, easy unsubscribe/preferences, no image-only or dark-pattern design.
