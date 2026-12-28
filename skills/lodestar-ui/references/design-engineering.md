# Design Engineering & Implementation Craft — Working Reference

How to turn production design intent into robust, fast, accessible, pixel-faithful interfaces on the web and native platforms. Extends `web.md` and `accessibility.md`. Grounded in web.dev (Core Web Vitals, fonts, rendering), MDN, W3C CSS specs, Chrome docs, and Apple/Android/Windows platform documentation. Checked **December 2026**.

---

## 1. Layout & responsive craft

- **Content-out, mobile-first layout:** start from the smallest useful layout with real content; use CSS Grid/Flexbox (`minmax()`, `fr`, `gap`, `grid-template-areas`), container queries (`container-type: inline-size`, `@container`) for component adaptation, and content-driven breakpoints, not device names (`web.md` §2; MDN [Container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries); `visual-design.md` §2).
- **Logical properties:** `margin-inline`, `padding-block`, `inset-inline-start`, `border-start-start-radius`, `text-align: start` so RTL works without mirrored stylesheets (`global-and-input.md` §2; MDN [CSS logical properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values)).
- **Fluid type/spacing:** `clamp()` with min/max caps and token-based scales; avoid viewport-only text sizing that breaks zoom; test 320 px reflow and 200% text (WCAG 1.4.4/1.4.10; `web.md` §2; `typography-craft.md` §3).
- **Viewport units:** prefer `100dvh`/`100svh`/`100lvh` over `100vh` for full-height layouts (mobile browser bars); use `env(safe-area-inset-*)` for notches/home indicators; don't place fixed bottom bars over inputs/keyboards (`web.md` §2).
- **Sticky elements:** keep headers/footers shallow; set `scroll-padding-top`/`scroll-margin` so anchors and focused elements aren't hidden under sticky UI (WCAG 2.4.11; `web.md` §2).
- **Intrinsic sizing:** `aspect-ratio` for media/cards; `min()`/`max()`/`clamp()` for components; `overflow-wrap`/`hyphens` for long URL/translated strings; avoid fixed heights on text containers; tables reflow via labelled scroll regions (`visual-design.md` §2; `web.md` §2; `global-and-input.md`).
- **Adaptive layouts:** use window size classes / compact–medium–expanded breakpoints and canonical layouts (list-detail, supporting pane, feed) rather than shrinking desktop; transform navigation and panes as space changes; preserve state on resize/orientation (`page-archetypes.md` §2; M3 canonical layouts; Apple HIG layout/split views; Windows breakpoints).
- **Hover/pointer:** gate hover-only reveals with `@media (hover: hover) and (pointer: fine)`; provide touch alternatives; never hide essential controls until hover; hit areas ≥24×24 CSS px and aim 44–48 px (`web.md` §2; WCAG 2.5.8).
- **Dark/high-contrast:** `color-scheme: light dark`; theme via semantic tokens; support `prefers-contrast`, `forced-colors` system colors, `prefers-reduced-transparency`; no flash of wrong theme (`color-and-theming.md` §4; MDN `@media` preferences).
- **Scroll behavior:** don't hijack scrolling; preserve scroll/filter state on back; avoid layout shifts from scrollbars (`scrollbar-gutter: stable` where supported); smooth scrolling only on user request and disabled under reduced motion (`web.md` §2/§4).

---

## 2. Modern CSS capabilities (progressive enhancement)

- **`:has()`** for parent/relational styling; **`:focus-visible`**, **`:focus-within`** for focus states; **`:user-invalid`** where supported for post-interaction validation; always keep fallback selectors/behavior (`web.md` §2/§5; MDN).
- **`@starting-style`** for enter transitions of elements that start in `display: none`/new DOM; use for dialogs/popovers (with `transition-behavior: allow-discrete` and `overlay`) where supported; avoid depending on it for content visibility/accessibility (MDN [`@starting-style`](https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style)).
- **Anchor positioning** (`anchor-name`, `position-anchor`, `anchor()`) for tooltips/popovers anchored to triggers, with fallback positioning (CSS Anchor Positioning; Chrome [Anchor positioning API](https://developer.chrome.com/docs/css-ui/anchor-positioning-api)); still handle collision/viewport edges and focus management.
- **`light-dark()` + `color-scheme`** for simple theme mapping, and **`color-mix()`/relative colors** for tokens; always define sRGB fallbacks and test contrast in both themes (`color-and-theming.md` §6; W3C CSS Color 5; MDN).
- **Text wrapping/OpenType:** `text-wrap: balance` for short headings, `text-wrap: pretty` where supported for paragraphs; `font-variant-numeric`, `font-feature-settings`, `font-optical-sizing: auto`, `font-kerning: normal`; test fallback rendering (`typography-craft.md` §3–§4; MDN).
- **View transitions:** `@view-transition { navigation: auto }` / `document.startViewTransition()` + `view-transition-name`; feature-detect, keep back/scroll/focus semantics, respect `prefers-reduced-motion`, don't block content (`motion-and-states.md` §2.1; Chrome View Transitions; W3C CSS View Transitions 1).
- **Scroll-driven animations:** CSS `animation-timeline: scroll()`/`view()` only for purposeful, non-essential effects; content/action must work without them; disable under reduced motion; test performance (MDN/Chrome scroll-driven animations; `motion-and-states.md` §4).
- **CSS nesting, `@layer`:** use for maintainable stylesheets/tokens; ensure cascade order is explicit; avoid relying on unsupported features without fallback (`web.md` §5; MDN).

---

## 3. Core Web Vitals & perceived speed

Targets at **p75 (mobile)**: **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1** (`web.md` §2).

### LCP (loading)
- Server-render/stream critical HTML; make the LCP resource discoverable early (no lazy-load/JS-only for hero image/heading); `fetchpriority="high"`/preload critical hero image or font; avoid render-blocking CSS/JS; use CDN/caching; right-size/compress images (AVIF/WebP with fallback) (`web.dev` › [Optimize LCP](https://web.dev/articles/optimize-lcp); `web.md` §2).
- Don't lazy-load above-the-fold images; don't inject critical content via late JS; preconnect where appropriate; limit web font payload (`typography-craft.md` §5).

### INP (responsiveness)
- Break up long tasks/yield to the main thread; keep event handlers light; avoid heavy synchronous work on input; defer non-critical JS/third-party scripts; reduce hydration cost; feedback within ~100 ms of input (pressed state/optimistic UI) (`web.dev` › [Optimize INP](https://web.dev/articles/optimize-inp); `web.md` §2).
- Prevent double submits; loading state preserves control width; async work cancelable/backgroundable; skeleton/content transitions don't jank (`interaction-patterns.md` §4; `motion-and-states.md` §2.3).

### CLS (stability)
- Always set image/video `width`/`height` or `aspect-ratio`; reserve space for ads/embeds/banners; use `font-display` + fallback metric overrides (`size-adjust`, `ascent-override`, `descent-override`, `line-gap-override`); avoid inserting content above existing content; animate with `transform`/`opacity` not layout properties (`web.dev` › [Optimize CLS](https://web.dev/articles/optimize-cls); `typography-craft.md` §5; `visual-design.md` §6).
- Load skeletons matching final dimensions; avoid font/icon swaps that resize controls.

### Rendering performance
- Animate `transform`/`opacity`/`filter`; avoid layout thrashing and layout-property animation (`width`/`height`/`top`/`left`); use `content-visibility`/`contain` judiciously; keep 60 fps/low-end device tests; the rendering pipeline is style → layout → paint → composite (`web.dev` › [Rendering performance](https://web.dev/articles/rendering-performance); `visual-design.md` §6).

---

## 4. Fonts, images & assets in production

- **Fonts:** WOFF2 + subset + `unicode-range`; preload only critical 1–2 files; `font-display: swap` or `optional`; metric-matched fallback stack to prevent CLS; self-host or licensed CDN; test slow network (`typography-craft.md` §5; web.dev [Best practices for fonts](https://web.dev/articles/font-best-practices)).
- **Responsive images:** `<img srcset sizes>` / `<picture>` with AVIF/WebP + fallback, correct dimensions, `width`/`height`, `loading="lazy"` below fold and eager/priority for LCP, `decoding="async"` where appropriate; compress/CDN; LQIP/blurhash placeholders; dark-mode variants (`visual-design.md` §5; `web.md` §2; `design-engineering.md` §3).
- **SVG:** optimize (SVGO-style), avoid external scripts/remote refs, use `<symbol>`/sprite only with proper accessible names/roles; don't load icon fonts for a handful of icons; ensure `currentColor`/focus/high-contrast behavior (`iconography-and-imagery.md`).
- **Media:** captions/transcripts/tracks; poster images with dimensions; lazy/preload policy; responsive video sources; no autoplay sound; pause offscreen/background; accessible native or custom controls (`accessibility.md`; WCAG 1.2/1.4.2).
- **Caching/third parties:** set cache headers for static assets, defer/async/self-host third-party scripts, use consent-aware loading, monitor third-party impact on INP/LCP; avoid layout-shifting embeds (`web.dev`; `web.md` §2).

---

## 5. SPA / app-like runtime details

- **Routing:** real URLs for every view/state worth sharing; pushState/replaceState correct; back/forward/refresh/deep links work; 404 route; loading/error boundaries; scroll restoration; update `document.title` + focus main heading + polite route announcement on navigation (`web.md` §4; `accessibility.md` §4; NN/g › *Saving Scroll Position*, 2025).
- **Focus management:** programmatic focus to main heading/container after route change; dialog focus trap (`<dialog>.showModal()`/modal role + `inert` background), return focus to trigger; after removing a row move focus to next logical item; after validation focus first invalid field or error summary (`web.md` §2/§4; `accessibility.md` §4).
- **State preservation:** keep form drafts, filters, scroll, tab, selection on back/refresh where feasible; sync shareable state to URL; recover from session expiry without losing work; warn before leaving dirty forms only when needed (`web.md` §4; `interaction-patterns.md` §3).
- **Streaming/SSR:** stream shell/critical content; error boundaries with human-readable fallback + retry; hydration-safe markup; skeletons per route; avoid blank page on JS failure (`web.md` §4).
- **No wrong-theme flash:** set `color-scheme`/theme attribute with a tiny inline script or server-rendered class before paint; persist user choice; respect system default (`color-and-theming.md` §4).
- **Dialog/scroll lock:** use native `<dialog>`/popover where possible, `inert` background, restore focus; lock background scroll without jumping; account for scrollbar width; handle mobile keyboard/safe areas (`web.md` §2/§4; MDN `<dialog>`/`inert`).
- **Form runtime:** `autocomplete`, `inputmode`, `enterkeyhint`, `autocapitalize`, `spellcheck`; don't break IME composition; allow paste and password managers/passkeys; submit on Enter except multiline; `beforeunload` only for real data loss (`global-and-input.md` §3; `web.md` §2).
- **Errors/offline:** human-readable error boundaries with retry, preserve drafts, offline banner + cached shell, queue or clearly reject mutations; sync state visible (`offline-and-resilience.md`; `web.md` §2).

---

## 6. Native implementation parity

- **Apple (SwiftUI/UIKit):** semantic system controls, Dynamic Type text styles (no fixed font sizes), `accessibilityLabel`/`Hint`/`Value`/traits, accessibility actions, safe areas, `@Environment(\.accessibilityReduceMotion/ReduceTransparency)`, asset catalog colors with high-contrast variants, SF Symbols, VoiceOver + Accessibility Inspector audits (`accessibility.md` §6; Apple HIG).
- **Android (Compose/Views):** `contentDescription`/semantics, roles/states, headings, `liveRegion`, custom actions, `sp` text + font scale, 48 dp targets, edge-to-edge `WindowInsets`, `WindowSizeClass` adaptive layouts, dynamic color + theme tokens, predictive back, TalkBack/Accessibility Scanner (`accessibility.md` §6; Android docs; Material 3).
- **Windows (WinUI/Fluent):** `AutomationProperties.Name/HelpText/ItemStatus/LiveSetting`, keyboard accelerators/mnemonics, focus visuals, high-contrast-safe theme resources, text scaling/responsive layout, Mica/Acrylic fallbacks + reduced transparency, Accessibility Insights (`accessibility.md` §6; Windows design docs; Fluent 2).
- **Parity checklist:** same design tokens mapped to platform resources; motion/gesture conventions native; no web-only hover interactions on touch; test platform AT + text scaling + dark/HC + reduced motion.

---

## 7. Verification & CI

- **Automated:** axe-core/Playwright/Storybook a11y, Accessibility Inspector/Android Scanner/Accessibility Insights, Lighthouse/field CWV (CrUX/RUM), visual regression across viewports/themes/locales/states, token lint (no raw hex/px), bundle size budget, link/HTML validation, image/alt checks (`verification-and-ai-evaluation.md` §2; `web.md` §6).
- **Manual:** keyboard walk, screen reader pass, 200%/400% zoom/reflow, text spacing overrides, long translations/RTL, low-end device/CPU/network throttling, reduced-motion, forced-colors, dark/light/HC screenshots (`accessibility.md` §8; `verification-and-ai-evaluation.md` §2.3).
- **Budgets:** LCP/INP/CLS p75; JS/CSS/image/font budgets; no blocking third parties; test production build, not dev server.
- **Evidence:** record tool output/screenshots/measurements; separate facts from inferences; mark unverified items; fix and re-run (`verification-and-ai-evaluation.md` §1).

---

## 8. Design-engineering QA checklist

- [ ] Layout uses Grid/Flex/container queries/logical properties; no fixed-height clipping; 320 px reflow + 200% text pass; safe areas/dvh handled.
- [ ] Content-driven breakpoints and adaptive nav/panes; state/focus/scroll preserved across navigation/resize.
- [ ] Hover gated to hover-capable pointers; touch targets ≥24 px (aim 44–48); hover content has focus/touch path.
- [ ] LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 (p75); hero not lazy-loaded; images/fonts reserve dimensions; third-party scripts controlled.
- [ ] Fonts licensed/subset/preloaded/fallback-metric-matched; WOFF2; FOUT handled; no invisible text.
- [ ] View transitions/scroll-driven/advanced CSS are progressive enhancements; reduced motion honored; no scroll-jacking.
- [ ] SPA routes have URLs, titles, focus/announcements, back/forward, scroll restoration, error boundaries, no theme flash.
- [ ] Forms/inputs correct `autocomplete`/`inputmode`/`enterkeyhint`; IME/paste/password managers work; dialogs use native/inert/focus return.
- [ ] Native parity: Dynamic Type/font scale, semantics, insets, AT, high-contrast/dynamic color, reduced motion verified.
- [ ] Automated + manual test evidence recorded; no unverified claims.

---

## 9. Sources

- **web.dev**: [Optimize LCP](https://web.dev/articles/optimize-lcp), [Optimize INP](https://web.dev/articles/optimize-inp), [Optimize CLS](https://web.dev/articles/optimize-cls), [Rendering performance](https://web.dev/articles/rendering-performance), [Learn Design: Typography](https://web.dev/learn/design/typography), [Best practices for fonts](https://web.dev/articles/font-best-practices), [Learn PWA](https://web.dev/learn/pwa/).
- **MDN**: [Container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries), [Logical properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values), [`@starting-style`](https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style), [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion), [`prefers-reduced-transparency`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-transparency), [`prefers-contrast`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-contrast), [`forced-colors`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors), [`hover`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover), [`:focus-visible`](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible).
- **Chrome**: [View Transitions](https://developer.chrome.com/docs/web-platform/view-transitions/), [Scroll-driven animations](https://developer.chrome.com/docs/css-ui/scroll-driven-animations), [Anchor positioning](https://developer.chrome.com/docs/css-ui/anchor-positioning-api), [High-definition CSS color guide](https://developer.chrome.com/docs/css-ui/high-definition-css-color-guide).
- **W3C**: CSS View Transitions 1, CSS Anchor Positioning, CSS Color 4/5, CSS Values 4, CSS Containment 3, WCAG 2.2.
- **Platforms**: Apple HIG/Accessibility Inspector docs; Android accessibility/Compose/WindowSizeClass/insets docs; Windows design/Accessibility Insights docs; `accessibility.md` §6.
- Full URLs: `sources.md` + `sources-extensions.md`.
