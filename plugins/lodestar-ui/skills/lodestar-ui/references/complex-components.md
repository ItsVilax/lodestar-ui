# Complex Components — Deep Spec Library

When-to-use, anatomy, states, keyboard/AT, responsive/content rules, and failure modes for high-complexity UI components. Extends `interaction-patterns.md`, `web.md` §3, and `data-dense-ui.md`. Grounded in Apple HIG Components, Material 3 Components, Fluent 2/WinUI, Carbon, Polaris, Primer, Atlassian, Spectrum/React Aria, WAI-ARIA APG, and NN/g component research (2015–2026). Checked **December 2026**.

**Use with:** component spec template (`checklists.md` §7), accessibility reference (`accessibility.md`), state/motion rules (`motion-and-states.md`), token/DTCG rules (`design-systems.md`).

---

## 0. Shared component spec template (mandatory fields)

```markdown
# <Component> — <Platform>
Purpose / when to use / when not to use:
Anatomy (slots, labels, icons, helper/error, actions):
Variants & sizes / density:
States: default, hover, focus-visible, pressed, selected, disabled, read-only, loading, error, indeterminate, dragged...
Behavior & interaction: pointer, touch, keyboard, async, validation, open/close, focus management
Keyboard & screen reader: keys, roles, names, descriptions, states, announcements, focus return
Content rules: labels, limits, examples, localization, empty/no-results/error copy
Tokens/specs: color roles, type, spacing, size, radius, elevation, motion
Responsive/adaptive & RTL:
Accessibility requirements & tests:
Do / Don't; related patterns; changelog
```

Every complex component must map to an **APG pattern or native platform control** and ship with keyboard + screen-reader tests (`web.md` §3; `accessibility.md` §4; `checklists.md` §7).

---

## 1. Combobox / autocomplete / multi-select

**Use for:** choosing from long lists, searchable pickers, tags/multi-value fields, async suggestions. Prefer native `<select>` for short fixed lists (mobile especially).
**Anatomy:** visible label + helper text; input; optional leading icon/clear button; popup listbox with options (icon, label, secondary text, check/selected state, disabled reason); loading/no-results/error rows; optional chips for multi-select.
**Behavior & states:** opens on typing/ArrowDown/click (not only focus); filters with debounce (async: show loading, cancel stale requests, cache); free-text vs select-only decided explicitly; Enter selects highlighted option; Esc closes (first Esc closes popup, second clears if needed); Tab moves away; blur commits free text only if allowed; selected values persist; max selections/created options rules defined.
**Keyboard/AT (APG Combobox):** `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant` or focus moves into listbox; Up/Down/Home/End navigate, Enter selects, Esc closes; result count/live announcements; multi-select listbox semantics (`aria-multiselectable`) or chips with remove buttons named "Remove <value>".
**Failure modes:** giant non-searchable dropdown; placeholder-only label; options unreachable by keyboard; loading spinner without message; losing typed text on close; no "no results" recovery; mixing single/multi-select semantics.
**Sources:** [APG Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/); Apple HIG pickers; Material 3 menus/text fields; Fluent 2 Combobox; React Aria Combobox.

---

## 2. Date & time pickers

**Use for:** dates, ranges, times, scheduling. Prefer **text input with clear format hint + calendar/time popover** over calendar-only; allow typing and keyboard entry (`global-and-input.md` §3).
**Anatomy:** labelled input(s) with format example and calendar icon; popover calendar/time grid; month/year navigation; today/clear affordances; timezone label when relevant; helper/error text.
**Behavior & states:** locale-aware format and first day of week; min/max/disabled dates explained; selecting a range shows start/end clearly; timezone shown and converted explicitly; invalid/out-of-range error; empty vs cleared; presets (Today/Tomorrow) optional; don't default birthdates to today.
**Keyboard/AT:** calendar grid per APG Grid/Dialog (arrows move days, PageUp/Down month, Home/End week, Enter selects, Esc closes/returns focus); labelled controls, selected date/range exposed; text input is primary accessible path; announce month changes politely.
**Failure modes:** calendar-only trap; US-only formats; silently changing timezone; disabled dates without explanation; no clear way to clear/reset; popover clipped on mobile (use sheet/dialog).
**Sources:** Apple HIG date/time pickers; Material 3 date pickers/time pickers; Fluent 2 DatePicker/Calendar; GOV.UK date input/error patterns; WAI-ARIA APG dialog/grid.

---

## 3. File upload & dropzone

**Use for:** uploading one/many files, images, documents. Native `<input type="file">` with visible label and button is the baseline; drag-and-drop is an enhancement (`web.md` §2).
**Anatomy:** labelled dropzone/button; accepted types/size/count constraints stated before upload; file list (name, size, thumbnail/type, progress, status, remove/retry); overall progress; error summary/inline.
**Behavior & states:** empty, drag-over-valid/invalid, uploading (determinate/indeterminate), paused/cancel, success, partial failure, rejected file with reason, retry, offline queue where supported; prevent duplicate selection; preserve files on error; privacy/data-use note.
**Keyboard/AT:** button/input operable by keyboard; drag not required; file input has accessible name; progress via `role="progressbar"`/`aria-valuenow`; status announcements; remove button labels include filename.
**Failure modes:** drag-only dropzone; hidden constraints revealed after upload; no cancel/retry; unclear whether upload finished; huge unlabelled thumbnails; accepting files without validating type/size.
**Sources:** `web.md` §2 (file uploads); MDN `<input type="file">`; GOV.UK file upload pattern; Carbon/Polaris uploader components; React Aria FileTrigger/DropZone.

---

## 4. Rich text editor

**Use for:** composing formatted content (docs, comments with formatting, emails, notes). Use plain text/textarea when rich formatting isn't needed.
**Anatomy:** editing surface (`contenteditable` or textarea-based markdown), toolbar (grouped text style, inline formatting, lists, links, media, undo/redo), optional status bar (word count/save state), helper/error.
**Behavior & states:** toolbar reflects current selection/active marks (`aria-pressed`/selection change); keyboard shortcuts mirror platform conventions (bold/italic/underline, undo/redo, lists, save); paste sanitization (strip unsafe HTML, preserve plain text; images/files policy explicit); link dialog validates URLs; undo/redo history; autosave with saved/pending/error state; drag/drop & paste files follow upload rules; markdown input mode if supported with preview.
**Keyboard/AT:** toolbar `role="toolbar"` with roving tabindex and accessible names; editing surface has `role="textbox"`/`aria-multiline` or native contenteditable semantics + label; shortcuts don't trap; announced formatting state; ensure screen reader editing support; focus visible; keyboard path to every toolbar action.
**Failure modes:** icon-only toolbar without names; toolbar buttons stealing focus/selection; paste injecting scripts/remote images; no undo; no save state; formatting controls that produce invalid nested HTML.
**Sources:** WAI-ARIA APG Toolbar; Apple HIG text views; Material 3 text fields; Fluent 2 rich text editor; Carbon/Primer/Atlassian editors; OWASP XSS/sanitization guidance.

---

## 5. Data table / data grid

**Use for:** dense comparison, sorting/filtering, selection, inline edit. Full rules in `data-dense-ui.md` §1–§3.
**Deep behaviors:**
- Read-only data: semantic `<table>` with `<caption>`, `<th scope>`, sortable headers (`aria-sort`), row selection checkboxes with names, pagination/load-more, sticky header, density toggle (`data-dense-ui.md`).
- Interactive grid (spreadsheet-like): use `role="grid"` only with complete APG grid keyboard model — arrows, Home/End/Ctrl+Home/End, PageUp/Down, Enter to edit, Esc cancel, Tab moves cell/row, F2 edits; announce row/column context; roving tabindex (`web.md` §3; APG Grid/Treegrid).
- Cell editing: inline edit conventions (`power-user-patterns.md` §3), validation/error association, save/cancel, keyboard commit; virtualization must not break find/focus/AT; column resize/reorder with keyboard alternatives if offered.
**Failure modes:** div-grid without roles; inaccessible sort; hover-only row actions; virtualized content invisible to screen readers/find; select-all scope ambiguous; truncated essential data without detail access.
**Sources:** [APG Grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/), [APG Treegrid](https://www.w3.org/WAI/ARIA/apg/patterns/treegrid/); Carbon data table; Material 3 data tables; Apple HIG tables; `data-dense-ui.md`.

---

## 6. Tree view / hierarchical navigation

**Use for:** nested folders, org/category hierarchies, file trees, nested sidebars.
**Behavior & states:** expand/collapse with `aria-expanded`; current/selected state (`aria-current` or `aria-selected`); loading children; empty folder; multi-select if needed; drag/reorder with non-drag alternative if supported; virtualization with keyboard/focus preservation.
**Keyboard/AT:** APG Tree — Up/Down move visible nodes, Right expands/moves to first child, Left collapses/moves to parent, Home/End, Enter activates, type-ahead; `role="tree"`/`treeitem`/`group`, `aria-level`; for simple sidebar nav, nested `<ul>` + disclosure buttons + links is often better than ARIA tree (`web.md` §3; APG Tree View).
**Failure modes:** custom div tree without roles/keys; selection only by color; deep nesting on mobile with no back path; unsaved rename lost.
**Sources:** [APG Tree View](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/); Apple HIG sidebars; Carbon tree view; Primer tree view; Fluent 2 TreeView.

---

## 7. Sliders, number inputs & steppers

**Use for:** bounded numeric values, ranges, quantities, filter ranges. Use direct number input for precise/known values; stepper (minus/plus) for small increments; slider for approximate/range exploration.
**Anatomy:** label + current value (formatted/locale), track/rail, thumb/handles, optional ticks/min-max, optional text/number input, helper/error.
**Behavior:** visible focus/active/dragging states; keyboard arrows increment, Home/End min/max, PageUp/PageDown larger steps; value announced (`aria-valuenow/min/max/text`); text input alternative with validation; range handles labelled min/max; don't trigger updates on every keystroke without debounce/commit; show units.
**NN/g input steppers:** steppers can speed small numeric changes but need clear bounds, visible value, keyboard/typing support, and not replace direct input (`input-steppers` research, 2026; APG Slider).
**Failure modes:** slider-only without text input; unclear units/range; disabled without reason; touch target too small; value changes not announced.
**Sources:** [APG Slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider/); NN/g › *Input Steppers* (2026); Apple HIG sliders/steppers; Material 3 sliders; Fluent 2 Slider/SpinButton.

---

## 8. Color picker

**Use for:** choosing brand/theme colors, chart series, drawing tools. For simple preset choices, swatches are enough.
**Anatomy:** current color preview + hex/rgb/hsl/hsv input(s), alpha if needed, saturation/value area + hue/alpha sliders, swatches/palette, eyedropper where supported, contrast preview against text/background, reset/apply.
**Behavior:** live preview with explicit commit where it affects shared data; inputs accept locale-independent hex and validate; alpha clearly indicated (checkerboard/alpha value); keyboard operable sliders/inputs; labels for each channel; don't rely on hue alone to describe color; preview contrast vs white/black or selected surfaces.
**Accessibility:** every control named; color value text alternative; sliders expose values; focus visible; target sizes.
**Failure modes:** canvas-only picker inaccessible; hex-only with no error; alpha ignored; no apply/cancel; color meaning conveyed only visually.
**Sources:** Apple HIG color pickers; Material 3 color picker patterns; React Aria ColorPicker/ColorArea/ColorSlider; WAI-ARIA APG slider.

---

## 9. Calendar & scheduler

**Use for:** month/week/day views, event creation/editing, availability.
**Rules:** show timezone and current date; all-day vs timed events distinct; overlapping events readable (cluster/side-by-side); keyboard navigation in grid (arrows by day/week, Enter opens event, Esc closes, PageUp/Down period); event creation via button + form (keyboard equivalent for drag-to-create); empty state with create action; loading/error/partial (some calendars unavailable); permission scopes; don't rely on drag/resize only — provide date/time inputs (WCAG 2.5.7); event colors have text/shape indicators.
**Accessibility:** grid semantics with row/column headers or list alternative; announcements when period changes; focus management on open/close; target sizes for slots; reduced motion for view transitions.
**Sources:** Apple HIG Calendar/Date pickers; Material 3 date/time pickers; React Aria Calendar/RangeCalendar; APG Grid/Dialog.

---

## 10. Toast, snackbar, banner & inline status

**Use:** toasts/snackbars for brief, non-critical feedback with optional action/undo; banners for persistent page-level status/consent/offline; inline status for local feedback. Critical errors belong inline + summary, not transient toast.
**Rules:** `role="status"`/`aria-live="polite"` for non-urgent; `role="alert"` only urgent; keep live region mounted; don't steal focus; auto-dismiss with enough time (pause on hover/focus; don't auto-dismiss when action/undo needed without alternative); dismiss button named; stacking limited; don't cover primary actions/safe areas/keyboard focus; error toast says what happened + recovery; undo toast typically 5–10 s and keyboard reachable (`interaction-patterns.md` §4/§12; `accessibility.md` §4; Material 3 snackbar guidance; NN/g progress/status research).
**Failure modes:** toast for validation errors; infinite stacking; auto-dismiss before screen reader reads; no pause; toast covering mobile CTA; color-only status.
**Sources:** Material 3 Snackbar; Apple HIG alerts/notifications; Carbon notifications/toasts; NN/g › *Indicators, Validation, and Notifications*; WCAG 4.1.3.

---

## 11. Tooltip, popover & disclosure

- **Tooltip:** short clarification for an icon/unfamiliar control; never essential-only instructions hidden in tooltip; appears on hover **and** focus, dismissible with Esc, hoverable/persistent enough (WCAG 1.4.13), `aria-describedby` association; not for touch-only essential info; no rich interactive content (`web.md` §3; APG Tooltip; NN/g tooltip guidelines).
- **Popover/flyout:** anchored to trigger; light dismiss outside/Esc; focus management (non-modal popover keeps focus order sensible); arrow/caret; adapts to sheet/dialog on compact; internal actions keyboard operable; don't nest; return focus to trigger (`interaction-patterns.md` §6; APG Dialog/Popover; Apple HIG popovers; Fluent 2 Popover).
- **Disclosure/accordion:** trigger `<button aria-expanded aria-controls>`; optional arrow-key navigation for grouped headings; don't collapse essential critical-path content by default; animate height/opacity with reduced-motion alternative (`web.md` §3; APG Accordion; NN/g accordions).

---

## 12. Coach marks, tours & contextual help

- Keep short and contextual; one idea per step; skippable, replayable in Help; never block critical tasks or repeat after dismissal; focus management: prefer non-modal anchored popovers/coach marks or accessible dialogs with Esc; don't trap focus across multiple steps without clear exit; measure activation not tour completion; respect reduced motion (`interaction-patterns.md` §2; NN/g › *Onboarding Tutorials*; *Mobile-App Onboarding*).
- Provide a persistent help path (Help menu, `?` shortcut, docs link) that is consistent across pages (WCAG 3.2.6; `page-archetypes.md`).

---

## 13. Specialized inputs (brief rules)

| Component | Must-have rules | Sources |
|---|---|---|
| **Code editor / input** | Monospace font, syntax contrast, line numbers optional, tab/indent keys defined (don't hijack Tab without escape), keyboard shortcuts, error gutter with text, copy button, accessible label; readonly vs editable clear | Carbon code snippets; Primer; Apple HIG; WCAG |
| **Maps** | Non-map address/coordinates input fallback; keyboard pan/zoom controls; text directions/list equivalent; marker labels not icon-only; contrast; loading/error tiles; attribution | Apple HIG Maps; Google Maps a11y guidance; WCAG 1.1.1/2.1.1 |
| **Media player** | Captions/subtitles, transcripts, audio description; keyboard controls (Space, arrows, M, F), focusable controls, visible focus, volume/mute; no autoplay audio; pause/stop; live stream states; picture-in-picture optional | WCAG 1.2.x, 1.4.2, 2.1.1; Apple HIG media; Material media controls |
| **Transfer list / dual listbox** | Two labelled listboxes with move/remove buttons; keyboard multi-select; counts; empty states; don't rely on drag; announcements | APG Listbox; Carbon/Primer patterns |

---

## 14. Cross-component failure checklist

- [ ] Native control or complete APG pattern chosen; no half-implemented ARIA widget.
- [ ] Visible label/accessible name/description; states exposed programmatically.
- [ ] Full keyboard operation; visible focus; focus management/return; no traps except modal dialog (closeable with Esc).
- [ ] Loading/empty/no-results/error/disabled/read-only states and copy defined.
- [ ] Touch targets ≥24×24 CSS px (aim 44–48); hover-only actions have touch/keyboard paths; mobile adaptations specified.
- [ ] Text scaling/200% zoom/RTL/long locale/dark/HC/reduced motion verified.
- [ ] Content limits, validation, error recovery, data preservation, undo where relevant.
- [ ] Virtualization/animation doesn't break accessibility, find-in-page, or performance.
- [ ] No fake interactions; disabled/loading/empty states wired to real logic.

---

## 15. Sources

- **WAI-ARIA APG**: [Patterns](https://www.w3.org/WAI/ARIA/apg/patterns/) — combobox, dialog/modal, grid, treegrid, tree view, menu/menu bar, listbox, slider, tabs, toolbar, tooltip, disclosure, accordion, window splitter.
- **Apple HIG Components**: pickers, date/time, sliders, steppers, popovers, alerts, toolbars, text views, media, maps.
- **Material 3 Components**: [All components](https://m3.material.io/components) — text fields, menus, date/time pickers, sliders, snackbar, dialogs, carousel, search, toolbars.
- **Fluent 2 / WinUI**: Combobox, DatePicker/Calendar, Slider/SpinButton, TreeView, Menu, Toolbar, Teaching popover.
- **Enterprise systems**: [Carbon components](https://carbondesignsystem.com/components/overview/), [Polaris](https://polaris.shopify.com/), [Primer](https://primer.style/product/components/), [Atlassian](https://atlassian.design/components), Adobe Spectrum + React Aria.
- **NN/g**: *Input Steppers* (2026); *Tooltip Guidelines*; *Modal & Nonmodal Dialogs*; *Accordions*; *Tabs Used Right* (2026); *Indicators, Validation, and Notifications*; *Skeleton Screens*; *Onboarding Tutorials*.
- Full URLs: `sources.md` + `sources-extensions.md`.
