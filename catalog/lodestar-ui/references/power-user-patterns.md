# Power-User & Productivity App Patterns — Working Reference

Keyboard-first, high-throughput interaction patterns for desktop/web apps and complex tools: command palettes, shortcuts, menus, inline editing, multi-select, drag-and-drop, resizable panes, undo/redo, optimistic UI, and workspace models. Grounded in Apple HIG, Windows/Fluent, VS Code UX Guidelines, WAI-ARIA APG, NN/g menu/keyboard/tab research, and Carbon/Primer/Atlassian patterns. Checked **December 2026**.

Companion files: `interaction-patterns.md`, `complex-components.md`, `motion-and-states.md`, `design-engineering.md`, `accessibility.md`.

---

## 1. Keyboard-first model

- **Everything works by keyboard**, not just mouse/touch: tab order follows visual order, visible `:focus-visible`, Enter/Space activate, arrows within composites, Esc closes/cancels, no keyboard traps except modal dialogs (which must close with Esc and restore focus) (`web.md` §2; `accessibility.md` §4; WAI-ARIA APG).
- **Power shortcuts are accelerators, not replacements.** Provide shortcuts for frequent power-user actions, show them in menus/tooltips/shortcut sheets, and keep visible UI paths for discoverability. Don't hide core actions only behind shortcuts or an unlabeled command palette (`interaction-patterns.md` §7/§13; NN/g › *Flexibility and Efficiency of Use*, heuristic #7).
- **Shortcut architecture:**
  - Use platform conventions first: Cmd on macOS, Ctrl on Windows/Linux; standard keys (Save, Undo/Redo, Copy/Paste, Find, Close, Quit, Print, Help) must not be overridden (`apple-hig.md`; `microsoft-fluent.md`; GNOME/KDE HIG).
  - Avoid conflicts with OS/browser/assistive-technology shortcuts; don't hijack single-character keys for global actions unless focus-scoped or remappable/disableable (WCAG 2.1.4; `web.md` §2).
  - Provide a **shortcut reference/help** (e.g., `?` or Help menu), searchable list, contextual hints in menus/tooltips; allow customization/remapping where feasible (Apple HIG Keyboards; Windows keyboard accelerators; VS Code UX Guidelines).
  - Show modifier glyphs/keys in menus, context menus, tooltips, and command palette rows; use `aria-keyshortcuts` where supported; announce shortcuts in accessible descriptions only when they don't create verbosity (`accessibility.md` §4).
- **Focus model:** logical tab order, roving tabindex within composite widgets, explicit focus styles, focus return after dialogs/menus/popovers/route changes, F6/Ctrl+Tab pane cycling where the platform expects it, skip links on web, focus never lost to removed elements (`web.md` §2; `accessibility.md` §4; Windows keyboard interactions).
- **Command palette / quick actions** (*Synthesis* pattern assembled from platform command/menu/search guidance): a searchable overlay listing commands/objects with label, optional icon, shortcut hint, grouping, disabled reasons, and recent/frequent items; opens via a conventional shortcut (e.g., Ctrl/Cmd+K or platform equivalent), fully keyboard-operable, closes with Esc and restores focus; commands that need parameters open a focused form/picker; destructive commands confirm/undo; never the only route to a core action; announce result counts; debounce/filter with empty/no-result states; permission/context-appropriate commands only.
- **Keyboard-driven data entry:** Enter moves/submits where expected (except multiline), Tab moves fields, `enterkeyhint`/`inputmode`/`autocomplete` set correctly; autosave + undo for inline edits; preserve drafts on errors (`web.md` §2; `global-and-input.md`).

---

## 2. Menus, toolbars & context menus

- **Menu structure:** group related items with separators; icons + text labels; checkmarks/radios for current options; destructive actions last and styled; submenus limited to one level where possible; shortcuts shown right-aligned; disabled items explain why when possible; keyboard navigable (arrows, Home/End, type-ahead, Esc, Enter) per APG menu/menu bar patterns (`interaction-patterns.md` §7; WAI-ARIA APG [Menu](https://www.w3.org/WAI/ARIA/apg/patterns/menu/) / [Menu Bar](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/); NN/g › *Menu Design*; *Drop-Down Menus*).
- **Native menu bars:** on macOS, keep the global menu bar and standard menus (File/Edit/View/Window/Help) with expected items and keyboard shortcuts; on Windows, follow app menu/command bar conventions; don't replace native menu conventions with web-style hamburgers on desktop (`apple-hig.md`; `microsoft-fluent.md`; Apple HIG Menus; Windows menus).
- **Context menus:** right-click/long-press shows only actions relevant to the target, grouped, with common actions first, destructive separated; keyboard access (Context Menu key/Shift+F10) and a visible alternative (overflow button) always exist; never the only route to a core action (`interaction-patterns.md` §7; NN/g › *Contextual Menus*; *Contextual Menus: Guidelines*, 2025).
- **Toolbars:** group by task, show active/selected state, overflow at narrow widths, allow customization for power users where appropriate, avoid icon-only toolbars without labels/tooltips; pair compact density with accessible hit areas (`interaction-patterns.md` §7; `microsoft-fluent.md`; Material toolbars).
- **Popovers/flyouts/light dismiss:** anchored to trigger, arrow/caret where helpful, keyboard accessible, light-dismiss on Esc/outside click without losing work, adapt to sheet/dialog on compact screens (`interaction-patterns.md` §6; APG).

---

## 3. Inline editing

- **Affordance:** content that can be edited looks editable on hover/focus or through an obvious edit action (pencil, "Edit") without relying on hover-only on touch; icons have labels; tooltips describe (`interaction-patterns.md` §7; `web.md` §2).
- **Activation:** Enter/F2 (or platform convention) starts editing a focused item; single-click vs double-click follows platform/context conventions and is consistent across the product; contenteditable/inputs use accessible roles (`textbox`) and labels.
- **Commit/cancel:** Enter/blur behavior clearly defined per field (single-line vs multiline); Esc cancels and restores prior value (with confirmation if dirty and risk); explicit Save/Cancel for multi-field/long edits; validation on blur/submit; errors adjacent, programmatic, focus first invalid; preserve input on error (`global-and-input.md` §3; `interaction-patterns.md` §3).
- **Undo & feedback:** show saved state/optimistic update; provide undo for destructive/important edits; don't lose work on navigation/timeout (`interaction-patterns.md` §12; `web.md` §2).
- **Rich content editing:** see `complex-components.md` §4 for toolbar, selection, paste, sanitization, shortcuts.

---

## 4. Selection, multi-select & bulk actions

- **Selection model:** click selects one; Ctrl/Cmd-click toggles; Shift-click selects ranges where expected; drag-marquee optional with keyboard alternative; selection visible (checkbox/row highlight/check) not color-only; count shown; selected items persist across pagination only with explicit scope ("Select all 25 on this page" vs "Select all matching filters") (`interaction-patterns.md` §8/§13; `data-dense-ui.md` §2).
- **Bulk action bar:** appears contextually with selected count + actions + clear/close; dangerous bulk actions require confirmation with count/scope and offer undo where feasible; keyboard accessible; does not hide critical content or overlap mobile safe areas (`interaction-patterns.md` §8; `data-dense-ui.md`).
- **Checkbox semantics:** real checkboxes/`role="checkbox"` with `aria-checked`; header select-all supports `indeterminate`/mixed; disabled rows explain/are excluded from select-all clearly (WAI-ARIA APG; `web.md` §2; `accessibility.md`).

---

## 5. Drag, drop & reordering

- **Affordance:** grab handle/cursor, row raises or shows lift on drag, drop targets highlight, insertion indicator shows exact position; auto-scroll near container edges; Esc cancels; pointer/touch handle sizes adequate (`interaction-patterns.md` §13; Apple HIG › [Drag and Drop](https://developer.apple.com/design/human-interface-guidelines/drag-and-drop)).
- **Non-drag alternative is mandatory** for any drag operation (WCAG 2.5.7): keyboard/button "Move up/down", menus, or numeric position; drag is an enhancement, not the only path (`accessibility.md` §2; `interaction-patterns.md` §13).
- **Drag types:** internal reorder vs move between containers vs file drop; show valid/allowed targets, reject invalid targets clearly, announce results/positions to AT (polite live region), persist order and provide undo; handle drop of files with constraints/previews/progress (`web.md` §2; `complex-components.md` §3; `accessibility.md`).
- **Keyboard reorder:** grab/select item → arrow keys move position (often Space/Enter to lift/drop) with announcements; document shortcuts; per APG grid/tree/list patterns where relevant.
- **Scroll & performance:** virtualized lists need keyboard/drag planning; preserve scroll position; avoid janky reflow.

---

## 6. Resizable panes, split view, tabs & workspace

- **Split/list-detail/supporting pane:** use M3 canonical layout models, Apple split views, VS Code/IDE pane conventions; panes adapt to available width (single column on compact, multi-pane on expanded); preserve selection/scroll/filters across resize (`page-archetypes.md` §2; M3 canonical layouts; Apple HIG split views).
- **Resizable panels:** visible drag handle/seam with hit area ≥ target; pointer drag + keyboard resizing via arrow keys; expose `role="separator"` with `aria-valuenow`/min/max/orientation (APG Window Splitter pattern); double-click resets to default; enforce min/max sizes; persist layout; announce size changes only on keyboard adjust (`accessibility.md`; WAI-ARIA APG).
- **Tabs vs navigation vs documents:** tabs switch peer content views in the same context (APG tabs with roving tabindex, `aria-selected`, panel labelled by tab); not for sequential steps; document/workspace tabs (editors) need close buttons with accessible names, dirty indicators, overflow/scroll, middle-click/close shortcuts, state preservation, and a way to reopen closed tabs; don't mix document tabs with app navigation without clear hierarchy (NN/g › *Tabs Used Right*, 2026; `interaction-patterns.md` §1; WAI-ARIA APG [Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)).
- **Deep links/back/scroll:** every pane/view has a URL or restorable state; browser/app back returns to previous state (filters, scroll, tab); SPA route changes update title/focus and announce (`web.md` §4; `interaction-patterns.md` §1; NN/g › *Saving Scroll Position*, 2025).
- **Workspace/canvas tools** (editors, whiteboards, builders): keyboard shortcuts for tools/actions, command palette, visible toolbars + overflow, pan/zoom accessibility (zoom controls/keyboard not wheel-only), selection/multi-select, alignment/snapping with toggle, undo/redo, minimap optional, properties panel labelled, export/import; empty/help state; autosave + version history (`interaction-patterns.md` §13; `design-engineering.md`; `accessibility.md`).

---

## 7. Undo, redo & optimistic UI

- **Undo-first for reversible actions:** delete → Trash/undo toast (typically 5–10 s), archive, version history, grace period; undo must be keyboard-accessible and not auto-close before screen readers reach it (`interaction-patterns.md` §12; `accessibility.md`).
- **Confirmation only for irreversible/high-impact actions:** explicit verb + object + consequences; destructive button repeats verb; Cancel is safe default focus; never "Yes/No"; no dark patterns (`interaction-patterns.md` §12; `content-ux-writing.md` §3).
- **Undo/redo history:** support standard shortcuts (Cmd/Ctrl+Z, Shift+Cmd/Ctrl+Z or Ctrl+Y); multi-step where feasible; show what will be undone; preserve history across panel changes but not across destructive session boundaries without warning; disable state announced (`apple-hig.md`; `microsoft-fluent.md`; VS Code UX Guidelines).
- **Optimistic UI:** apply cheap reversible changes immediately, reconcile with server, roll back visibly with explanation/retry on failure; never optimistically finalize payments/irreversible actions; prevent double-submit and keep control label width stable (`interaction-patterns.md` §4; `web.md` §2; `motion-and-states.md` §2.3).
- **Autosave/drafts:** long forms/editors autosave drafts with visible saved/pending/error state; warn before losing dirty work; restore after crash/reload where feasible; conflicts explained with non-destructive resolution (`interaction-patterns.md` §3; `offline-and-resilience.md`).

---

## 8. Power-user patterns QA checklist

- [ ] Keyboard-only walk completes all core tasks; shortcuts follow platform conventions, avoid conflicts, are discoverable/remappable, and don't hijack AT keys.
- [ ] Command palette (if used) is keyboard-complete, contextual, shows shortcut hints/disabled reasons, restores focus, and isn't the only path to core actions.
- [ ] Menus/context menus/toolbars follow APG/platform behavior; context menus have visible alternatives; destructive actions separated.
- [ ] Inline edit has affordance, clear commit/cancel, validation, error association, preserve/undo, and works with AT.
- [ ] Multi-select has visible selection, explicit select-all scope, bulk bar with count, destructive confirm/undo, mixed-state semantics.
- [ ] Drag/drop has affordance/targets/cancel/undo and a full non-drag alternative (WCAG 2.5.7); reorder announced.
- [ ] Panes resize with pointer + keyboard (separator semantics, min/max, reset, persistence); compact layout transforms sensibly; tabs use APG semantics.
- [ ] Undo/redo works for reversible actions; destructive confirmation explicit/safe; optimistic UI reconciles/rolls back; drafts/scroll/state preserved.

---

## 9. Sources

- **Apple HIG**: [Menus](https://developer.apple.com/design/human-interface-guidelines/menus), [Keyboards](https://developer.apple.com/design/human-interface-guidelines/keyboards), [Drag and Drop](https://developer.apple.com/design/human-interface-guidelines/drag-and-drop), [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), Windows, Split views.
- **Windows/Fluent**: [Keyboard interactions](https://learn.microsoft.com/en-us/windows/apps/design/input/keyboard-interactions), [Keyboard accelerators](https://learn.microsoft.com/en-us/windows/apps/design/input/keyboard-accelerators), Menus, Command bars.
- **WAI-ARIA APG**: [Patterns](https://www.w3.org/WAI/ARIA/apg/patterns/) — menu/menu bar, listbox, grid, tree, tabs, combobox, dialog, window splitter; WCAG 2.2 SC 2.1.4, 2.5.7.
- **VS Code**: [UX Guidelines](https://code.visualstudio.com/api/ux-guidelines/overview) (command palette, views, notifications, settings, keyboard).
- **Design systems**: Carbon, Primer, Atlassian patterns/components; Material 3 canonical layouts.
- **NN/g**: *Keyboard Accessibility* (2025); *Menu Design* (2024); *Contextual Menus: Guidelines* (2025); *Drop-Down Menus*; *Tabs Used Right* (2026); *Drag-and-Drop*; *Saving Scroll Position* (2025); *Input Steppers* (2026); *Confirmation Dialog* (2026); *Undo* research; *Shortcuts*.
- Full URLs: `sources.md` + `sources-extensions.md`.
