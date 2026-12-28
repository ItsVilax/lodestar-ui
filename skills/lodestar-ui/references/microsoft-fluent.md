# Microsoft Fluent 2 & Windows 11 — Working Reference

Sources: [Fluent 2](https://fluent2.microsoft.design/) (checked December 2026), [Design Windows apps](https://learn.microsoft.com/en-us/windows/apps/design/), [Windows design principles](https://learn.microsoft.com/en-us/windows/apps/design/design-principles), [Microsoft Inclusive Design](https://inclusive.microsoft.design/), [HAX Toolkit](https://www.microsoft.com/en-us/haxtoolkit/).

Current state:
- **Fluent 2** is Microsoft's cross-platform design system: a design language with tokens (color, stroke width, corner radius, spacing, size), Figma UI kits, and code libraries.
  - UI-kit tiers: **Fluent 2 design language** (source of truth for Fluent **and Copilot** styling), **Core UI kits** (Web/iOS/Android), **Copilot UI kits** (AI-focused components and patterns across Web/iOS/Android, aligned with Fluent AI and OneCopilot Mobile), **Labs UI kits** (experimental partner kits).
  - Code: **Fluent UI React v9** for Web; **WinUI 3 / Windows App SDK** for Windows apps. Design assets map to code libraries.
- **Windows 11** is the flagship implementation of Fluent: design principles are **Effortless, Calm, Personal, Familiar, Complete + Coherent**; signature experiences are **Color, Elevation & layering, Iconography, Materials, Shapes & geometry, Typography, Motion**.
- **Microsoft Inclusive Design** and **HAX Toolkit** (human-AI interaction) complement the visual system.

---

## 1. Design principles

### Windows 11 (official)
| Principle | Meaning for design |
|---|---|
| **Effortless** | Faster and more intuitive; users do what they want with focus and precision — reduce steps, simplify flows. |
| **Calm** | Softer and decluttered; UI fades into the background so users stay calm and focused; avoid visual noise and attention hijacking. |
| **Personal** | Adapts to how each person uses the device; respects preferences, themes, accent color, accessibility settings. |
| **Familiar** | Balances refreshed look with the familiarity of Windows; no learning curve — follow established Windows/desktop conventions. |
| **Complete + Coherent** | Seamless, consistent experience across platforms/surfaces; reuse the system for coherence. |

### Microsoft Inclusive Design
- Solve for **permanent, temporary, and situational** disabilities (e.g., blind / post-surgery / distracted driver).
- Learn from diversity: involve people with diverse abilities; recognize exclusion and biases; design for one, extend to many.
- Put accessibility in the design brief from day one, not as a late audit.

### HAX Toolkit (Human-AI eXperience)
- 18 guidelines for human-AI interaction across the lifecycle (initial, during interaction, when wrong, over time). See `ai-ux.md` for the list and application.

---

## 2. Foundations

### Color
- Use **semantic tokens**, not raw hex: brand tokens (e.g. `colorBrandBackground`, `colorBrandForeground1`, `colorBrandStroke1`), neutral tokens (`colorNeutralBackground1…6`, `colorNeutralForeground1…4`, `colorNeutralStroke1…3`), shared/status colors (`colorStatusDangerBackground*`, `colorStatusWarning*`, `colorStatusSuccess*`, `colorStatusInfo*`), and fixed colors where theme-independent.
- Pair background tokens with their intended foreground tokens to guarantee contrast; never mix arbitrary pairs.
- Themes: **light, dark, high contrast** (plus brand variants such as Teams themes). On Windows, respect the system **accent color** for system UI and the user's app mode; brand color can theme app-specific emphasis.
- Contrast: 4.5:1 normal text, 3:1 large text and UI/graphics; high-contrast/forced-colors mode must remain usable; never rely on color alone (add icons/text).
- Use color for hierarchy and focus, not decoration; restrained neutral surfaces + selective brand/status color ("Calm").

### Typography
- **Segoe UI Variable** on Windows 11; Segoe UI fallback on older Windows/web. Use the Fluent type ramp tokens rather than ad-hoc sizes: Caption (~10–12 px), **Body 1 = 14 px**, **Body 2 = 16 px**, Subtitle, Title, Large Title, Display (up to ~68 px for hero moments).
- Weights available in Segoe UI Variable (Light, Semilight, Regular, Semibold, Bold) — use tokenized weights; keep body copy Regular/Semibold for legibility.
- Sentence case; plain language; line length readable (~50–75 characters for body); generous line height; avoid tiny text for essential content.
- Support system text scaling (Windows text size can go well beyond 100%); truncate with ellipsis + tooltip/accessible name; use tabular figures for aligned data.

### Shape & geometry
- Fluent radius tokens: **none 0, small 2 px, medium 4 px, large 6 px, x-large 8 px, circular** (pill).
- Windows 11 geometry: **8 px** rounding for top-level windows/flyouts, **4 px** for inner elements; use tokens consistently and keep nested radii harmonious (inner ≤ outer).
- Geometry communicates hierarchy and "approachable" softness; don't mix square and rounded families randomly; don't over-round dense desktop controls.

### Elevation & layering
- Shadow tokens: `shadow2`, `shadow4`, `shadow8`, `shadow16`, `shadow28`, `shadow64`; use elevation to express layering and focus — transient surfaces (flyouts, menus, dialogs, tooltips) and raised interactive elements — not every static card.
- Pair shadows with subtle strokes/borders so edges stay visible in dark mode and high contrast.
- Prefer layering (surface + background + material) over heavy shadows for large areas.

### Materials (Windows 11 / Fluent 2)
- **Mica**: subtle, wallpaper-tinted backdrop for long-lived **window base surfaces** (title bar/window background); keeps windows connected to the desktop while staying readable; **Mica Alt** offers a stronger tint for hierarchies/tabbed surfaces.
- **Acrylic**: translucent, light-dismiss material for **transient surfaces** (flyouts, context menus, dropdowns, command bars) that sit over content; use sparingly (multiple acrylic layers hurt performance and legibility).
- Always provide **fallbacks**: solid colors when transparency effects are off (battery saver/remote session/high contrast), when the material isn't supported, or when the user disables transparency; never put body text on raw un-dimmed wallpaper.
- Check text/icon contrast over materials in light/dark/high contrast.

### Motion
- Duration tokens: **ultra-fast 50 ms, faster 100 ms, fast 150 ms, normal 200 ms, slow 300 ms, slower 400 ms, ultra-slow 500 ms**.
- Curves: accelerate family (exit/leave), decelerate family (enter/appear), `easyEase` (move/reorder/on-screen change), `linear` (continuous/progress).
- Windows motion values: **reactive, direct, context-appropriate**; use connected animations across pages/states, implicit show/hide, and staggered list reveals; keep animations quick and never block input.
- Respect **"Show animations in Windows"** / reduced-motion settings (WinUI: `UISettings.AnimationsEnabled`) — replace motion with instant/crossfade changes; don't rely on motion alone for feedback.

### Layout & spacing
- **4 px base spacing ramp** (common: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64); align to a grid; consistent gutters and padding.
- Design for **window resizing**: layouts adapt from compact to wide; use NavigationView's adaptive modes, flexible grids, max content widths for readability, and reflow (not stretch) for wide windows.
- Respect title-bar/safe regions, system insets, DPI scaling (100%–200%+), multi-monitor setups, and snap layouts; ensure minimum window sizes where needed.
- Keep primary content above the fold; keep commands near where they apply; group with whitespace and cards/sections.

### Interaction & input
- States: rest, hover, pressed, focused, selected, disabled; Fluent 2 defines consistent token-driven states per component.
- **Focus visuals** are high-visibility (Windows uses a prominent two-tone focus ring) — never remove or low-contrast them; keyboard users must always see where they are.
- Keyboard: Tab/Shift+Tab, arrow keys within composite controls (lists, tabs, menus, radio groups), Enter/Space, Esc (cancel/close), F6 to cycle panes, access keys (Alt+letter) and accelerators (Ctrl+…); shortcuts discoverable in menus/tooltips.
- Pointer: hover states, tooltips, right-click context menus and command bars, drag & drop, selection rectangles where appropriate; cursor changes signal affordance.
- Touch/pen: generous targets; hover-only info must also be reachable by focus/long-press; don't rely on hover for essential actions.
- Don't intercept OS shortcuts (Alt+Tab, Win, Snap) or break system behaviors.

### Accessibility
- Follow **Microsoft Inclusive Design**; support Narrator, Magnifier, High Contrast themes, text scaling, color filters, Voice Access, Live Captions, and "Show animations" off.
- Every control needs an accessible **name, role, value/state, and help text** (UI Automation properties via XAML/`AutomationProperties`; React Aria-like semantics built into Fluent UI React).
- Logical reading/focus order; visible focus; full keyboard reachability; no keyboard traps; Esc closes transient UI and returns focus.
- Touch targets: prefer WinUI/Fluent component sizes; expand hit areas for touch (aim ≥40–48 px) and never go below WCAG 2.5.8 minimum (24×24 CSS px equivalent).
- Don't rely on color/hover alone; expose errors and validation to assistive technology; accessible names for icon-only buttons; tooltips are not a substitute for accessible names.
- Live regions / `AutomationProperties.LiveSetting` for status updates; announce async results; manage focus when content changes.

---

## 3. Components & patterns

### Actions & buttons
- **Button** hierarchy in Fluent 2 (React): `primary` (brand fill, highest emphasis — one per area), `secondary`/default (neutral emphasis), `outline`, `subtle` (low emphasis, toolbars/lists), `transparent`; use `CompoundButton` for icon + title + description; `ToggleButton` for on/off modes; `SplitButton` for a primary action + menu; `MenuButton` for menu-only triggers.
- Windows/WinUI: `Button` (accent/primary styling via `Style="{StaticResource AccentButtonStyle}"`), `HyperlinkButton`, `ToggleButton`, `SplitButton`, `DropDownButton`, `RepeatButton`, `AppBarButton`/`AppBarToggleButton`/`AppBarSeparator` in command bars.
- Icon-only actions need an accessible name + tooltip; keep destructive actions separated and clearly labeled with a verb.

### Inputs
- **Text**: TextBox / TextArea / Fluent `Input` + `Field` wrapper; labels **above** the control, persistent (not placeholder-only); helper text, required indicator, validation message, character count where useful; correct input type/autofill; error state and focus handling.
- **Choice**: Checkbox (multi-select/acknowledge), Radio (mutually exclusive 2–5 visible options; use when options matter), Switch/ToggleSwitch (immediate binary setting), ComboBox/Dropdown (select from list), AutoSuggestBox (searchable suggestions), NumberBox/SpinButton (numeric), Slider (continuous/range), RatingControl, CalendarDatePicker/DatePicker/TimePicker/ColorPicker.
- Validation on blur/submit where possible; preserve input; errors are specific and adjacent, and are programmatically linked.

### Navigation
- **NavigationView** (WinUI): left pane (expanded/compact/minimal) or top mode; supports hierarchy, footer items (settings/account), adaptive behavior at narrow widths; recommended for most Windows apps.
- **TabView** for document-like tabs with close/new tab; **BreadcrumbBar** for hierarchy; **PipsPager** for carousels; **TreeView** for nested hierarchies; **MenuBar** for menu-style commands where appropriate.
- Title bar: customize with app icon/title, back button, and Mica backdrop; keep caption buttons (minimize/maximize/close) intact; support Snap Layouts (hover maximize).
- Back navigation: back button in the title bar/window; Esc cancels; preserve state; never break Alt+Left / browser-like expectations where they exist.

### Collections & data
- WinUI: ListView, GridView, ItemsRepeater, TreeView; DataGrid via Community Toolkit; Fluent React: `Table`/data grid patterns, virtualized lists.
- Support large data sets: virtualization, sorting, filtering, search, column resizing/reordering, sticky headers; selection modes (single/multiple) with clear selected state and bulk action bar; keyboard and screen-reader table semantics.
- Empty/loading/error states are designed, not afterthoughts; skeleton or progress placeholders; preserve scroll/filter state on back.

### Dialogs, flyouts & feedback
- **ContentDialog** (WinUI): modal blocking decisions or short focused tasks; title, content, primary/secondary/close buttons; set the safe default; constrain width; keep copy concise; Esc closes; return focus to trigger.
- **Flyout / MenuFlyout / CommandBarFlyout**: light-dismiss contextual surfaces; anchor to trigger; keyboard accessible; Fire on hover only as enhancement.
- **ToolTip**: short supplementary text on hover/focus; not for essential-only info; keyboard/focus accessible.
- **InfoBar**: persistent inline messages with severity (informational/success/warning/error), optional actions, and dismiss; use for page-level/contextual feedback instead of modal dialogs.
- **TeachingTip**: onboarding/coach marks; dismissible, sparse, never blocking critical flows; remember dismissal.
- **Progress**: ProgressBar (determinate) / ProgressRing (indeterminate) / Skeleton & Spinner (Fluent React); show for waits, keep UI responsive.
- **Toast/in-app notifications**: brief, actionable, non-critical; respect Focus Assist/Do Not Disturb; actionable toasts deep-link; don't spam.
- Fluent React also provides `Toast`, `MessageBar`, `Dialog`, `Drawer`, `Popover`, `Menu`, `Tooltip`, `InfoLabel`, `Skeleton`, `Spinner`, `ProgressBar`, `TabList`, `Accordion`, `Tree`, `Card`, `Tag`, `InteractionTag`, `Avatar`, `Persona`, `Badge`, `SearchBox`, etc.

### Fluent UI React v9 (Web) notes
- Components are built with **slots**, **state hooks**, and **Griffel** styling; accessibility (ARIA, keyboard) is built in — preserve it when styling/customizing.
- Theming via **FluentProvider** and theme objects (`webLightTheme`, `webDarkTheme`, `teamsLightTheme`, `teamsDarkTheme`, `teamsHighContrastTheme`); custom brand themes via brand ramp/theme creation APIs.
- Use tokens for spacing/colors/radii/shadows/motion; don't override with arbitrary CSS; use `Portal`/mount nodes for overlays; support SSR with style elements.
- Follow Fluent 2 design language for **Copilot/AI** patterns (Copilot UI kits) — see `ai-ux.md`.

### Windows 11 platform specifics
- **Title bar & window chrome**: Mica backdrop, custom title bar, back button, icon/title; keep Snap Layouts and system caption buttons working; rounded 8 px corners handled by the system.
- **Commanding**: use CommandBar/CommandBarFlyout/KeyboardAccelerators for commands; keep commands discoverable in context menus and toolbars; access keys via `KeyboardAccelerator`/AccessKey.
- **Settings**: consistent settings pages; toggles/radios often apply immediately — don't mix immediate and Save-required patterns without clear signals; confirm destructive/reset actions.
- **Files**: use system file pickers, drag & drop, clipboard, share contract; support undo/redo (Ctrl+Z/Y), autosave, crash recovery.
- **Notifications**: app icon, actionable toasts, deep links, respect DND/Focus.
- **Widgets**: Windows widgets board; glanceable, adaptive, permission-aware.
- **Multi-window / snap**: handle resizing gracefully; restore window size/position; support multiple windows where valuable; pause/resume media on minimize/suspend.

---

## 4. Microsoft Writing Style Guide essentials

- **Sentence case**; plain, direct, conversational; active voice; address the reader as "you"; put the most important info first; get to the point.
- Use consistent terminology; avoid jargon, idioms, and unnecessary abbreviations; expand acronyms on first use.
- Buttons: specific verb + object ("Save changes", "Delete account"), never "OK/Yes" for destructive choices.
- Error messages: say what happened, why, and what to do next; no blame; don't expose raw error codes alone; keep helpful and human.
- Links: descriptive link text (never "click here"); dates/numbers/currency per locale; global-ready, inclusive language.
- Reference: [Microsoft Writing Style Guide](https://learn.microsoft.com/en-us/style-guide/welcome/).

---

## 5. Windows/Fluent QA checklist

- [ ] Windows 11 principles respected: effortless flow, calm visual hierarchy, personal/system settings, familiar conventions, coherent surfaces.
- [ ] Tokens used for color, type, radius, spacing, shadows, motion; no raw hex/px drift.
- [ ] Light/dark/high-contrast themes tested; accent color handled; contrast verified (4.5:1 / 3:1).
- [ ] Mica on window base, Acrylic on transient surfaces only; solid fallbacks verified; text legible over materials.
- [ ] Keyboard-only walkthrough works; focus visuals visible; Esc/Enter/arrow keys/F6/access keys behave; shortcuts discoverable.
- [ ] Narrator/UI Automation: names, roles, states, help text; focus order; live announcements; errors accessible.
- [ ] Touch/pen targets generous; hover-only info reachable by focus; context menus keyboard accessible.
- [ ] Window resizing, snap, multi-monitor, DPI scaling, text scaling, RTL/bidi handled.
- [ ] Dialogs/ContentDialog: safe default, explicit destructive verb, focus returns; InfoBar/TeachingTip/Toast used appropriately.
- [ ] NavigationView/title bar/back behavior two-line consistent; state restored.
- [ ] Motion respects "Show animations"; durations/curves from tokens; no blocking animation.
- [ ] Error/empty/loading/offline states designed; work preserved; undo/redo for destructive/edit actions.
- [ ] Fluent UI React: FluentProvider theme, slots preserved, accessibility props retained, overlays portal correctly.
- [ ] Copilot/AI features: disclosure, control, graceful failure, feedback per HAX (see `ai-ux.md`).
