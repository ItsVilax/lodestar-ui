# Motion, Transitions & Interaction States — Working Reference

Pattern-level motion and state design: how controls signal every state, how views/objects transition, how loading becomes content, and how micro-interactions confirm actions without blocking or distracting. Extends `visual-design.md` §6 and `production-craft.md` §3.4. Grounded in Material 3 / M3 Expressive, Apple HIG Motion, Fluent/WinUI connected animations, Carbon Motion, web platform (View Transitions, CSS scroll-driven animations), NN/g motion/state/skeleton research, and WCAG 2.2. Checked **December 2026**.

---

## 1. Principles & timing

- **Purpose test:** motion must (1) orient/maintain spatial context, (2) show continuity/relationship, (3) give feedback, (4) direct attention, or (5) express brand. If none, remove it (`visual-design.md` §6; Carbon Motion; Apple HIG Motion).
- **Productive vs expressive (Carbon):** productive motion is subtle/efficient for task focus and micro-interactions; expressive motion is reserved for occasional significant moments (page open, primary action, meaningful alerts/notifications). Don't make everything expressive (`visual-design.md` §6; Carbon Motion, updated 2026).
- **Timing tokens (Carbon reference):** fast-01 70 ms (button/toggle), fast-02 110 ms (fade), moderate-01 150 ms (small expansion/short move), moderate-02 240 ms (expansion/system communication/toast), slow-01 400 ms (large expansion/important notification), slow-02 700 ms (background dimming); duration grows with distance/size (`visual-design.md` §6; Carbon Motion).
- **Common web ranges:** micro-feedback 100–150/200 ms; small transitions (tooltip/dropdown/checkbox) 150–250 ms; medium (cards/sheets/page transitions) 250–400 ms; large/complex 400–600 ms; exits ~20–30% faster than entrances (`visual-design.md` §6; `web.md` §2). Follow platform tokens when they exist.
- **Easing:** enter → ease-out/decelerate; exit → ease-in/accelerate; moving/reordering on screen → ease-in-out/standard; progress/continuous loops → linear; springs/overshoot for expressive/gesture moments, not utility controls (`visual-design.md` §6; `web.md` §2; Material 3 easing/duration; M3 Expressive motion theming).
- **Responsiveness thresholds:** 0.1 s feels instant; ~1 s keeps flow; ~10 s is the limit of attention; show progress/cancel/background for longer waits (`interaction-patterns.md` §4; NN/g response-time research).
- **Quality test (Carbon):** purposeful, responsive, meticulous, unobtrusive — if average users notice it often, remove/minimize; works across screen sizes; reduced-motion/static alternative exists (`visual-design.md` §6; Carbon Motion).

---

## 2. Transition patterns

### 2.1 Navigation & container transitions

- **Material transition patterns** (apply by relationship, not decoration):
  - **Container transform** — element expands into a new surface (card → detail, FAB → sheet); preserves spatial relationship.
  - **Shared axis** — lateral/vertical movement between peer or sequential views (forward/back, tabs/steps).
  - **Fade through** — fade out + scale-in for unrelated destinations (e.g., top-level nav changes).
  - **Fade** — simple in-place content change without spatial relationship.
  See Material 3 › Transitions ([transition patterns](https://m3.material.io/styles/motion/transitions/transition-patterns), [applying transitions](https://m3.material.io/styles/motion/transitions/applying-transitions)).
- **M3 Expressive motion theming** uses spring physics and expressive easing for spatial/effect transitions with tokens; reserve expressive springs for hero moments, use calmer springs for routine UI (Material 3 › [M3 Expressive motion theming](https://m3.material.io/m3-expressive-motion-theming)).
- **Fluent connected animations** keep a shared element visually continuous between views (e.g., list item → detail header); avoid animating unrelated elements together (Microsoft Learn › [Connected animation](https://learn.microsoft.com/en-us/windows/apps/design/motion/connected-animation); [Fluent 2 Motion](https://fluent2.microsoft.com/design/motion)).
- **Apple:** use system transitions and standard navigation behaviors; custom transitions should preserve spatial context and not delay/block interaction; honor Reduce Motion (`apple-hig.md`; Apple HIG Motion).
- **Web View Transitions:** use the View Transitions API/CSS `view-transition-name` (with FLIP fallback/progressive enhancement) for shared-element continuity; feature-detect, keep navigation/back working, respect `prefers-reduced-motion`, and avoid animating large page content unnecessarily (Chrome › [View Transitions](https://developer.chrome.com/docs/web-platform/view-transitions/); W3C [CSS View Transitions](https://www.w3.org/TR/css-view-transitions-1/); `web.md` §2).
- **Choreography:** shared-element/container continuity for spatial change; stagger list items ~20–40 ms with capped total time; fade-through for context switches; don't animate everything at once; keep motion interruptible and gesture-following (`visual-design.md` §6).

### 2.2 Micro-interactions & gesture motion

- Immediate press/hover/focus feedback; duration short; feedback begins on touch-down/click, not after async work (`visual-design.md` §6; `interaction-patterns.md` §7).
- **Interruptible:** user input cancels/reverses motion; drag/gesture animation follows the pointer/finger 1:1, then settles/snaps with spring or standard easing; never trap the user in a long animation (`visual-design.md` §6; Apple HIG Motion; Material motion).
- **Success/error micro-moments:** confirm specific outcome with restraint; reserve celebration (confetti/particles) for meaningful milestones, respect reduced motion, never block dismissal or next action (`content-ux-writing.md` §3; `interaction-patterns.md` §4; WCAG 2.2.2).
- **State-change explanation:** animate layout/position changes to show cause/effect (item moved, panel opened, item added) but avoid decorative continuous loops; avoid layout-property animation (animate `transform`/`opacity`/`clip-path` for performance) (`visual-design.md` §6; `web.md` §2).
- **Haptics/sound:** complement visual feedback with short discrete cues; honor system settings; never the only feedback (`haptics-sound-and-voice.md`).

### 2.3 Loading → content transitions

- **Choose by wait length** (`interaction-patterns.md` §4):
  - <1 s: subtle inline progress/press state; avoid flashing spinners.
  - 1–10 s: skeleton matching final layout (content regions) or inline spinner/progress; keep UI interactive; don't show skeleton + spinner in the same region.
  - >10 s: determinate progress, cancel/backgrounding, notification/deep link when done.
- **Skeleton screens:** placeholder shapes mimicking the final layout for full-page/content loads reduce perceived wait and prevent layout shift; they are not for unknown layouts or tiny waits; avoid endless shimmer/CPU-heavy animation, especially under reduced motion (NN/g › *Skeleton Screens 101*, 2023/reviewed Sep 2026; `interaction-patterns.md` §4; `web.md` §2).
- **Transitions into content:** fade/reveal without shifting layout; reserve dimensions for images/fonts; keep partial content usable; don't replay entrance animations on every re-render; use `aria-busy`/status announcements appropriately (`accessibility.md` §4; `web.md` §2).
- **Optimistic UI:** for cheap reversible actions, update immediately, reconcile on server response, roll back visibly + explain on failure; for high-risk/irreversible actions show pending confirmation instead (`interaction-patterns.md` §4; `web.md` §2; `power-user-patterns.md`).
- **Progress:** real progress when measurable; no fake progress; multi-step shows steps and allows cancel/back; explain what is happening ("Exporting 128 photos…") (`interaction-patterns.md` §4; `content-ux-writing.md` §3).

---

## 3. Interaction states (systematic)

- **Button states (NN/g):** enabled/default, disabled, hovered, focused, pressed; plus loading and selected where applicable. Each state must be visually distinct and programmatically exposed where relevant (`aria-pressed`, `aria-disabled`, `aria-busy`/busy label) (NN/g › *Button States: Communicate Interaction*, 2025/2026; `interaction-patterns.md` §7; `web.md` §2).
- **State layers & tokens:** use systematic tokens/overlays for hover/pressed/focus/selected/disabled rather than ad-hoc colors; Material state layers, Carbon state steps, design-system tokens (`color-and-theming.md` §3; Material 3; Carbon).
- **Focus:** visible `:focus-visible` ring ≥2 px, ≥3:1 contrast, offset, never clipped/obscured by sticky headers/overlays; dialogs trap focus and return it; route changes move focus to main heading (`web.md` §2; WCAG 2.4.7/2.4.11; `accessibility.md`).
- **Disabled:** explain why or let users attempt with validation; don't rely on low contrast/opacity alone; keep readable text; use `aria-disabled` + tooltip/helper where needed (`interaction-patterns.md` §7; `accessibility.md`).
- **Selected/active:** show with more than color (check, fill, indicator, weight) and expose `aria-selected`/`aria-current`/`aria-pressed` (`web.md` §2; `accessibility.md`).
- **Loading in controls:** preserve label width/position; swap label/icon to progress with accessible busy state; prevent double-submit; don't remove the control from layout (`content-ux-writing.md` §3; `interaction-patterns.md` §4).
- **Error/invalid:** visual + text + icon, adjacent, programmatically associated, focus first invalid, preserve input (`global-and-input.md` §3; `accessibility.md`).
- **Drag/drop/selection:** pressed/grab, drag preview, valid drop target highlight, reorder indicators, keyboard alternative (WCAG 2.5.7); announce changes (`interaction-patterns.md` §13; `power-user-patterns.md`).
- **State matrix:** every component spec documents default/hover/focus-visible/pressed/selected/disabled/read-only/loading/error/invalid/dragged/indeterminate where relevant (`design-systems.md` §4; `checklists.md` §7).

---

## 4. Reduced motion & media

- Wrap non-essential motion in `@media (prefers-reduced-motion: no-preference)`; under `reduce`, remove parallax/auto-scroll/continuous/attention-seeking animation and shorten/spatial transitions to instant/opacity changes (`web.md` §2; `visual-design.md` §6).
- Honor platform settings: iOS/macOS Reduce Motion, Android "Remove animations", Windows "Show animations" off; provide in-app toggle for heavy effects where appropriate (`accessibility.md` §5).
- No scroll-jacking, auto-playing carousels without pause/controls, or auto-updating content >5 s without pause/stop/hide; no flashes >3/s; motion must not block input (`web.md` §2; WCAG 2.2.2/2.3.1).
- Media: no autoplay audio; captions/transcripts/audio description; accessible controls (`accessibility.md` §5).
- **Scroll-driven animations** (CSS `scroll()`/`view()` timelines): use as progressive enhancement for purposeful reveal/continuity, never as a prerequisite for content/action; disable under reduced motion; test performance (MDN/Chrome scroll-driven animations; `web.md` §2).

---

## 5. Implementation & QA

- Motion tokens in DTCG/DESIGN.md: duration, easing, spring parameters, state-layer opacities, elevation transition; components consume tokens (`design-systems.md` §3; `production-craft.md` §2.1).
- Prefer `transform`/`opacity`/`filter`/`clip-path`; avoid animating layout properties; use `will-change` sparingly; keep 60 fps and test low-end devices/CPU throttling; motion added to a page must not degrade INP (`web.md` §2; `design-engineering.md`).
- View Transitions/FLIP: feature-detect, progressive enhancement, no dependency for core navigation; preserve scroll/focus/back behavior (`web.md` §2/§4; Chrome View Transitions).
- Test: reduced motion on/off; all interaction states keyboard/touch/pointer; loading/empty/error transitions; skeleton vs spinner choices; no layout shift; screen reader announcements for async/state changes; dark/HC; low-end performance.

### Motion & state QA checklist

- [ ] Every animation passes the purpose test (orient/continuity/feedback/attention/brand) and is productive vs expressive by context.
- [ ] Transition pattern matches relationship (container/shared axis/fade through/fade/connected animation); spatial context preserved.
- [ ] Control states visible/systematic (default/hover/focus/pressed/selected/disabled/loading/error) and programmatically exposed.
- [ ] Focus visible/never obscured; dialogs trap/return focus; route changes announce/move focus.
- [ ] Loading choices match wait length; skeletons match final layout; no spinner/skeleton duplication or layout shift.
- [ ] Optimistic UI reconciles/rolls back; destructive/high-risk actions don't optimistic-apply blindly.
- [ ] Micro-interactions interruptible; gesture motion follows input; haptics/sound complementary and configurable.
- [ ] Reduced-motion/platform settings honored; no auto-play/scroll-jack/flash; media captions/transcripts.
- [ ] Motion tokens used; performance (transform/opacity, 60 fps, INP) verified; View Transitions progressive.

---

## 6. Sources

- **Material 3**: [Transitions — transition patterns](https://m3.material.io/styles/motion/transitions/transition-patterns), [Applying transitions](https://m3.material.io/styles/motion/transitions/applying-transitions), [Motion — how it works](https://m3.material.io/styles/motion/overview/how-it-works), [M3 Expressive motion theming](https://m3.material.io/m3-expressive-motion-theming); [Android Compose animation](https://developer.android.com/develop/ui/compose/animation/introduction).
- **Apple HIG**: [Motion](https://developer.apple.com/design/human-interface-guidelines/motion), Buttons, Progress indicators; Reduce Motion.
- **Microsoft/Fluent**: [Connected animation](https://learn.microsoft.com/en-us/windows/apps/design/motion/connected-animation), [Fluent 2 Motion](https://fluent2.microsoft.com/design/motion).
- **IBM Carbon**: [Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview/) (tokens, productive/expressive, evaluation checklist).
- **Web**: Chrome [View Transitions](https://developer.chrome.com/docs/web-platform/view-transitions/), [Scroll-driven animations](https://developer.chrome.com/docs/css-ui/scroll-driven-animations); MDN [Scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations), [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion); W3C [CSS View Transitions 1](https://www.w3.org/TR/css-view-transitions-1/).
- **NN/g**: *Button States: Communicate Interaction*; *Skeleton Screens 101*; *Progress Indicators*; *Animation Purpose in UX* / animation duration/usability research; *Microinteractions*; *Status Trackers*.
- **WCAG 2.2**: 2.2.1–2.2.2, 2.3.1, 2.3.3, 1.4.13, 2.4.7/2.4.11.
- Full URLs: `sources.md` + `sources-extensions.md`.
