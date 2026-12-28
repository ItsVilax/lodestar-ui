# Accessibility — Universal Working Reference

Sources: [WCAG 2.2](https://www.w3.org/TR/WCAG22/) (W3C Recommendation, Dec 2024), [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/), [COGA](https://www.w3.org/TR/coga-usable/), platform accessibility documentation. Checked December 2026.

**Default target: WCAG 2.2 Level AA on every platform.** AAA where practical for high-impact content. Accessibility is part of design, content, and code — not a late audit.

---

## 1. Mental model

- **POUR**: **P**erceivable, **O**perable, **U**nderstandable, **R**obust.
- **Disability types**: visual (blindness, low vision, color vision deficiency), hearing (deaf/hard of hearing), motor, cognitive/learning, speech, neurological, vestibular, photosensitive.
- **Microsoft inclusive model**: permanent, temporary, and situational disabilities (e.g., one arm / arm injury / holding a baby). Designing for the edges benefits everyone (curb-cut effect).
- Levels: **A** (minimum), **AA** (legal/professional baseline), **AAA** (enhanced). WCAG 2.2 is backward compatible with 2.0/2.1.

---

## 2. New in WCAG 2.2

| SC | Level | Requirement (design-relevant summary) |
|---|---|---|
| **2.4.11 Focus Not Obscured (Minimum)** | AA | When a component receives keyboard focus, it is not **entirely** hidden by author-created content (sticky headers, banners, overlays, chat widgets). |
| **2.4.12 Focus Not Obscured (Enhanced)** | AAA | Focused component is **not partially** hidden either. |
| **2.4.13 Focus Appearance** | AAA | Focus indicator meets minimum area and contrast (e.g., at least a 2 CSS px thick perimeter and ≥3:1 contrast change between focused/unfocused states). |
| **2.5.7 Dragging Movements** | AA | Any functionality using dragging has a **single-pointer alternative** (tap/click/buttons) unless dragging is essential. |
| **2.5.8 Target Size (Minimum)** | AA | Pointer targets are at least **24×24 CSS px**, or have sufficient spacing / equivalent target on the page / inline exception / essential exception. |
| **3.2.6 Consistent Help** | A | Help mechanisms (chat, phone, email, self-help) appear in the **same relative order** on pages where they appear. |
| **3.3.7 Redundant Entry** | A | Information previously entered in the same process is auto-populated or available to select — don't make users re-enter it. |
| **3.3.8 Accessible Authentication (Minimum)** | AA | No cognitive function test (puzzle, memorization, transcription) for login unless an alternative, assistance, or mechanism exists; allow paste and password managers/passkeys. |
| **3.3.9 Accessible Authentication (Enhanced)** | AAA | No cognitive function test at all (object recognition and user-provided content exceptions remain). |

Also: **4.1.1 Parsing is obsolete/removed** in 2.2.

---

## 3. Key criteria & thresholds (designer's cut)

Always consult the full spec/quick reference for exact normative text.

### Perceivable
- **1.1.1 Non-text Content (A)** — informative images need meaningful text alternatives; decorative images are hidden (`alt=""`); icon buttons need accessible names; media needs captions/transcripts.
- **1.2.2 Captions (Prerecorded) (A)**, **1.2.3 Audio Description or Media Alternative (A)**, **1.2.4 Captions (Live) (AA)**, **1.2.5 Audio Description (Prerecorded) (AA)**.
- **1.3.1 Info and Relationships (A)** — structure/semantics express relationships (headings, lists, tables, labels, landmarks).
- **1.3.4 Orientation (AA)** — don't restrict to portrait/landscape unless essential.
- **1.3.5 Identify Input Purpose (AA)** — use autocomplete tokens for user information fields.
- **1.4.1 Use of Color (A)** — color is never the only visual means of conveying information, indicating an action, prompting a response, or distinguishing an element.
- **1.4.3 Contrast (Minimum) (AA)** — **4.5:1** normal text; **3:1** large text (≥18 pt / 24 px regular, or ≥14 pt / ~18.66 px bold).
- **1.4.4 Resize Text (AA)** — text resizable to **200%** without loss of content/functionality (captions/images of text exempt).
- **1.4.10 Reflow (AA)** — content reflows to **320 CSS px** width (equivalent to 400% zoom at 1280 px) without two-dimensional scrolling, except content requiring 2D layout (maps, data tables, certain games).
- **1.4.11 Non-text Contrast (AA)** — **3:1** for UI components (boundaries, states, focus indicators) and graphical objects required to understand content.
- **1.4.12 Text Spacing (AA)** — no loss with line-height 1.5×, paragraph spacing 2×, letter-spacing 0.12em, word-spacing 0.16em.
- **1.4.13 Content on Hover or Focus (AA)** — additional content on hover/focus is dismissible (Esc), hoverable, and persistent.
- **AAA highlights**: 1.4.6 Contrast (Enhanced) 7:1 (4.5:1 large); 1.4.8 Visual Presentation (line length/width, justification, spacing).

### Operable
- **2.1.1 Keyboard (A)** — all functionality operable through a keyboard interface (except paths that require input depending on the path of movement).
- **2.1.2 No Keyboard Trap (A)** — keyboard focus can always move away (standard exit: Esc, Tab).
- **2.1.4 Character Key Shortcuts (A)** — single-character shortcuts can be turned off, remapped, or are active only on focus.
- **2.2.1 Timing Adjustable (A)** / **2.2.6 Timeouts (AA)** — time limits adjustable/extendable; warn before inactivity timeout and preserve data.
- **2.2.2 Pause, Stop, Hide (A)** — moving/blinking/scrolling/auto-updating content lasting >5 s has pause/stop/hide controls; auto-updating can be paused/stopped/hidden or frequency controlled.
- **2.3.1 Three Flashes or Below Threshold (A)** — nothing flashes more than three times per second (or stays below general/red flash thresholds).
- **2.3.3 Animation from Interactions (AAA)** — non-essential motion triggered by interaction can be disabled.
- **2.4.3 Focus Order (A)** — focusable components receive focus in an order that preserves meaning and operability.
- **2.4.4 Link Purpose (In Context) (A)** — link purpose is clear from text or context; avoid "click here"/"read more".
- **2.4.6 Headings and Labels (AA)** — headings and labels describe topic/purpose.
- **2.4.7 Focus Visible (AA)** — keyboard focus indicator is visible.
- **2.4.11 Focus Not Obscured (Minimum) (AA)** — see §2.
- **2.5.1 Pointer Gestures (A)** — multipoint or path-based gestures have a single-pointer alternative (unless essential).
- **2.5.3 Label in Name (A)** — the accessible name contains the visible label text.
- **2.5.7 Dragging Movements (AA)** / **2.5.8 Target Size (Minimum) (AA)** — see §2.
- **AAA highlights**: 2.2.3 No Timing; 2.2.4 Interruptions; 2.2.5 Re-authenticating; 2.4.8 Location; 2.4.9 Link Purpose (Link Only); 2.4.12; 2.4.13; 2.5.5 Target Size (Enhanced) 44×44; 2.5.6 Concurrent Input Mechanisms.

### Understandable
- **3.1.1 Language of Page (A)** / **3.1.2 Language of Parts (AA)**.
- **3.2.3 Consistent Navigation (AA)** — repeated navigation appears in the same relative order.
- **3.2.4 Consistent Identification (AA)** — components with the same functionality are identified consistently.
- **3.2.5 Change on Request (AAA)** — changes of context occur only on request.
- **3.2.6 Consistent Help (A)** — see §2.
- **3.3.1 Error Identification (A)** — errors are described to the user in text; identify the item in error.
- **3.3.2 Labels or Instructions (A)** — labels/instructions provided when content requires input.
- **3.3.3 Error Suggestion (AA)** — suggest corrections when known.
- **3.3.4 Error Prevention (Legal, Financial, Data) (AA)** — reversible, checked, or confirmed before committing.
- **3.3.7 Redundant Entry (A)** / **3.3.8 Accessible Authentication (Minimum) (AA)** — see §2.
- **AAA highlights**: 3.1.3 Unusual Words; 3.1.4 Abbreviations; 3.1.5 Reading Level; 3.2.5; 3.3.5 Help; 3.3.6 Error Prevention (All); 3.3.9.

### Robust
- **4.1.2 Name, Role, Value (A)** — UI components expose name, role, state/value to assistive technology; states change programmatically.
- **4.1.3 Status Messages (AA)** — status messages are programmatically determinable through role/live region so AT can announce them without receiving focus.

---

## 4. Semantics, ARIA & assistive technology

- **Native HTML/controls first**; add ARIA only when native semantics are insufficient; follow APG patterns.
- **Accessible name computation**: visible text is usually best; `aria-labelledby` > `aria-label` > `title` (weakest). Ensure visible label text is part of the name (2.5.3). Use `aria-describedby` for hints/errors.
- **Landmarks** (`header`, `nav`, `main`, `form`, `aside`, `footer`, `search`), headings in logical order, lists for lists, tables for data.
- **State**: `aria-expanded`, `aria-pressed`, `aria-selected`, `aria-checked`, `aria-current`, `aria-disabled`, `aria-invalid`, `aria-busy`, `aria-sort`, `aria-modal`.
- **Live regions**: `role="status"`/`aria-live="polite"` for confirmations, counts, async results; `role="alert"`/`assertive` only for urgent, time-sensitive errors; keep the live region mounted before changing text; avoid announcing decorative/nonstop updates; don't move focus to status messages.
- **Hidden vs removed**: `hidden`/`display:none` = removed from AT; `aria-hidden="true"` = hidden from AT but still visible (never on focusable elements); `inert` = non-interactive and hidden from AT (great for modal background).
- **Dynamic content**: announcements, focus management, loading states (`aria-busy`), `aria-expanded` on disclosures; don't re-render entire regions and lose focus.
- **Custom widgets**: role + keyboard + states + accessible name + focus management; mimic native expectations; if you can't fully implement APG behavior, use a native control or library (React Aria, Radix, Headless UI, platform controls).
- **Screen reader testing**: VoiceOver (iOS/iPadOS/macOS), TalkBack (Android), Narrator (Windows), NVDA/JAWS (Web on Windows), Orca (Linux); at least one desktop + one mobile pass.

### Keyboard cheat sheet (APG-aligned essentials)
| Widget | Expected keys |
|---|---|
| Button | Enter / Space activates; toggle exposes `aria-pressed`. |
| Link | Enter activates; must be a real link with `href`. |
| Checkbox | Space toggles; mixed state exposed (`aria-checked="mixed"`). |
| Radio group | Tab enters group; arrows move and select; Space selects. |
| Switch | Space / Enter toggles; announces on/off. |
| Accordion / disclosure | Enter / Space toggles; header is a button with `aria-expanded`. |
| Tabs | Tab enters tablist; Left/Right/Home/End move; Enter/Space or automatic activation; Tab moves into panel. |
| Menu button / menu | Enter/Space/ArrowDown opens; Up/Down navigate; type-ahead; Esc closes and returns focus; Tab closes. |
| Combobox / autocomplete | Type to filter; Down opens/moves; Enter selects; Esc closes; Up/Down navigate options; state via `aria-expanded`/`aria-activedescendant`. |
| Dialog | Focus moves inside; Tab cycles; Esc closes; focus returns to trigger; background inert. |
| Slider | Arrows adjust; Home/End min/max; PageUp/PageDown; value exposed via `aria-valuenow/min/max/text`. |
| Listbox | Up/Down; Home/End; type-ahead; Space selects; multi-select patterns per APG. |
| Table / grid | Table: normal Tab/reading order; interactive grid: arrows, Home/End, Ctrl+Home/End, Enter to edit; `aria-sort` on sorted headers. |
| Tooltip | Shows on hover and focus; Esc dismisses; described-by relationship. |
| Tree | Up/Down move; Right expands/enters; Left collapses/parent; Enter activates. |
| Carousel | Controls keyboard reachable; pause/stop; slides labelled; no keyboard trap. |
| Drag & drop | Must have non-drag alternative (buttons/menus/keyboard) — WCAG 2.5.7. |

---

## 5. Domain rules

### Forms & authentication
- Persistent visible labels; required/optional indicated in text, not color alone; instructions before fields; group radios/related inputs.
- Errors: identify the field in text, describe the error, suggest a fix, link programmatically, focus first invalid field or error summary, preserve input.
- Don't block paste in password/OTP/email fields; support password managers, autofill, passkeys/WebAuthn; OTP fields accept autofill.
- Provide show/hide password; allow long passwords and all characters; don't impose arbitrary composition rules; explain format requirements up front.
- Avoid cognitive tests (puzzles, memory) for auth or provide accessible alternatives (3.3.8); no image-only CAPTCHA without audio/alternative.
- Session timeouts: warn, allow extend, preserve data (2.2.6); let users review/confirm before legal/financial/data commitments (3.3.4); don't ask for the same info twice (3.3.7).
- Multi-step forms: show progress, save progress, allow back without data loss.

### Color, contrast & visual
- Contrast: 4.5:1 normal text, 3:1 large text, 3:1 UI components/focus/graphical objects; check text over images/gradients (add scrim/solid backing).
- Don't rely on color alone (links, errors, selected, charts, required fields); add underline/icon/text/pattern.
- Focus indicators: clearly visible (≥3:1 against adjacent colors, thick enough, offset to avoid clipping), never removed.
- Text over images/video: overlay/gradient/solid panel; avoid thin fonts at small sizes; ensure readable at 200% zoom.
- Dark mode/high contrast: semantic tokens; test forced-colors/high contrast modes; system colors for native.
- Data visualization: labels/values, patterns/shapes, text summaries, data tables as alternatives; don't use red/green as sole encoding.

### Motion, animation & media
- Respect reduced-motion settings (CSS `prefers-reduced-motion`, iOS Reduce Motion, Android Remove animations, Windows Show animations off); offer in-app toggle for heavy effects.
- No autoplay audio >3 s without control (1.4.2); no autoplay video with sound; captions for prerecorded/live, audio description, transcripts; accessible media controls.
- Content >5 s moving/blinking/auto-updating: pause/stop/hide; no flashing >3/s; parallax/scroll effects optional.
- Avoid motion-triggered vestibular problems (large zoom/pan, camera shake); provide alternatives (2.3.3 AAA).

### Cognitive accessibility (COGA)
- Plain language: short sentences, common words, one idea per paragraph, expand acronyms, front-load the point.
- Consistency: same labels/positions/behaviors across the product; help in the same place (3.2.6).
- Reduce memory load: keep choices visible, show summaries/recaps, auto-fill previously entered data, allow editing.
- No time pressure where avoidable; warn before timeouts; let users pause/extend; don't auto-advance or auto-submit.
- Error prevention and easy recovery: confirmations, undo, clear instructions, examples, inline help.
- Minimize distractions: no auto-playing media/carousels, no unexpected context changes, no blinking/flashing.
- Support focus and comprehension: chunk content, use headings/lists, generous spacing, readable type (≥16 px web), high contrast.
- Provide human help options and clear next steps; avoid jargon and legalistic language; support translation/plain-language versions where required.

### Touch & motor
- Targets: 24×24 CSS px minimum (AA), 44×44 (AAA); platform baselines: Apple 44 pt, Android 48 dp; spacing to avoid mis-taps.
- Dragging: single-pointer alternative (tap + buttons/menus, move up/down controls, date/text input).
- Multi-point/path gestures: single-pointer alternative (2.5.1); no precision or timing-dependent gestures for essential tasks.
- Adjustable timing; keyboard/D-pad/switch access on desktop/TV; avoid forced simultaneous inputs.
- Allow undo/confirm destructive; don't place destructive near frequent actions.

### Screen reader & content
- Alt text decision tree: decorative → empty alt/hidden; informative → concise description of meaning; functional image/icon-only button → accessible name describing the action; complex image/chart → short alt + long description/data table.
- Write descriptive links and headings; avoid "click here"; mark up headings/lists/tables; use real text not images of text.
- Set page titles and language; announce route/state changes; order content logically in DOM; ensure forms/errors are associated.
- Captions/transcripts for audio/video; audio descriptions for visual-only information.

---

## 6. Platform accessibility features & developer hooks

| Platform | Built-in features users rely on | What you must do |
|---|---|---|
| **Apple** (iOS/iPadOS/macOS/watchOS/tvOS/visionOS) | VoiceOver, Zoom, Dynamic Type/Bold Text/Larger Text, Reduce Motion, Reduce Transparency, Increase Contrast, Differentiate Without Color, Button Shapes, Switch Control, Voice Control, AssistiveTouch, Captions/AD, Sound Recognition, Guided Access | Use semantic system controls; set `accessibilityLabel`/`Hint`/`Value`/traits; `accessibilityAction`s; support Dynamic Type text styles; use asset-catalog colors with high-contrast variants; respect reduced-motion/transparency; test with Accessibility Inspector. |
| **Android** | TalkBack, Switch Access, font size & display size, color correction, high-contrast text, Remove animations, Live Transcribe, Sound Notifications, Voice Access, Lookout | `contentDescription`, semantics/roles/states, headings, `liveRegion`, custom actions, state descriptions; use `sp` for text; 48 dp targets; handle font scale; test with Accessibility Scanner/TalkBack. |
| **Windows** | Narrator, Magnifier, text size, contrast themes/high contrast, color filters, animation effects off, Live Captions, Voice Access, Eye Control | UI Automation properties (`AutomationProperties.Name/HelpText/ItemStatus/LiveSetting`), keyboard access/accelerators, visible focus, high-contrast-safe colors, responsive text scaling, Accessibility Insights. |
| **Web** | OS screen readers + browser zoom/text-only zoom, high contrast/forced colors, reduced motion, captions | WCAG 2.2 AA, semantic HTML/ARIA, focus management, `prefers-reduced-motion`, `forced-colors`, `prefers-contrast`, resizable text/reflow, keyboard. |
| **XR** | VoiceOver/Zoom (visionOS), platform screen readers, captions, seated/stationary modes, reduced motion | Alternative input paths, legible text at distance, static reference frames, captions for spatial audio, comfortable FOV/distance, announce spatial layout. |

---

## 7. Legal & compliance context (not legal advice)

- **WCAG 2.2 AA** is the practical baseline globally; WCAG 2.2 became a W3C Recommendation in 2023 (republished Dec 2024 with errata).
- **EU**: European Accessibility Act (EAA) applies from **28 June 2025** to many consumer products/services; **EN 301 549** is the harmonized standard (check its current WCAG reference); Web Accessibility Directive for public sector websites/apps.
- **US**: ADA (Title II/III; DOJ Title II rule references WCAG 2.1 AA), Section 508 for federal agencies/procurement (check current FAR/ICT standards), CVAA for communications.
- **UK**: Equality Act 2010; Public Sector Bodies Accessibility Regulations for public-sector sites/apps.
- **Canada**: Accessible Canada Act; AODA (Ontario); other provincial rules.
- **Procurement**: expect VPAT/ACR requests and accessibility statements; document conformance level, known exceptions, and feedback contact.
- Verify current requirements with legal/compliance — standards and regulations change.

---

## 8. Testing & process

### Shift-left
- Accessible design tokens/components; accessibility acceptance criteria in every design spec; include people with disabilities in research; review designs for contrast, targets, focus order, alt text, semantics before build.

### Automated (necessary, not sufficient)
- axe-core / axe DevTools, Lighthouse, WAVE, Accessibility Insights for Web/Windows, Pa11y, Storybook a11y addon, Android Accessibility Scanner, Accessibility Inspector (Apple).
- Automated checks catch only a portion of issues; manual and assistive-technology testing are required.

### Manual protocol
1. **Keyboard-only**: unplug/disable mouse/touch; reach and operate every action; check focus order, visible focus, no traps, Esc/close, focus return, shortcut conflicts, skip links, sticky overlays covering focus.
2. **Screen reader**: at least one desktop and one mobile pass (e.g., VoiceOver iOS, TalkBack Android, NVDA Windows); navigate by headings/landmarks/controls; check names/states/errors/dialogs/live announcements/ordering.
3. **Zoom & text**: 200% browser zoom; 400% reflow at 320 px; OS text size / Dynamic Type / Android font scale max; text spacing overrides; long localized strings.
4. **Contrast & color**: automated + manual checks on text, icons, focus rings, disabled/placeholder/error states, charts, text over images; grayscale/colorblind simulation; high contrast/forced-colors.
5. **Motion**: reduced motion on; pause/stop for auto-moving content; no flashes; no autoplay; check animation doesn't block input.
6. **Forms**: keyboard + screen reader error pass; label/instruction/error association; paste/autofill/passkeys; focus first error; data preserved.
7. **Media**: captions accurate and synced; transcripts; audio description; accessible controls.
8. **Touch**: target size/spacing; one-handed reach; drag alternatives; orientation.
9. **Usability testing with disabled participants**: recruit representative users, provide accessible session materials/platforms, compensate fairly, include assistive-technology users from the start.

### Severity & remediation
- Log: location, issue, WCAG SC (or platform guideline), severity (Blocker/High/Medium/Low), user impact, evidence, owner, fix, verification.
- Block release on inaccessibility that prevents core tasks (operable by keyboard/screen reader, contrast, data loss, timeouts).
- Publish an **accessibility statement** (conformance target/level, known limitations, feedback channel) and maintain an ACR/VPAT as needed.

---

## 9. Inclusive design & content

- Design with, not just for, excluded groups; "solve for one, extend to many."
- Use respectful, inclusive language and imagery; avoid ableist metaphors ("blind spot", "crazy", "crippling"); don't assume gender, age, family, ability, or background.
- Provide multiple ways to complete tasks (text + icon + voice + keyboard); allow customization (text size, contrast, motion, density, language).
- Reduce cognitive load and avoid dark patterns, especially for vulnerable users.
- Localize beyond translation: date/time/number/currency formats, names, addresses, RTL, cultural imagery.

---

## 10. Accessibility QA checklist

- [ ] WCAG 2.2 AA criteria systematically checked (use full list/quickref); documented exceptions.
- [ ] Keyboard-only pass works everywhere; focus visible (≥3:1, not obscured); logical order; no traps; Esc/Enter/Space/arrows.
- [ ] Screen reader pass (desktop + mobile): names, roles, states, headings, landmarks, errors, dialogs, live announcements.
- [ ] Contrast: 4.5:1 text, 3:1 large text/UI/focus/graphics; color never sole signifier; disabled/placeholder/error states checked.
- [ ] Zoom/text: 200% resize, 320 px reflow, text-spacing override, Dynamic Type/font scale, long/translated content — no clipping/loss.
- [ ] Touch targets ≥24×24 (aim 44–48); drag/multi-point gestures have single-pointer alternatives; timing adjustable/warned.
- [ ] Motion: reduced motion honored; pause/stop; no flash >3/s; no autoplay audio/video; no blocking motion.
- [ ] Forms: labels/instructions, autocomplete, errors identified + suggested + associated, focus first error, paste/autofill/passkeys allowed, no redundant entry.
- [ ] Media: captions/transcripts/audio description accurate; accessible controls.
- [ ] Semantics: native controls first; ARIA states correct; `aria-hidden` not on focusable; live regions used appropriately.
- [ ] Help appears consistently (3.2.6); authentication has no unavoidable cognitive test (3.3.8).
- [ ] High contrast/forced colors/dark mode verified; system accessibility settings respected (Apple/Android/Windows).
- [ ] Accessibility statement/ACR updated; feedback channel works.
- [ ] Automated scan clean + manual and user testing with disabled participants completed.
