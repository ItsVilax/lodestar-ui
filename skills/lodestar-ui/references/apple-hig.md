# Apple Human Interface Guidelines — Working Reference

Source of truth: [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) (checked December 2026).
Current highlights: **Liquid Glass** materials, **Generative AI** guidance, **Designing for iPhone Duo** (dual-display foldable), plus all classic platforms (iOS, iPadOS, macOS, tvOS, visionOS, watchOS, games).

HIG structure: **Getting started → Foundations → Patterns → Components → Inputs → Technologies**.

---

## 1. Design principles (HIG, verified)

| Principle | Meaning | Practical application |
|---|---|---|
| **Purpose** | Make something meaningful. | Start from what matters to people; focus on making the important features great; find new ways to solve the problem rather than re-creating existing solutions. |
| **Agency** | Let people do things their own way. | Stay out of the way; don't lock people into flows/modes; guided flows are skippable/escapable; build in forgiveness so mistakes are easy to recover from without losing time or work. |
| **Responsibility** | Act in people's best interest. | Safety and privacy by default; be transparent about what the product does and why; ask for permissions with a clear rationale; collect only what's needed and guard data from misuse. |
| **Familiarity** | Build on what people know. | Ground experiences in established physical and digital patterns; apply them consistently. |
| **Flexibility** | Adapt to diverse contexts and needs. | Support different devices, input methods, text sizes, abilities, and perspectives; acknowledge experiences other than your own. |
| **Simplicity** | Be clear and direct. | Remove the unnecessary; every element earns its place; organize logically and make navigation straightforward. |
| **Craft** | Care about every detail. | Polish typography, spacing, copy, states, motion, edge cases; details signal care. |
| **Delight** | Make it human. | Design for the right emotions at the right moment — satisfying, enriching, a joy to use — without sacrificing clarity or agency. |

Use these to weigh trade-offs and justify decisions; HIG explicitly says there is no single right way to apply them.

---

## 2. Foundations — rules that apply across Apple platforms

### Accessibility (HIG › Accessibility)
- Support system accessibility features: **VoiceOver, Dynamic Type, Reduce Motion, Reduce Transparency, Increase Contrast, Differentiate Without Color, Button Shapes, Switch Control, Voice Control, AssistiveTouch**, captions/SDH, audio descriptions.
- Every control needs an accessible label, correct traits, value/state, and hint where needed; custom controls must expose accessibility.
- Never rely on color, shape, or position alone; provide text/shape alternatives.
- Minimum touch target: **44×44 pt**.
- Test with Accessibility Inspector and real assistive technologies; test large Dynamic Type sizes and long strings.

### App icons
- Supply one high-resolution icon (typically **1024×1024 px**); the system applies the rounded mask — **don't pre-round** or add your own mask, and avoid transparency.
- Keep it simple and recognizable at small sizes; no photos/screenshots, no Apple hardware replicas, no Apple symbols (SF Symbols), no unnecessary text; provide dark/tinted variants where supported.
- Don't replicate system UI or other apps' icons.

### Branding
- Put content and usability first; express brand through color, typography, imagery, illustration, and motion.
- Use accent color and custom brand assets intentionally; don't override established platform conventions or copy another brand's identity.
- Branding should feel integrated, not pasted on (avoid repeated logos and splash screens without value).

### Color
- Prefer **semantic/system colors and asset catalogs** with light/dark/high-contrast variants; avoid hardcoding raw colors.
- Use an accent color to indicate interactivity/brand; keep functional colors (red for destructive, etc.) consistent.
- Verify contrast: 4.5:1 normal text, 3:1 large text/UI components; test Increase Contrast and Differentiate Without Color.
- Color must never be the only signifier (pair with text, icon, shape, or position).

### Dark Mode
- Use semantic colors that adapt automatically; elevate surfaces with lighter surface colors rather than heavy shadows; avoid extreme pure-white-on-pure-black for large areas where it causes halation — rely on system backgrounds.
- Provide dark variants for custom images/illustrations; don't simply invert; check contrast, icons, and disabled states in both modes.
- Let users choose System / Light / Dark where appropriate and update live.

### Icons
- Use **SF Symbols** for UI glyphs: match weights and scales, use the same symbol family consistently; use the filled variant for selected states where the platform does (e.g., tab bars).
- SF Symbols are **not** for app icons, logos, or brand marks.
- Icon-only controls need accessibility labels; on pointer platforms add tooltips; use familiar metaphors, avoid ambiguous or culturally specific imagery.

### Images
- Provide resolution-appropriate assets and preserve aspect ratio; never upscale or distort; use placeholders/skeletons while loading.
- Write meaningful VoiceOver descriptions; mark decorative images as decorative.
- Avoid images of text; localize imagery where needed; support dark appearance where relevant.

### Inclusion
- Use inclusive, respectful language and imagery; avoid stereotypes and exclusionary defaults.
- Consider diverse abilities, cultures, ages, body types, and contexts; test with diverse users.
- Prefer inclusive defaults (e.g., don't require gendered titles; don't assume ability to use gestures).

### Layout
- Respect **safe areas**, layout margins, and readable width; content should never be obscured by bars, the keyboard, Dynamic Island, display cutouts, or the home indicator.
- Use adaptive layouts (size classes, stacks, split views, flexible grids) that work across devices, orientations, window resizing, Dynamic Type, and long localized text.
- Support edge-to-edge content where appropriate, while keeping controls in safe, reachable areas; use system containers.
- On iPadOS/macOS support resizable windows and multitasking without losing state.
- Keep hierarchy obvious: one primary focus per screen/region; consistent alignment and spacing.

### Materials (HIG › Materials)
Apple platforms have **two kinds of materials**: **Liquid Glass** and **standard materials**.

**Liquid Glass** (current Apple design language, introduced in the 2025 OS releases):
- A dynamic translucent material for controls and navigation that float in a **functional layer** above content; it creates hierarchy between controls and content, letting content scroll and peek through beneath.
- **Don't use Liquid Glass in the content layer** (e.g., as a background for content/cards).
- Use it for navigation/controls/functional elements (toolbars, tab bars, buttons, floating controls); let system components adopt it automatically and avoid glass-on-glass stacking.
- Ensure legibility over varied/busy content; use tint sparingly and only to aid meaning; test Reduce Transparency and Increase Contrast where it becomes more opaque/solid.
- Use sparingly — overuse destroys hierarchy and legibility.

**Standard materials**:
- Blur/translucency for backgrounds, sidebars, popovers, and controls that need to feel connected to content; use vibrancy for text on materials; don't put primary content on a material that hurts readability.
- Prefer system materials/colors; respect Reduce Transparency and Increase Contrast.

### Motion (HIG › Motion)
- Motion is purposeful: orient, inform, give feedback, show relationships, and add delight — never decoration that delays tasks.
- Use fluid, interruptible, system-consistent transitions; keep durations short for frequent interactions, longer for larger spatial changes.
- **Respect Reduce Motion**: replace zoom/slide/parallax with crossfades or instant changes; disable symbol effects/auto-animation.
- Don't use motion as the only feedback; don't block input; avoid gratuitous loops; avoid motion that can cause discomfort (especially in visionOS).
- Use system transitions, symbol effects, and matched geometry where available.

### Privacy (HIG › Privacy)
- Request data/access **at the moment of use**, in context, with a clear benefit statement before the system permission prompt.
- Collect the minimum needed; avoid asking for permissions you don't use; handle denial gracefully with a working fallback and an explanation of what is lost.
- Be transparent about what data is collected, where it goes (on-device/cloud/third parties), and why; keep privacy labels accurate.
- For sensitive actions, re-authenticate with Face ID/Touch ID/Optic ID or passcode; protect data on lock screen and in app switcher snapshots.

### Right to left
- Mirror layouts, navigation transitions, and directional icons (back arrows, progress) for RTL; use leading/trailing semantics instead of left/right.
- Don't mirror media, charts, clocks, or numerals unless locale conventions require it; test truncation and mixed-direction text.
- Localize heights/widths for text expansion and use natural alignment.

### SF Symbols
- Use the SF Symbols app/library; choose consistent weights/scales; use rendering modes (monochrome, hierarchical, palette, multicolor) and variable color meaningfully.
- Symbol effects (bounce, pulse, variable color, replace, etc.) communicate state or events; use sparingly, respect Reduce Motion, and don't rely on them alone.
- Every symbol-only control needs an accessibility label; never use SF Symbols in app icons or logos.

### Spatial layout (visionOS)
- Design for windows, volumes, and immersive spaces; place content at comfortable viewing distances and eye heights; avoid forcing sustained neck/arm strain.
- Use depth, materials, and lighting to create hierarchy; respect the user's surroundings and immersion level; provide ornaments for controls.
- Keep text legible, support Dynamic Type and accessibility features; avoid rapid/accelerated camera or peripheral motion; ease transitions.

### Typography (HIG › Typography)
- Use the system fonts: **SF Pro** (default), **New York** (serif), **SF Mono** (monospaced), **SF Pro Rounded** (optional).
- Use **Dynamic Type** text styles (Large Title → Caption 2); iOS Body is **17 pt**. Support the largest accessibility sizes; don't set fixed font sizes where Dynamic Type should work.
- Avoid very light weights and tiny text; keep line lengths readable; truncate with ellipsis and ensure meaning survives; test long strings/localization.
- Preserve hierarchy through size, weight, and color; don't overuse all-caps or bold.

### Writing (HIG › Writing)
- Words are interface: use clear, direct, useful language; lead with the most important information; write in a conversational, blame-free tone.
- Be consistent with terminology; use specific verbs for buttons; keep alerts short and actionable.
- **Capitalization**: adopt rules that fit your app's style and apply them consistently per UI element type — title case reads more formal, sentence case more casual (e.g., title case for all alerts or sentence case for all headlines). Follow the Apple Style Guide for Apple terms and style.
- Prefer plain language over jargon; localize with room for expansion; don't use directional language that breaks in RTL.

---

## 3. Patterns — rules of thumb

- **Charting data**: clear title, labeled axes/units, accessible colors and labels, support VoiceOver/audio graphs and a text/table alternative; avoid 3D and chartjunk; adapt to size and Dynamic Type.
- **Collaboration & sharing**: clear ownership/permissions, system share sheet, presence indicators, conflict handling, and privacy controls.
- **Drag and drop**: use for direct content manipulation; show valid drop targets and feedback; support multi-item drag and spring-loading; always provide a non-drag alternative for accessibility (menus/buttons/keyboard).
- **Entering data**: minimize typing (defaults, pickers, autofill, correct keyboard types/content types); persistent labels; inline validation; preserve input; support Dynamic Type/keyboard.
- **Feedback**: acknowledge actions; use progress for waits; haptics/audio subtly and respectfully; confirm important outcomes; avoid noisy success alerts.
- **File management**: use system document pickers, iCloud/documents-in-place, autosave, conflict/version handling, clear file states.
- **Going full screen**: hide chrome, make exit obvious, restore state, support gestures/controls.
- **Launching**: launch fast, show meaningful content quickly, skip unnecessary splash/sign-in; restore state; make onboarding skippable; handle first-launch empty state.
- **Live-viewing apps** (Live Activities, Dynamic Island, Lock Screen): glanceable, timely, update efficiently; hide sensitive data on the Lock Screen; deep link into the app.
- **Loading**: show progress if work takes more than a few seconds; prefer determinate progress; skeletons/placeholders that match final layout; keep the app interactive; allow cancel/background for long tasks.
- **Managing accounts**: minimize sign-up friction (Sign in with Apple where appropriate), explain benefits, support passkeys/system auth, easy sign-out and account deletion, handle errors.
- **Managing notifications**: ask in context, explain value, provide granular controls, respect Focus modes, make notifications actionable and deep-linked; don't over-notify.
- **Modality**: use only when necessary (critical info, confirmation, focused task); always provide a clear exit; avoid stacking modals; confirm discarding unsaved changes.
- **Multitasking** (iPadOS): support multiple windows, resizing, Split View/Slide Over, state restoration, drag & drop, interruptions; don't assume full-screen.
- **Offering help**: contextual, brief, searchable; put help where confusion occurs; don't interrupt with unsolicited tips.
- **Onboarding**: only what's needed to get started; value first; interactive, skippable, revisit-able; ask permissions later in context.
- **Playing audio / haptics / video**: respect the silent switch/mute and audio session rules; standard haptics; system video controls, AirPlay, PiP, captions, audio descriptions; pause/resume on interruptions.
- **Printing**: use the system print UI, previews, paper sizes, and cancel.
- **Ratings & reviews**: ask only after a positive moment, never mid-task; use the system review prompt; limit frequency; allow "Not now".
- **Searching**: place search where expected; offer recents, suggestions, scopes; clear/cancel easily; show helpful no-results; preserve query/state; support keyboard.
- **Settings**: keep frequent options in-app; use the system Settings app for system-level/rarely changed/account settings; group by users' mental models; toggles apply immediately; confirm destructive changes; sensible defaults.
- **Undo and redo**: support undo for editing/destructive actions; use system undo (shake to undo on iOS, Edit › Undo, ⌘Z); label undo specifically ("Undo Delete"); support redo.
- **Workouts** (watchOS/iPhone): fast start, glanceable live metrics, safe pause/end, haptics, Always-On support, accessibility.

---

## 4. Components — selection and usage rules

### Content
- **Charts**, **image views**, **text views**, **web views**: use system components; avoid web views when native content is expected; ensure accessibility.

### Layout and organization
- **Lists**: standard single-column and grouped/inset-grouped lists; selection, swipe actions, reordering, disclosure indicators; keep rows scannable; use system list styles.
- **Tables** (macOS): sortable columns, resizable widths, selection, context menus.
- **Column/box/stack views, split views, tab views, scroll views**: use for layout structure; support resizing, Dynamic Type, RTL; avoid nested scrolling in the same axis.
- Use standard containers and safe areas instead of manual absolute positioning.

### Menus and actions
- **Buttons**: roles — filled (primary), tinted (secondary), gray (secondary neutral), plain (low emphasis); use one prominent button per view/region; label with a verb; keep ≥44×44 pt hit area.
- **Toolbars**: group frequent actions; icons with labels where possible; overflow for secondary actions; customize for macOS/iPadOS.
- **Context menus**: long-press/secondary-click; show previews; keep actions consistent with the app; place destructive actions last and in red; don't hide essential actions only in context menus.
- **Edit menus** (text selection): include Cut/Copy/Paste/Look Up/Share/Edit as appropriate.
- **Menus / pop-up / pull-down buttons**: use for commands/options; checkmarks for current state; submenus sparingly; destructive actions red; don't use menus as primary navigation on iOS.
- **Activity views**: system share sheet for sharing actions; don't reinvent share.

### Navigation and search
- **Navigation bars**: clear title, back button, compact trailing actions; large titles on iOS collapse on scroll; avoid crowding; never remove the standard back behavior.
- **Tab bars**: 2–5 top-level destinations on iPhone; icons + short labels; filled icon for selected; keep labels stable; overflow to "More"/menu or sidebar on larger devices as the platform adapts.
- **Sidebars** (iPadOS/macOS): top-level navigation/source lists; support collapse/resize, keyboard navigation, selection state.
- **Search fields**: clear, cancel, scopes, suggestions; place in nav bar or dedicated tab/search area as the platform recommends; don't hide search in a menu.
- **Token fields**: multi-value input via chips/tokens; keyboard support; accessible removal.

### Presentation
- **Alerts**: only for critical information/confirmations; title + short message; 1–2 buttons preferred; specific button labels (not "OK" for destructive choices); normal action first, destructive red and explicit.
- **Action sheets** (iOS): lists of choices incl. destructive; Cancel at the bottom; on iPad adapt to popover.
- **Sheets**: focused tasks, scoped content; detents (medium/large/custom); grabber and swipe-to-dismiss; confirm discarding changes; avoid critical alerts in sheets.
- **Popovers** (iPadOS/macOS): transient options/details anchored to a control; adapt to sheets on compact iPhone layouts.
- **Windows** (macOS/iPadOS): resizable, minimum sizes, title bar/toolbars, state restoration, multiple windows, full screen, standard window controls.
- **Page controls**: dots for pagination within a flat content set; not for primary navigation; support VoiceOver.

### Selection and input
- **Text fields**: persistent label (not placeholder-only), placeholder as example, clear button, correct keyboard type, autofill/content types; inline errors; support Dynamic Type.
- **Switches**: binary on/off with immediate effect; label left/top, state right; never use for multi-choice.
- **Segmented controls**: 2–5 mutually exclusive options; not for navigation; keep labels short.
- **Pickers** (wheel, inline, menu, date/time): use for constrained choices; avoid making users scroll long lists; support keyboard/accessibility.
- **Sliders**: continuous values with visible value/min-max; steppers for precise increments; text fields for exact entry where appropriate.
- **Combo boxes / color wells / image wells / token fields**: provide clear affordances, defaults, validation.

### Status
- **Progress views**: determinate when measurable; indeterminate when not; label what is happening; allow cancel for long tasks.
- **Activity rings, gauges, rating indicators**: glanceable, accessible values/text alternatives.

### System experiences
- **Widgets**: glanceable, sized family variants, deep link into relevant content; update thoughtfully; accessibility labels.
- **Live Activities / Dynamic Island**: show live progress/status; avoid sensitive info on Lock Screen; support multiple states.
- **Complications** (watchOS): concise, timely, deep link, support all complication families.
- **Controls** (Control Center/Lock Screen), **App Clips**, **notifications**, **status bars**: use system bars; don't custom-draw status bar; ensure dark/light content contrast.

---

## 5. Inputs and gestures

- **Standard gestures**: tap, swipe, drag, pinch, rotate, long press; keep system edge gestures working (back swipe, home indicator, Control/Notification Center, etc.); custom gestures need discoverability, feedback, and a button/menu alternative.
- **Haptics**: use standard feedback patterns for confirmations, warnings, selection changes; respect settings; never rely on haptics alone.
- **Keyboards**: support hardware keyboards on iPadOS/macOS; standard shortcuts (⌘C/⌘V/⌘X/⌘Z/⇧⌘Z/⌘W/⌘Q/⌘S/⌘F); menu bar discoverability; Tab/Shift+Tab order; Return for default action; Esc to cancel; tooltips show shortcuts.
- **Pointing devices**: hover effects, pointer shapes, tooltips, right-click/context menus, drag & drop, precise scrolling.
- **Apple Pencil & Scribble**: drawing/markup/annotation; handwriting-to-text; tilt/pressure; hover where available; don't require Pencil for core tasks.
- **Digital Crown** (watchOS): scrolling, zoom, value adjustment, with haptic detents; always have a touch alternative.
- **Focus engine** (tvOS): focused item is clearly highlighted; navigation follows spatial layout; full-screen focus; Siri Remote; no pointer/touch assumptions.
- **Eyes and hands** (visionOS): look + pinch/dwell as primary input; voice, keyboard, pointer, gamepad also supported; generous targets; affordances via hover effects; avoid precision-only interactions.
- **Other inputs**: Action button, Camera Control, game controllers, remotes, nearby interactions (e.g., UWB/AirDrop-style), motion sensors — support where they add value, and always provide accessible alternatives.

---

## 6. Platform-specific guidance

### iOS
- Touch-first, edge-to-edge content, safe areas (Dynamic Island, home indicator); support portrait; landscape where valuable.
- Navigation: **tab bar** for 2–5 top-level destinations; push/pop stacks with standard back button and edge-swipe; large titles; sheets for focused tasks; alerts for critical decisions.
- Let controls follow system design (including Liquid Glass floating controls in current releases); avoid custom bars that break system behaviors.
- Use context menus on long press, swipe actions on list rows, system pickers/date pickers, haptic feedback, and standard keyboard types/content types.
- Respect state: preserve scroll position/filters on back; confirm discarding edits; handle interruptions (calls, Siri, notifications).
- Support Dynamic Type, VoiceOver, dark mode, Bold Text, Increase Contrast, Reduce Motion, Reduce Transparency, and button shapes.
- Use standard app lifecycle behaviors: launch fast, state restoration, background refresh responsibly, privacy prompts in context.

### iPhone Duo (foldable, dual display) — HIG › Designing for iPhone Duo
- Two displays (outer and inner), each with its own front-facing camera; hinge in the center; device opens/closes and can rest in multiple postures (partially folded like a book, laid on a surface, standing on its edges).
- **Use standard system components and resizable layouts**; apps designed to resize adapt to poses with little extra work. Keep state across opening/closing so the experience is continuous.
- **Closed (outer display)**: the system places toolbars/tab bars on the **side** to maximize vertical space for content; controls remain on the side when the device opens in landscape — keep that consistency as people move between displays.
- **Hinge**: affects available content space; don't place critical content across the fold in partially folded postures; account for the hinge and camera cutouts.
- Outer camera sits in a corner, always visible, vertically aligned with side controls; inner camera is under the display until active.
- Design for all postures and transitions: resize without losing state, test both displays, verify touch reachability, keyboard/inset behavior, and layouts in landscape and portrait.

### iPadOS
- Support **multitasking and resizing**: Split View, Slide Over, Stage Manager, multiple windows; handle compact/regular widths and orientation changes without losing state.
- Use adaptive navigation: tab bars/sidebars that fit the width; split views (list-detail); keyboard shortcuts and menu bar commands; pointer/trackpad interactions (hover, secondary click, scroll); Apple Pencil/Scribble and drag & drop where useful.
- Don't just stretch an iPhone layout; use the larger canvas for sidebars, inspectors, multi-column layouts, and richer canvases — while keeping touch targets large.
- Handle keyboard appearance, external keyboards, Stage Manager window sizes, and interruptions.

### macOS
- **Menu bar** with standard menus (App, File, Edit, View, Window, Help); include commands and shortcuts users expect; avoid custom menu replacements.
- **Windows**: resizable with minimum sizes, standard title bar/window controls, toolbars, sidebars, inspectors; support multiple windows, full screen, state restoration, autosave/versions; sheets attach to their window; popovers for lightweight options.
- **Pointer**: hover effects, tooltips, cursor changes, right-click context menus, drag & drop, precise selection; double-click to edit/open; support keyboard fully.
- **Keyboard**: Tab order, full keyboard access, default button (Return), cancel (Esc), ⌘W closes window, ⌘Q quits, ⌘, opens Settings; shortcuts shown in menus/tooltips.
- **Settings** in a dedicated window; changes often apply immediately — if a Save/Apply step is needed, make it explicit and consistent.
- Follow system appearance, accent color, highlighting color, Reduce Motion/Transparency, and accessibility settings; use standard panels (open/save, print, color, font) and Services.

### watchOS
- Glanceable, short interactions (seconds); surface the most important info first; vertical scrolling; avoid deep hierarchies and long text.
- **Digital Crown** for scrolling/zoom/value adjustment with haptic detents; always support touch.
- Support Always-On display (dim content, keep essential info), complications, notifications (brief, actionable), workouts, haptics, and voice input.
- Large tap targets, high contrast, dark backgrounds; test on small and large watch sizes; support Dynamic Type and VoiceOver.

### tvOS
- 10-foot UI: **focus-based navigation** with clear, high-contrast focus highlighting; spatial layouts; top tab bar; full-screen content; simple grids.
- Remote/Siri Remote input; avoid text-entry-heavy flows (use suggestions, voice, keyboards, minimal fields); don't rely on touch or pointer.
- Large readable text, generous spacing, minimal chrome; legal/description text may need a secondary screen; handle overscan/safe areas.
- Use standard focus animations/parallax sparingly and respect Reduce Motion; support game controllers for games.

### visionOS
- Spatial layout: **windows** (2D content, resizable), **volumes** (3D objects), **immersive spaces** (mixed/full immersion); use depth and materials to establish hierarchy.
- Input: eyes + hands (look + pinch), voice, keyboard, pointer, gamepad; hover effects reveal interactive elements; keep hit targets generous and avoid requiring precise reach.
- Comfort: place primary content at comfortable eye height/distance; avoid extreme sizes, crowded fields, and rapid/accelerated motion; minimize peripheral motion; provide static reference frames; support recentering.
- Use ornaments for controls, system materials for legibility, spatial audio meaningfully; respect surroundings and immersion dials; support VoiceOver, Zoom, Reduce Motion/Transparency, Dynamic Type.
- Test for ergonomics (neck, shoulders, eyes, arms), legibility at distance, and interruptions.

### Games
- Teach through play (progressive onboarding), not walls of text; clear controls/affordances; support controllers, touch, keyboard/mouse, remappable controls.
- Pause/resume anytime where feasible, save progress, handle interruptions and state restoration; respect safe areas/aspect ratios and performance (stable frame rate).
- Accessibility: subtitles/captions with background, colorblind-safe palettes, reduced motion/camera shake toggles, difficulty/assist options, remapping, visual/audio alternatives, screen-reader support for menus.
- Keep HUD readable and scalable; avoid tiny text; respect Reduce Motion; test heavily with real players.

---

## 7. Generative AI — Apple HIG guidance (key points)

- **Responsible AI** is intentional design considering direct and indirect impacts on people, systems, and society; design AI experiences that are inclusive, careful, and privacy-protective.
- AI outputs are variable: the same input can produce different results; you can't fully anticipate requests or responses — design robustly for real-world situations.
- **Preserve agency**: people stay in charge of decisions and the overall experience; honor requests when in scope and output is clear; handle sensitive content carefully; let people dismiss unwanted content and **revert or retry** transformations.
- **Be transparent** about what the feature does, what data is used, and where processing happens; request sensitive data access only with clear purpose; prefer on-device/private processing where possible.
- **Handle output responsibly**: guard against harmful/inappropriate output, offer feedback/reporting/correction paths, avoid presenting uncertain output as fact, and don't auto-apply generative transformations without consent.
- Consider bias, inclusion, age-appropriateness, and high-stakes domains; keep a human path for errors and critical decisions.
- For predictive (non-generative) ML, also see HIG › Machine learning.

---

## 8. Resources

- [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/) · [Materials (Liquid Glass)](https://developer.apple.com/design/human-interface-guidelines/materials) · [Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai) · [Designing for iPhone Duo](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo) · [Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles) · [Writing](https://developer.apple.com/design/human-interface-guidelines/writing) · [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- [Apple Design Resources](https://developer.apple.com/design/resources/) — UI kits, fonts, templates.
- [SF Symbols](https://developer.apple.com/sf-symbols/) · [Apple Design Videos](https://developer.apple.com/videos/design/) · [Apple Style Guide](https://support.apple.com/guide/applestyleguide/welcome/web).
- Live JSON for automation: `https://developer.apple.com/tutorials/data/design/human-interface-guidelines/materials.json` — swap the final page slug for others such as `generative-ai`, `designing-for-iphone-duo`, `writing`, `design-principles`.

---

## 9. Apple QA checklist

- [ ] Native navigation pattern used for the platform (tab bar, sidebar, menu bar, focus engine, etc.).
- [ ] Safe areas, bars, keyboard, cutouts, hinge (iPhone Duo), Dynamic Island, home indicator respected.
- [ ] Layout adapts to size classes, orientation, window resizing, Split View/Stage Manager, Dynamic Type, long/localized text.
- [ ] Touch targets ≥44×44 pt; every control has an accessible label/state/hint.
- [ ] VoiceOver order sensible; custom controls expose accessibility; images have labels or are hidden as decorative.
- [ ] Dynamic Type to largest sizes works without clipping/overlap; text remains readable.
- [ ] Reduce Motion, Reduce Transparency, Increase Contrast, Differentiate Without Color checked and handled.
- [ ] Liquid Glass used only in the functional layer, legible over content, with opaque fallbacks.
- [ ] Light/Dark/high-contrast colors come from semantic tokens; contrast verified.
- [ ] Standard back behavior works; destructive actions use alerts/action sheets with explicit verbs; undo supported where relevant.
- [ ] Sheets/alerts/popovers use the right container; focus returns correctly; discard is confirmed.
- [ ] Search, settings, onboarding, loading, empty, and error states are all designed.
- [ ] Privacy prompts explained beforehand; denial handled; no unnecessary data access.
- [ ] iPhone Duo postures tested where relevant; iPad multitasking and Mac windowing tested.
- [ ] Generative AI: disclosure, consent, revert/retry, feedback/reporting, guardrails present.
- [ ] App icon follows asset/mask rules; SF Symbols not used as logo.
