# Material 3 & Android — Working Reference

Sources: [Material Design 3](https://m3.material.io/) (checked December 2026), [Android Design & Plan](https://developer.android.com/design), Android UI Design guides.

Current state:
- **Material 3 (M3)** is Google's open-source design system ("Material You"): color roles + dynamic color, adaptive layouts, 30+ components, accessibility, content design, plus guides for **Desktop, Watches, XR**, and usability.
- **M3 Expressive** (2025–2026) is the major evolution of M3: more expressive color/type/shape, **spring-based motion physics + motion theming**, new/updated components (e.g., button groups, split button, FAB menu, loading indicator, floating toolbar, expressive progress/carousel), backed by Google's usability research. Key pages: [Building with M3 Expressive](https://m3.material.io/building-with-m3-expressive), [M3 Expressive motion theming](https://m3.material.io/m3-expressive-motion-theming), [Usability overview](https://m3.material.io/foundations/usability/overview).
- **Android Design** maps M3 to platform surfaces: phones/tablets/foldables, [Wear OS](https://developer.android.com/design/ui/wear), [Android TV](https://developer.android.com/design/ui/tv), [Android XR](https://developer.android.com/design/ui/xr), Android for Cars.

---

## 1. Design values (how Material behaves)

- **Personal** — dynamic color (Material You) derives schemes from wallpaper, content, or user choice; UI adapts to the person.
- **Adaptive** — one system across compact phones, foldables, tablets, desktop windows, watches, XR, TV, cars; use window size classes and panes, not fixed device layouts.
- **Expressive** — color, type, shape, and motion communicate hierarchy, state, and emotion; expression must be intentional and never harm clarity or accessibility.
- **Usable / research-driven** — emphasize the most important action, reduce cognitive load, prevent errors, support accessibility; M3 Expressive tactics should guide attention and reinforce hierarchy.
- **Accessible by default** — 48 dp targets, scalable text, semantics, contrast, focus, reduced motion.

---

## 2. Foundations

### Accessibility
- Touch targets **≥48×48 dp**, with adequate spacing (~8 dp) between adjacent targets; make the whole row/card tappable where appropriate.
- Text uses **sp** (scales with font size); layouts use **dp**. Support font scale up to **200%**; never disable font scaling or use `dp` for text.
- Provide semantics for screen readers (TalkBack): content descriptions, roles, state, headings, custom actions, live regions; icon buttons need accessible names.
- Contrast: 4.5:1 normal text, 3:1 large text/UI; never rely on color alone (add icons/text/patterns); support high-contrast and color-correction settings.
- State must be programmatically exposed (selected, checked, expanded, disabled, error) and visually clear.
- Support keyboard/D-pad/switch access on large screens, TV, and desktop; visible focus; logical focus order; don't trap focus.
- Test with TalkBack, Switch Access, font/display size maxed, color correction, and "Remove animations".
- Reference: [M3 Accessible design](https://m3.material.io/foundations/accessible-design/overview), [Android accessibility](https://developer.android.com/guide/topics/ui/accessibility).

### Color
- Use **color roles**, not raw palette values. Core roles: `primary`, `on-primary`, `primary-container`, `on-primary-container`; `secondary…`; `tertiary…`; `error…`; `surface`, `surface-container-lowest/low/container/high/highest`, `on-surface`, `surface-variant`, `on-surface-variant`; `outline`, `outline-variant`; `inverse-surface`, `on-inverse-surface`, `inverse-primary`; `scrim`, `shadow`.
- Always pair a container role with its matching "on-" role to guarantee contrast.
- **Dynamic color**: wallpaper-derived scheme on Android 12+ (Material You), content-based and user-generated-source schemes; always provide a fallback brand scheme when dynamic color isn't available or is opted out.
- Contrast levels: standard / medium / high (accessibility); dark theme uses dark surface roles — elevation is expressed through lighter **surface containers** (tonal elevation) rather than heavy shadows; shadows are secondary.
- Dark theme: avoid pure black/white for large surfaces unless platform-required; desaturate accent colors appropriately; test images/icons; keep 4.5:1 contrast.
- Don't use semantic/error colors for decoration; limit accent usage to emphasize key actions.

### Typography
- **15-role type scale**: Display / Headline / Title / Body / Label × Large / Medium / Small. Baselines (sp): Display 57/45/36, Headline 32/28/24, Title 22/16/14, Body 16/14/12, Label 14/12/11 — use tokens, not hardcoded values.
- **M3 Expressive** adds emphasized styles (heavier weight, tighter tracking, larger size) and more flexible scales/variable fonts (Roboto Flex) to create hierarchy and emotion; use emphasis deliberately and sparingly.
- Roboto / Roboto Flex; sentence case by default; keep line heights generous; limit line length; line break sensibly with dynamic type.
- Avoid body text below 12 sp; keep high contrast; support text truncation rules (end ellipsis) and resizing; test in languages with long words.
- Use tabular figures where numbers align.

### Shape
- Shape scale: **none 0, extra-small 4, small 8, medium 12, large 16, extra-large 28 dp**; pill/full rounding is available for buttons/chips/FABs.
- Shape signals hierarchy and state (e.g., selected vs unselected, contained vs open); keep shape families consistent within a component group.
- M3 Expressive adds more shape variety and **shape morph** in transitions; use morph to show continuity/state change, not as idle decoration.
- Nested corners: inner radius should generally be ≤ outer radius; don't mix many radii arbitrarily.

### Motion
- Motion explains relationships, gives feedback, guides attention, and expresses hierarchy/emotion; keep it purposeful and interruptible.
- Tokens: easing (emphasized, standard, decelerate, accelerate) and duration (short 50–200 ms, medium 250–400 ms, long 450–600 ms, extra-long 700–1000 ms). Large/complex changes use longer, emphasized motion; small state changes use short.
- Transition patterns: container transform, shared axis, fade through, fade; M3 Expressive separates **spatial** motion (position/size/shape) from **effects** motion (color/opacity) and introduces **spring physics** (stiffness/damping) and **motion theming** for more expressive, continuous movement. Prefer spring-based spatial transitions for Expressive surfaces, with consistent physical behavior.
- Respect "Remove animations" / reduced motion: replace with crossfades or instant state changes; never rely on motion alone; no blocking or endless decorative motion; avoid >3 flashes/s; looping motion >5 s needs pause/stop.

### Layout
- **Window size classes / breakpoints**: compact **<600 dp**, medium **600–839 dp**, expanded **840–1199 dp**, large **1200–1599 dp**, extra-large **≥1600 dp**.
- **Panes**: single pane → list-detail → supporting pane / three-pane as width grows; canonical layouts: **list-detail**, **supporting pane**, **feed**.
- **Grids**: 4 columns on compact, 12 columns on larger widths; responsive margins/gutters (e.g., 16 dp compact, larger on wide screens); 4 dp baseline spacing; common spacing 4/8/12/16/24/32/48/64 dp.
- **Scaffold**: top app bar, navigation bar/rail/drawer, FAB placement, content insets; draw edge-to-edge on modern Android and apply insets for system bars, display cutouts, gesture area, and IME/keyboard.
- **Density**: density scale 0 (default) down to −3 for data-dense desktop/large-screen surfaces; adapt spacing, row heights, and type roles — never shrink touch targets below 48 dp on touch devices.
- **Desktop**: hover, pointer cursors, tooltips, keyboard navigation, multi-select, context menus, resizable windows, max content width; don't stretch mobile layouts across wide screens.
- **Foldables**: use window size classes + hinge/posture info; keep critical content off the hinge; support tabletop mode, multi-window, and continuity on fold/unfold.

### Interaction & states
- States: enabled, disabled, hovered, focused, pressed, dragged, selected; **state layers** overlay content/containers: hover ~8%, focus ~10%, pressed ~10%, dragged ~16% (disabled container ~12%, disabled content ~38%). Always show a visible focus indicator with ≥3:1 contrast.
- Inputs: touch (primary), mouse, keyboard, stylus, trackpad, D-pad (TV), voice; support hover/tooltip only as enhancement.
- Gestures: tap, long press (selection/context menu), swipe (dismiss/navigate), drag, pinch, scroll; don't conflict with system gestures (back gesture from edges, notification shade, home); always provide visible affordances and alternatives.
- **System back**: must go to the previous screen/state and save state before exit; support **predictive back** animations so users see the destination; don't intercept back to show exit confirmations unless necessary (and never on Android 12+ back gesture at root without care).
- **Selection**: long-press enters selection mode with a contextual action bar; checkboxes for multi-select; clear selection on back.
- **Haptics/audio**: use standard haptic feedback; respect system settings; handle audio focus and interruptions.

### Content design
- Clear, concise, useful; sentence case; active voice; write to the user ("you"), lead with the point; specific verbs for actions.
- Content design covers global writing (word choice, grammar/punctuation, UI text best practices), notifications, alt text, text resizing and truncation.
- Labels are persistent (not placeholder-only); error text is specific and actionable; empty states explain + next step.
- Write for localization: avoid concatenation, support text expansion, use ICU plurals; don't put text in images.
- Reference: [M3 Content design](https://m3.material.io/foundations/content-design/overview).

---

## 3. Components — when to use and key rules

### Buttons & actions
| Component | Use | Key rules |
|---|---|---|
| **Filled button** | Highest emphasis; main action | One per region; specific verb label; optional leading icon; ≥48 dp height/target. |
| **Filled tonal button** | Secondary/medium emphasis | Pairs with filled; tonal container; still clear hierarchy. |
| **Elevated button** | Alternative medium emphasis (needs shadow) | Use sparingly when shadow adds needed separation. |
| **Outlined button** | Medium emphasis / alternative | Outline provides contrast on busy backgrounds; not for primary when filled is available. |
| **Text button** | Lowest emphasis, inline/tertiary actions | Use for optional actions, dialogs' secondary/cancel; not for primary commit. |
| **FAB** | Single, frequent, primary constructive action on a screen | One per screen; not for navigation; extended FAB when text improves clarity. |
| **FAB menu** (Expressive) | FAB with 2–4 related actions | Clear labels; open state visible; don't hide the main FAB action. |
| **Icon button** | Compact icon-only action (standard/filled/filled tonal/outlined) | Must have accessible name + tooltip; toggle variants show selected state. |
| **Segmented button** | 2–5 mutually exclusive options / compact view switch | Single- or multi-select; not primary navigation; keep labels short. |
| **Split button / button group** (Expressive) | Related actions with a primary + alternatives | Primary action stays dominant; menu affordance clear; avoid long menus. |
| **Chips** | Assist, filter, input, suggestion | 32 dp height; use for filters/tokens/suggestions; check selected state; don't use as decoration. |

### Containment
- **Cards** (elevated, filled, outlined): group related content and actions around one subject; avoid nesting cards; whole-card tap needs clear affordance; keep cards scannable.
- **Lists**: single-column, 1–3 lines per item; leading/trailing icons; selection and reordering; dividers optional; avoid nested scrolling; use list items consistently.
- **Carousel** (M3 / Expressive): horizontally browse related items; show peek of next item; support reduced motion; not for critical single actions.
- **Bottom sheets**: **modal** for temporary tasks/options (scrim, drag handle, height detents, swipe dismiss); **standard** for persistent supporting content; don't put critical alerts in sheets.
- **Side sheets**: standard/modal supporting content on large screens.
- **Toolbars** (incl. floating toolbar, Expressive): contextual actions near selection/content on larger screens; keep frequent actions visible; overflow for others.
- **Dividers**: group/separate; use sparingly; inset appropriately.

### Navigation & search
- **Navigation bar** (compact widths): 3–5 top-level destinations, icon + label always visible, selected state; don't use for secondary actions.
- **Navigation rail** (medium/expanded): 3–7 destinations, icon + label, optional FAB at top; collapsible? keep labels visible.
- **Navigation drawer**: modal (temporary, compact) or standard (permanent, large screens) for many destinations; selected state; header/account area.
- **Top app bar**: small, medium, large, center-aligned variants; title, navigation icon, 1–3 actions; large app bars can collapse on scroll; keep content hierarchy clear.
- **Tabs**: primary tabs for peer views inside a page; secondary tabs for subviews; short labels, selected indicator; scrollable if many; don't mix tabs and drawer for the same hierarchy level.
- **Search**: search bar (entry point) → search view (expand with suggestions/results/filters); recent searches, suggestions, scopes; clear/cancel; helpful no-results; preserve state.
- **Back**: system back; top app bar back arrow only when it doesn't duplicate system navigation unexpectedly (Android convention: system back is primary; show up-arrow on non-root when appropriate).

### Feedback & status
- **Dialogs** (basic, full-screen): blocking decisions or short critical tasks; title + concise body + 1–3 text actions; primary at end, destructive in error color; don't stack; full-screen dialog for complex modal flows with Save/Dismiss.
- **Snackbars**: brief low-priority feedback or undo; 4–10 s auto-dismiss; optional one action; not for critical errors requiring decisions (use inline errors/dialogs).
- **Progress indicators** (linear/circular, determinate/indeterminate, expressive wavy): show for waits; indeterminate only when duration is unknown; keep UI interactive; use labels where helpful.
- **Loading indicator** (Expressive): expressive animated indicator for short loads; still respect reduced motion and use simple fallback.
- **Badges**: small count/status overlays on icons; don't rely on badges alone; cap numbers ("99+").
- **Tooltips**: brief text on hover/focus/long press; not for essential-only info; accessible.

### Selection & input
- **Checkboxes**: multi-select or single acknowledge; label clickable; indeterminate state for partial selection.
- **Radio buttons**: single choice from 2–5 visible options; don't use for on/off (use switch).
- **Switches**: immediate on/off setting; label + state; avoid for multi-choice; announce state.
- **Sliders**: continuous/discrete values; show current value; range sliders for min–max; keyboard/D-pad accessible.
- **Text fields** (filled/outlined): persistent label, supporting text, character count, error text, leading/trailing icons; don't use placeholder as label; validate on blur/submit; inline errors; correct keyboard type/autofill.
- **Date & time pickers**: docked/modal/input variants, date ranges; constrain invalid dates; clear selection; large touch targets; desktop variants use pointer/keyboard.
- **Menus**: action lists; icons + text; grouped sections; checkable items; destructive at end; don't use as primary navigation on phones; expose via overflow/menu button.
- **Chips as input**: multi-value tokens with clear removal.

### Expressive components to know
Button groups, split button, FAB menu, loading indicator, floating toolbar, expressive progress indicators, carousel updates, shape morph, background blur for floating layers, emphasized typography. Apply them only when they improve clarity, emphasis, or emotional tone — not as a skin.

---

## 4. Patterns & Android platform specifics

### Navigation & flows
- Decide top-level destinations (3–5 on phones) and use nav bar; use rail/drawer as width grows; deep links open the right destination with a sensible back stack.
- Keep state across back navigation, configuration changes, and process death (remember/restore scroll, filters, form input).
- Use system back / predictive back; don't add "are you sure you want to exit?" dialogs at root unless necessary.
- Transitions should show hierarchy (child enters from parent, shared elements for continuity); respect reduced motion.

### Edge-to-edge & insets
- Modern Android apps draw edge-to-edge behind status bar, navigation bar, and cutout; apply window insets to scrollable content, bars, FABs, and bottom sheets; handle IME/keyboard insets; ensure icon contrast against content (scrim if needed).
- Don't hardcode status bar heights; respect gesture navigation area and 3-button navigation differences.

### Adaptive / large screens / foldables
- Resize, don't stretch: change panes, columns, max content widths, and navigation patterns at breakpoints.
- Foldables: check hinge features/postures (`WindowManager` APIs); avoid content across the hinge; support tabletop posture (controls vs content); handle fold/unfold continuity.
- Support multi-window/split-screen; pause/resume media; don't force fixed orientation if the app can adapt.
- Support mouse/trackpad/keyboard: hover, tooltips, pointer icons, keyboard shortcuts, context menus, drag & drop, precise selection.
- Large-screen quality: avoid full-width single-column lists; use side navigation, list-detail/supporting panes, dialogs for quick tasks, drag & drop.

### Permissions & privacy
- Request runtime permissions **in context** after explaining the benefit; don't dump multiple prompts at launch; handle denial and "don't ask again" with a fallback + link to Settings.
- Use scoped solutions: **Photo Picker** instead of broad storage access; approximate location when sufficient; notification permission (Android 13+) when the user expects notifications.
- Background location, contacts, microphone/camera need clear justification; privacy indicators and data-safety disclosures must match behavior.

### Notifications
- Use notification channels with clear names and importance; respect user settings/Do Not Disturb.
- Make notifications timely, actionable (actions/reply), deep-linked, grouped by conversation/topic; avoid spam/promotional abuse; ask permission when value is clear.

### Widgets
- Glanceable, resizable, support dynamic color/M3 theming and dark mode; deep link into the relevant screen; update efficiently; support accessibility labels.

### Gestures, haptics, audio
- Follow standard gestures; custom gestures need onboarding and alternatives; never break system edge gestures.
- Haptic feedback on meaningful actions (toggle, long-press, drag start/end, errors) — respect system settings.
- Audio: manage focus, pause on interruption, handle becoming "noisy", respect mute/volume.

### Wear OS
- Very small, round displays: prioritize one or two key pieces of info per screen; glanceable; short interactions.
- Material 3 for Wear: chips for suggestions/voice input, buttons, cards, progress; scrolling lists; swipe-to-dismiss/edge-to-edge; dark backgrounds; Always-On ambient states.
- Keep tap targets large; avoid dense text and complex forms; use voice input and complications/tiles; support reduce motion and TalkBack.

### Android TV
- 10-foot UI, landscape 16:9: focus-based navigation with D-pad; strong, obvious focus states; simple rows/grids; minimal chrome; safe margins/overscan.
- Don't require touch or pointer; support remote keys (Back, Home, DPAD, Enter, Media); make text large and readable; search/voice for input; leanback experiences.

### Android XR
- Spatial panels and orbiters; support hands/eyes/voice input and controllers where applicable; keep content legible at distance and comfortable (avoid rapid motion, extreme angles, crowding).
- Use Material XR guidance (`m3.material.io/foundations/xr`) and Android XR design; plan for immersion levels, recentering, and transitions between spatial and 2D modes.

### Android Auto / cars
- Optimize for driving: glanceable, voice-first, minimal text/interaction, large targets, dark surfaces, no video/games; follow Android for Cars design and driver-distraction rules; handle connection loss/phone lock gracefully.

---

## 5. M3 Expressive — when and how to apply

- Use expressive tactics to **emphasize what matters**: clear hierarchy, confident color, expressive type roles, shape, and spring motion that explains transitions.
- Prefer expressive components/motion for brand moments, hero actions, state changes, and onboarding — not everywhere; avoid "expressive noise".
- Use **shape morph** and **spring physics** only for transitions with clear continuity; keep controls responsive and interruptible; honor reduced motion (crossfade/instant).
- Use **background blur** for floating layers to separate from content; verify contrast/legibility and performance.
- Keep accessibility intact: contrast, targets, type scaling, reduced motion, screen-reader semantics.
- Test on low-end devices for motion/performance; review research guidance in "Building with M3 Expressive" and "Applying M3 Expressive".

---

## 6. Tokens (Material naming model)

- **Global reference tokens** (`md.ref.*`): raw palette/values, e.g. `md.ref.palette.primary40`.
- **System/alias tokens** (`md.sys.*`): roles consumed by components — color (`md.sys.color.primary`, `on-surface`), typescale (`md.sys.typescale.body-large`), shape (`md.sys.shape.corner.medium`), motion (`md.sys.motion.easing.emphasized`, durations), elevation.
- **Component tokens** (`md.comp.*`): e.g. `md.comp.filled-button.container.color`.
- Use `sp` for text and `dp` for layout; get color schemes from [Material Theme Builder](https://material-foundation.github.io/material-theme-builder/); never hardcode raw palette values in components.
- Support light/dark and contrast levels through schemes; when dynamic color is enabled, provide a brand fallback.

---

## 7. Android QA checklist

- [ ] Material 3 components used with correct hierarchy (one filled/primary button per region; FAB only for a single constructive action).
- [ ] 48×48 dp touch targets; spacing between targets; reachable primary actions on large phones.
- [ ] Edge-to-edge insets handled (status/nav bars, cutout, IME); content not obscured; system bar icons legible.
- [ ] Predictive back/system back works; state preserved across back, rotation, process death; no accidental exits.
- [ ] Window size classes adapted (compact → medium → expanded → large → XLarge); panes used; no stretched phone layout.
- [ ] Foldable hinge/postures handled; continuity on fold/unfold.
- [ ] Font scale up to 200% works; text uses sp; no clipped labels; dynamic type/display size tested.
- [ ] TalkBack: labels, roles, states, headings, custom actions; focus order logical; icon buttons labeled.
- [ ] Contrast (4.5:1 / 3:1), color not sole signifier, high-contrast/color-correction settings tested.
- [ ] Dark theme via surface roles; dynamic color + fallback brand scheme tested.
- [ ] Reduced motion ("Remove animations") respected; no blocking/looping motion.
- [ ] Search, empty, loading, error, offline states designed; snackbar has undo for reversible destructive actions.
- [ ] Runtime permissions requested in context; rationale shown; denial handled; Photo Picker used instead of storage permission.
- [ ] Notifications: channels, permission timing, actions, deep links, no spam.
- [ ] Gestures don't conflict with system; drag has non-drag alternative; haptics appropriate.
- [ ] Desktop: hover/tooltip/keyboard/context menu/drag & drop supported; density appropriate.
- [ ] Wear OS / TV / XR / Auto variants follow their specific interaction constraints.
- [ ] M3 Expressive elements used purposefully; accessibility and performance verified.
