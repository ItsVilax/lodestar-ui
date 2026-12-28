# Web UX/UI — Working Reference

Companion to `accessibility.md` (mandatory for every web task). Sources: W3C/WAI, MDN, web.dev, WHATWG/Open UI, ARIA APG. Checked December 2026.

---

## 1. Principles

- **Semantic HTML first; ARIA only as needed.** Native elements come with keyboard, focus, and assistive-tech behavior for free. "No ARIA is better than bad ARIA."
- **The browser is part of the UX.** Back/forward, refresh, deep links, scroll restoration, zoom, find-in-page, middle-click/new-tab, and autofill must keep working.
- **Progressive enhancement & resilience.** Core content and actions work without JS where practical; enhance with JS; never leave a blank page on failure.
- **Accessibility is baseline** (WCAG 2.2 AA) — see `accessibility.md`.
- **Performance is UX** — responsiveness and layout stability are design requirements.
- **User control** — no forced zoom locks, autoplay audio/video, pop-ups before value, scroll-jacking, or unexpected new tabs.
- **Mobile-first, content-out** — design from the smallest useful layout and real content, not from a desktop comp.

---

## 2. Foundations

### Document & semantics
- Set `<html lang="…">` (and `lang` on foreign-language passages); give each page a unique descriptive `<title>`; use landmarks (`header`, `nav`, `main`, `aside`, `footer`), one `<h1>`, and a logical heading hierarchy; provide a skip link to main content.
- Viewport meta: `width=device-width, initial-scale=1` — **never** disable zoom with `user-scalable=no` or `maximum-scale=1`; don't set fixed widths that cause horizontal scrolling.
- **Buttons vs links**: `<button type="button">` for actions (JS behavior); `<a href>` for navigation (supports open-in-new-tab, copy link, middle click, back button). Never put click handlers on `div`/`span` without role, tabindex, keyboard handling — better: use the right element. Use `<button>` for menu triggers, disclosure toggles, form submits.
- Lists (`ul/ol/dl`) for lists, `<table>` with `<caption>`/`<th scope>` for tabular data only, `<details>/<summary>` for simple disclosures.
- Use `<dialog>` with `showModal()` for modal dialogs (focus trap, Esc, backdrop, top layer); use `popover` for non-modal popovers; apply `inert` to background content from modal dialogs.
- Landmark/heading/accessible-name rules are the screen reader's table of contents; never flatten everything into divs.

### ARIA & custom widgets
- Use ARIA to express **state and relationships** not available natively: `aria-expanded`, `aria-pressed`, `aria-selected`, `aria-checked`, `aria-current`, `aria-disabled`, `aria-controls`, `aria-describedby`, `aria-labelledby`, `aria-live`, `role="status"/"alert"/"dialog"/"alertdialog"`.
- Follow the **WAI-ARIA Authoring Practices Guide (APG)** keyboard and focus behavior for each pattern (menu button, tabs, combobox, listbox, dialog, disclosure, slider, tree, grid, tooltip, carousel). Don't invent a "close enough" ARIA widget; if a native element can do it, use it.
- **Accessible name**: prefer visible text; icon-only buttons need `aria-label`; visible label text must be contained in the accessible name (WCAG 2.5.3 Label in Name). Don't use `title` as the only name.
- Hidden content: `display:none`/`hidden` removes content from AT; `aria-hidden="true"` only on non-focusable duplicates/decorative content; `inert` for blocks that should be unreachable/interactive-inert; never hide focusable elements with `aria-hidden`.
- **Live regions**: `aria-live="polite"` / `role="status"` for non-urgent status (toasts, save confirmations, search result counts); `role="alert"` / `aria-live="assertive"` only for urgent errors; keep live regions in the DOM before inserting text; don't spam; make toasts persistent enough to read and dismissible; don't move focus to toasts.

### Focus & keyboard
- Every interactive control is keyboard reachable and operable (Tab/Shift+Tab, Enter, Space, arrow keys, Esc); order follows DOM/visual order; no keyboard traps except intentionally contained modal dialogs (which must still close with Esc).
- Style `:focus-visible` clearly (≥2 px indicator, ≥3:1 contrast against adjacent colors, offset so it's not clipped); never remove focus outlines without an equally visible replacement. Ensure `scroll-padding-top`/`scroll-margin` so sticky headers don't cover focused elements (WCAG 2.4.11).
- Use `tabindex="0"` only for genuinely focusable custom controls and `-1` for programmatic focus targets; **never** positive `tabindex`.
- After actions: dialogs return focus to the trigger; removing an item moves focus to the next logical item; form submit focuses the first invalid field (and offers an error summary); SPA route changes move focus to the main heading/container and update `document.title`; `aria-current="page"` marks current nav item.
- Access keys/single-character shortcuts must be remappable, disableable, or active only on focus (WCAG 2.1.4).

### Responsive & adaptive layout
- Mobile-first CSS; flexible grids (CSS Grid/Flexbox), `minmax()`, `clamp()` for fluid type, container queries for component-level responsiveness; choose breakpoints from content behavior, not specific devices.
- Body text **≥16 px** default; line-height ~1.5 for body, 1.15–1.3 for headings; measure **45–75 characters** per line (~`max-width: 65ch`).
- Support **200% text resize** (WCAG 1.4.4) and **reflow at 320 CSS px** width / 400% zoom on a 1280 px viewport without two-dimensional scrolling (WCAG 1.4.10; data tables/maps may be exceptions). Don't use fixed heights that clip content.
- Mobile browsers: prefer `100dvh`/`100svh` over `100vh` for full-height layouts (dynamic browser bars); use `env(safe-area-inset-*)` for notches/home indicators; avoid fixed bottom bars that cover inputs/keyboards.
- Hover is an enhancement: gate hover-only reveals with `@media (hover: hover) and (pointer: fine)`; provide touch alternatives; don't hide essential controls until hover.
- Touch targets: **≥24×24 CSS px** (WCAG 2.5.8 AA), aim for **44–48 px** with spacing; enlarge hit areas with padding/pseudo-elements without visually bloating the control.
- Support orientation changes (WCAG 1.3.4) unless a specific orientation is essential; don't lock or show "rotate device" blockers.
- Respect user preferences: `prefers-color-scheme`, `prefers-reduced-motion`, `prefers-contrast`, `forced-colors`; add `color-scheme: light dark`.
- Text spacing: layouts must survive WCAG 1.4.12 overrides (line-height 1.5×, paragraph 2×, letter-spacing 0.12em, word-spacing 0.16em) without clipping or overlap.
- Keep sticky headers/footers shallow; account for sticky elements when scrolling to anchors/focused elements.

### Forms & data entry
- Single-column layout on narrow screens; labels **above** fields (persistent, programmatically associated with `<label for>`); mark required/optional consistently; group related controls with `<fieldset>/<legend>` (radios, address groups).
- Use correct `type` (`email`, `tel`, `url`, `number`, `search`, `password`, `date`) and `inputmode`; set `autocomplete` tokens (`name`, `given-name`, `family-name`, `email`, `tel`, `street-address`, `postal-code`, `cc-number`, `cc-exp`, `cc-csc`, `username`, `current-password`, `new-password`, `one-time-code`, `bday`, `organization`).
- Validation: validate on blur and on submit, not on every keystroke (unless live feedback is genuinely helpful); error text is specific, adjacent, linked with `aria-describedby` and `aria-invalid="true"`; focus the first invalid field or show an error summary; preserve all input; never clear forms on error.
- Don't block paste (passwords, codes, emails); allow password managers, browser autofill, and **passkeys/WebAuthn**; provide show-password toggle; OTP inputs should accept autofill/single input with `autocomplete="one-time-code"`; avoid split OTP boxes that break paste.
- Don't ask twice for the same information in one process (WCAG 3.3.7 Redundant Entry) — carry it forward or let users select it; allow editing.
- For legal/financial/data-deletion forms: review/confirm step, reversible/cancellable, clear consequences (WCAG 3.3.4).
- File uploads: native `<input type="file">` with visible label, drag-and-drop as enhancement, clear constraints (type/size), progress, cancel, accessible errors.
- Search inputs: `<input type="search">`, clear button, visible label or `aria-label`, suggestions via combobox pattern only if accessible; no-results recovery.

### Motion
- Wrap non-essential motion in `@media (prefers-reduced-motion: no-preference)`; under `reduce`, remove parallax/auto-scroll/continuous animation and shorten/replace transitions with opacity changes.
- Animate `transform`/`opacity` for performance; micro-interactions 100–200 ms, standard transitions 200–300 ms, larger spatial changes 300–500 ms; enter = ease-out/decelerate, exit = ease-in/accelerate, on-screen move = ease-in-out; use springs for interruptible gestures.
- No scroll-jacking, auto-playing carousels without pause/controls, or content that moves/blinks >5 s (WCAG 2.2.2); no flashes >3/s (WCAG 2.3.1); motion must not block input.
- View Transitions API / FLIP can provide continuity between states/pages — still respect reduced motion and support browsers without it.
- Hover/focus content (tooltips, popovers) must be dismissible (Esc), hoverable, and persistent (WCAG 1.4.13).

### Performance as UX (Core Web Vitals)
- Targets at the 75th percentile (mobile): **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1**.
- Perceived speed: server-render or stream critical content; inline/reserve space for media (`width`/`height`/`aspect-ratio`) to prevent layout shift; lazy-load below-the-fold images/video; preload the LCP image/font; subset fonts and use `font-display: swap/optional`.
- Interaction responsiveness (INP): keep the main thread free, break up long tasks, yield to user input, show immediate pressed/loading feedback within ~100 ms, optimistic UI for cheap reversible actions; prevent double submits (disable + spinner), restore on error.
- Loading UX: skeletons that match final layout for content regions; inline spinners/progress for short waits; avoid blocking full-page spinners; for long tasks show determinate progress and allow backgrounding/cancel; preserve state across navigations.
- Network resilience: timeout/retry with clear messages, offline banner + cached shell, draft preservation, avoid losing work on reload; test slow 3G/CPU throttling.
- Avoid intrusive interstitials/pop-ups that block content before value (search penalties + bad UX); unexpected new windows/tabs are hostile unless the user initiated them; warn on unsaved changes via `beforeunload` only when needed.

### Internationalization (i18n) & localization
- Use CSS **logical properties** (`margin-inline`, `padding-block`, `inset-inline-start`, `border-start-start-radius`) and `text-align: start`; set `dir="rtl"` for RTL locales; mirror directional icons (back, progress); test bidi text and numerals.
- Allow ~30–40% text expansion; avoid fixed-width buttons/containers and text baked into images; allow long-word wrapping (`overflow-wrap: anywhere` where safe, `hyphens`).
- Never concatenate translated fragments; use ICU MessageFormat / `Intl.*` for plurals, gender, ordinals, lists, dates, times, time zones, numbers, currency, relative times; `<time datetime>` for machine-readable dates.
- Don't restrict names/addresses to Latin characters or rigid formats; support international phone formats; localize examples, units, currencies, imagery.
- Language picker shows language names in their own language; persist selection; don't force IP-based redirects without an easy escape.

### Privacy, permissions & security UX
- Permission prompts (notifications, camera, mic, location, clipboard) only after a clear in-context explanation; handle denial; link to browser/site settings; never ask on page load.
- Consent: equal visual prominence for accept/deny, no pre-ticked optional consents, granular purposes, easy withdrawal; cookie banners shouldn't block content or use dark patterns.
- Auth: support password managers/passkeys, clear error messages, session timeout warning with extend, re-auth for sensitive changes, sign-out visible, delete account available.
- Treat user-generated and model-generated content as untrusted: render safely (escape HTML), sanitize markdown, external links `rel="noopener noreferrer"` with `target="_blank"`, warn about leaving the site where relevant.

### PWA & installability
- `manifest.webmanifest` (name, icons incl. maskable, `start_url`, `display`, `theme_color`, `background_color`); install prompt only after demonstrated value; don't nag.
- Service worker: offline shell + meaningful offline state; cache versioning; clear update-available flow; push notifications only with explicit value-based opt-in.
- Standalone window: handle safe areas, back/deep links, and system back (don't trap users); don't imitate iOS/Android chrome across platforms.

---

## 3. Component patterns (quick behavior, follow APG for exact keys)

| Pattern | Essential behavior |
|---|---|
| **Accordion / disclosure** | Trigger is `<button aria-expanded>` with `aria-controls`; content region; Enter/Space toggles; optional arrow-key navigation for grouped headings. |
| **Tabs** | `role="tablist/tab/tabpanel"`, roving tabindex; Left/Right/Home/End move; Enter/Space (or automatic activation) switches; `aria-selected`; panel labelled by tab. |
| **Menu button / menu** | Trigger `aria-haspopup="menu"` + `aria-expanded`; Enter/Space/ArrowDown open; Up/Down navigate, type-ahead, Esc closes and returns focus; Tab closes. Don't use ARIA menus for normal site navigation (use links/lists). |
| **Combobox / autocomplete** | Input with `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant` (or focus moves to options); filter as typed; Up/Down, Enter select, Esc close; announce results count. |
| **Dialog** | Native `<dialog>`/`role="dialog"` + accessible name (`aria-labelledby`); focus moves inside; trap Tab; Esc closes; restore focus to trigger; background `inert`; alertdialog for urgent confirmations. |
| **Alert / toast** | `role="alert"` only for urgent errors; `role="status"`/`aria-live="polite"` for toasts/status; don't steal focus; keep readable duration; actionable undo where relevant. |
| **Popover / tooltip** | Tooltip on hover **and** focus, `aria-describedby`, Esc dismiss, 1.4.13 dismissible/hoverable/persistent; popovers non-modal with `popover`/light dismiss and focus management. |
| **Select / listbox** | Prefer native `<select>` (especially mobile); custom listbox follows APG (arrows, Home/End, type-ahead, `aria-selected`, `aria-activedescendant`). |
| **Slider** | `role="slider"`, `aria-valuemin/max/now/text`; arrows, Home/End, PageUp/PageDown; visible value; text input alternative for precision. |
| **Table / data grid** | Real `<table>` with `<th scope>` and `<caption>`; sortable headers with `aria-sort`; responsive: allow horizontal scroll container with `role="region" tabindex="0"` + label, or transform to cards carefully; `role="grid"` only for interactive spreadsheets-like grids with full grid keyboard support. |
| **Carousel** | Controls visible, pause/stop, no autoplay on hover/focus, keyboard accessible, slides have labels; if content is a list, use a scroll-snap list instead. |
| **Date picker** | Text input with clear format/example and validation + calendar popover; keyboard navigation; avoid traps; allow typing. |
| **Tree / sidebar nav** | `aria-expanded`, tree roles and arrow keys if hierarchical; otherwise nested lists with links and disclosure buttons. |
| **File drop zone** | Accessible button + hidden file input; drag as enhancement; list files, progress, errors, remove; keyboard operable. |
| **Sticky header / bottom bar** | Don't obscure focused elements (2.4.11); use scroll-padding; keep height small on mobile; respect safe areas. |

---

## 4. SPA / app-like web considerations

- **Routing & history**: real URLs for every view, pushState/replaceState correctly, back/forward/refresh/deep link work, scroll restoration, 404 routes, loading boundaries; update document title and focus main heading on route change; announce route changes politely.
- **State**: preserve filters/scroll/input on back; avoid losing form data; sync shared state to URL query params where useful (shareable, restorable).
- **Auth/session**: handle expiry without losing work; redirect back after login; protect against open redirects; show clear session states.
- **Rendering**: SSR/streaming shells for fast LCP; hydration-safe markup; error boundaries with human-readable fallback and retry; skeletons per route.
- **Accessibility in SPAs**: manage focus after navigation and async updates; live regions for route/status changes; don't rely on page reloads to announce; ensure modals are portaled with correct `aria-modal`/inert; restore focus.

---

## 5. CSS & design tokens

- **Token architecture in CSS**: primitives → semantic → component; define on `:root`, override by theme (`[data-theme="dark"]` / `@media (prefers-color-scheme: dark)`), brand, density; consume via `var(--color-text-primary)`; avoid raw hex in components.
- Pair tokens with `color-scheme`; test `forced-colors` (use `Canvas`, `CanvasText`, `LinkText`, `ButtonText`, `Highlight`/`HighlightText`, system colors; avoid `background-image` hacks for icons; keep visible borders).
- Use logical properties, `gap` instead of margins where possible, container queries for components, `aspect-ratio`, `clamp()` for fluid type; avoid fixed heights; use `:focus-visible`; don't remove outlines globally.
- Example baseline:

```css
:focus-visible {
  outline: 2px solid var(--color-focus, #0b57d0);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- Source of truth for tokens can be W3C DTCG JSON (`*.tokens.json`) built to CSS/Swift/Compose/XML; see `design-systems.md`.

---

## 6. Web QA checklist

- [ ] Semantic landmarks, headings, one h1, page `<title>`, skip link, `lang`/`dir` set.
- [ ] Buttons are `<button>`, navigation is `<a href>`; no unsemantic clickable divs.
- [ ] Full keyboard pass: logical order, visible `:focus-visible`, no traps, Esc/Enter/Space/arrows behave, focus not obscured by sticky UI.
- [ ] Screen reader pass: names/roles/states, headings, lists, tables, errors, live announcements, dialogs (focus trap/return).
- [ ] Zoom 200%, reflow at 320 px / 400%, text-spacing overrides, long translations: no loss/clipping/2D scroll.
- [ ] Contrast 4.5:1 / 3:1; color not sole signifier; focus/disabled/placeholder/error states checked; forced-colors/high contrast works.
- [ ] `prefers-reduced-motion` honored; no autoplay audio/video; moving content >5 s has pause/stop/hide; no >3 flashes/s.
- [ ] Forms: persistent labels, correct autocomplete/input types, inline errors, focus first error, paste allowed, password managers/passkeys work.
- [ ] Touch targets ≥24×24 px (aim 44–48), hover-only content has focus/touch path, mobile viewport/dvh/safe areas handled.
- [ ] Performance: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1; skeletons/progress; no blocking spinners; errors/offline recoverable.
- [ ] i18n: no concatenated strings, RTL mirrored, dates/numbers/plurals via Intl, text expansion fits.
- [ ] SPA: URLs/back/refresh/deep links work, focus/title updated on route change, scroll/state restored.
- [ ] Privacy: permission prompts in context, consent equal-weight, no dark patterns; external links safe.
- [ ] PWA (if applicable): manifest/icons, offline state, update flow, install prompt timed well.
- [ ] Automated axe/Lighthouse checks clean; manual tests performed (automation alone is insufficient).
