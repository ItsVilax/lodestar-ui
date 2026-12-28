# Color Systems & Theming — Working Reference

How to engineer accessible, production-grade color systems: tonal palettes, semantic roles, interaction states, light/dark/high-contrast/dynamic themes, wide-gamut color, and data-visualization palettes. Extends `visual-design.md` §4/§9. Grounded in Material 3 color system & Material Color Utilities, W3C CSS Color 4/5, Chrome web.dev color guidance, Carbon/Polaris/Atlassian color foundations, Apple HIG Color, Fluent/Windows color, NN/g color/dark-mode/contrast research, and WCAG 2.2. Checked **December 2026**.

---

## 1. Architecture: tokens, not hex

- **Layers:** primitive palette scales → tonal palettes/ramps → semantic roles (`primary`, `on-primary`, `surface`, `on-surface`, `error`, `outline`, `focus`, etc.) → component tokens. Components consume semantic/component tokens only; no raw hex in component code (`design-systems.md` §3; `visual-design.md` §4/§10; Material 3 › [Color roles](https://m3.material.io/styles/color/roles)).
- **Themes swap semantic tokens:** light, dark, high-contrast/forced-colors, brand/multi-brand, density. Verify every foreground/background pairing per theme (`visual-design.md` §9; WCAG 2.2).
- **Every color has a job:** brand identity, hierarchy/emphasis, status (success/warning/error/info), selection, links/actions, data visualization, surfaces/elevation. Color is never decoration first or the sole carrier of meaning (`visual-design.md` §4; WCAG 1.4.1).
- **Validate programmatically:** contrast checks in CI, DESIGN.md lint (`primary` + component contrast), token reference resolution, no orphaned tokens (`production-craft.md` §2.1; Google Labs DESIGN.md).

---

## 2. Constructing palettes (scientifically, not by eye)

- **Perceptual color spaces:** use OKLCH/LCH (CSS Color 4) or HCT (Material Color Utilities: Hue, Chroma, Tone) for even perceptual ramps instead of arbitrary HSL steps — HSL's lightness doesn't match perceived brightness; naive ramps turn muddy or neon (`visual-design.md` §4; W3C CSS Color 4; Material Color Utilities).
- **Tonal palettes:** Material builds tonal palettes with tones 0–100 (e.g., primary, secondary, tertiary, neutral, neutral-variant, error); light/dark schemes map roles to specific tones (Material 3 › [How the color system works](https://m3.material.io/styles/color/system/how-the-system-works), [Color roles](https://m3.material.io/styles/color/roles)). Tonal palettes guarantee consistent hierarchy across themes.
- **Neutral-dominant + purposeful accent:** restrict palette to ~3–4 core colors; neutral grays carry surfaces/text/borders; one accent for primary action/selection; extra colors reserved for meaning and data (`visual-design.md` §4; Carbon Color; NN/g › *Good Visual Design*; *Anatomy of a Good Design*).
- **Status colors:** define error/warning/success/info with text/icon/background roles (on-error, error-container, etc.) and pair with icon/text/pattern; never rely on hue alone; check color-vision deficiency (deuteranopia/protanopia/tritanopia/achromatopsia) and grayscale (`visual-design.md` §4; `accessibility.md`).
- **Brand color as a role system:** map brand color to primary/action/container roles with hover/pressed/selected/disabled variants; provide fallback when dynamic color changes roles; don't hardcode sampled dynamic colors (Material 3 dynamic color; `visual-design.md` §4).
- **Gradients:** if used, two monochromatic/analogous colors max, with opacity; one consistent light source; linear on rectangles, radial on circles; foreground/background shifts use similar saturation and avoid extreme contrast. Gradients/glass must not reduce legibility or break performance (NN/g › *The Anatomy of a Good Design*, 2023; *Glassmorphism*, 2024; `visual-design.md` §4).

---

## 3. Semantic roles & state layers

- **Material role anatomy:** `primary/on-primary/primary-container/on-primary-container`; `secondary...`; `tertiary...`; `error...`; `surface/on-surface/surface-variant/on-surface-variant`; `surface-container-lowest/low/container/high/highest`, `surface-dim`, `surface-bright`; `outline/outline-variant`; `inverse-surface/on-inverse-surface/inverse-primary`; `shadow`, `scrim`, `focus` (use `surface-container` instead of deprecated `surface-variant` where guidance says so) (Material 3 › Color roles).
- **Interaction states are systematic** (Carbon): hover = half step lighter (100→70) or darker (60→10); active = two steps; selected = one step; focus = visible 2 px border ≥3:1; disabled = de-emphasized gray and not the only cue (`visual-design.md` §4; Carbon Color).
- **State layers (Material):** overlays of primary/on-surface at standard opacities for hover/focus/pressed/drag; use state-layer tokens rather than hand-picked colors; keep text/icon legibility (`visual-design.md` §4; Material 3 state layers).
- **Focus:** high-contrast 2 px ring, offset, never clipped; check against adjacent surfaces including images/glass; don't remove outlines without equivalent (`web.md` §2; WCAG 2.4.7/2.4.11/2.4.13; `accessibility.md`).
- **Disabled:** WCAG contrast exemption does not mean invisible; pair low emphasis with labels/explanations/aria-disabled; avoid disabled buttons that hide why an action is unavailable (`interaction-patterns.md` §7; `accessibility.md`).

---

## 4. Light, dark, high contrast & dynamic themes

- **Users think about dark mode at the system level.** NN/g's survey/usability research found dark mode is popular but not always critical; users behave similarly without it, expect it to follow system settings, and hit issues such as pure black/white extremes, inverted imagery, and low-contrast surfaces (NN/g › *Dark Mode: How Users Think About It and Issues to Avoid*, 2023, updated 2026). Support System/Light/Dark where platform allows; default to system; avoid flash of wrong theme (`web.md` §2; `design-engineering.md`).
- **Dark theme construction:** surfaces get lighter as elevation rises; avoid pure `#000` large areas and pure `#FFF` text (use near-black/near-white to reduce halation); desaturate/darken bright accents on dark surfaces; strengthen borders (shadows less visible); provide dark variants for images/illustrations; re-check contrast, disabled, placeholder, error, focus, selected states (`visual-design.md` §4/§9; Material 3 tonal elevation; Carbon Color; Fluent/Windows color).
- **High contrast / forced colors:** support `prefers-contrast`, `forced-colors` and OS high-contrast themes; use system colors (`Canvas`, `CanvasText`, `LinkText`, `ButtonText`, `Highlight`/`HighlightText`), visible borders, don't rely on background images for icons; respect `prefers-reduced-transparency` for translucent materials (`web.md` §2/§5; `accessibility.md`; MDN `forced-colors`, `prefers-contrast`, `prefers-reduced-transparency`).
- **Dynamic color (Material You):** derive schemes from wallpaper/content/user choice while preserving role mapping, brand fallback, and contrast; test extremes/random wallpapers (`visual-design.md` §4; Material 3 dynamic color; Android docs).
- **Transparency/glass:** test rendered pixels over every possible background; respect Reduce Transparency, provide solid fallbacks; glass used sparingly; NN/g's Liquid Glass usability review shows discoverability/predictability risks when translucency replaces conventions (NN/g › *Glassmorphism*, 2024; *Liquid Glass Is Cracked*, 2025; `production-craft.md` §3.3).

---

## 5. Contrast, color vision & rendered pixels

- **Thresholds:** 4.5:1 normal text; 3:1 large text (≥24 px regular / ≥18.66 px bold); 3:1 UI components, states, focus indicators, meaningful graphics; aim 7:1 for long-form body (WCAG 2.2 SC 1.4.3/1.4.11; `accessibility.md`). WCAG's 2.x luminance formula is the compliance baseline; any perceptual contrast method is supplementary unless required.
- **Check rendered pixels**, not token pairs: text over images/photos/gradients/video/glass/translucent materials needs scrims/solid backing/repositioning; test at mobile crops and with dynamic content (NN/g › *Ensure High Contrast for Text Over Images*, reviewed 2026; WCAG 1.4.3).
- **Low-contrast "subtle" text is not sophistication.** NN/g calls low-contrast text illegible, undiscoverable, and inaccessible; use hierarchy via size/weight/position, not faint gray (`visual-design.md` §4; NN/g › *Low-Contrast Text Is Not the Answer*).
- **Color is not the only cue:** links underlined or strongly differentiated; errors with icon/text; chart series with labels/patterns; required fields marked in text; selection with checkmark/shape/weight (`accessibility.md`; WCAG 1.4.1).
- **Color vision deficiency:** ~1 in 12 men / 1 in 200 women; red–green most common; prefer blue/orange or lightness-separated pairs; test simulations and grayscale; charts need patterns/labels (NN/g / WCAG; `visual-design.md` §4).
- **Text over images:** ensure a stable local background (solid panel/scrim/local gradient) behind the text; verify contrast on the brightest/darkest image regions; don't rely on text-shadow alone (`visual-design.md` §5; NN/g › *Ensure High Contrast for Text Over Images*).

---

## 6. Wide gamut, alpha & compositing

- **CSS Color 4/5:** use modern color functions (`oklch()`, `oklab()`, `color(display-p3 …)`, `color-mix()`, relative color syntax where supported) with sRGB fallbacks; provide fallback declarations for unsupported browsers (W3C CSS Color 4/5; Chrome › [High-definition CSS color guide](https://developer.chrome.com/docs/css-ui/high-definition-css-color-guide)).
- **P3 / wide gamut:** don't hardcode wide-gamut-only colors; test on sRGB vs P3 displays; keep essential contrast in sRGB fallback; images provide PNG/WebP fallbacks or color-profile-aware handling (Chrome high-definition CSS color guide; W3C CSS Color 4).
- **Alpha:** contrast must be checked against the **composited** result, not the declared color; elevation/scrims/state layers compound alpha; avoid layering multiple semi-transparent surfaces that make text unpredictable; glass/translucent surfaces need contrast plans and fallbacks (`visual-design.md` §4; `production-craft.md` §3.3).
- **Dark mode accent behavior:** same accent may need lighter/desaturated variants to meet contrast over dark surfaces; test on both themes (`visual-design.md` §4/§9).

---

## 7. Data-visualization palettes

- Categorical palette ~6–8 distinguishable colors max; consistent series→color mapping across charts; sequential ramps for magnitude; diverging ramps centered on a meaningful midpoint; highlight one series and mute others; never red/green alone (`visual-design.md` §8; `data-dense-ui.md` §4; FT Visual Vocabulary).
- Ensure key graphical elements and labels meet ≥3:1 contrast; check against card/surface backgrounds, not just white; test color-blind simulation and grayscale; add direct labels/patterns (NN/g › *Contrast in Charts*; WCAG 1.4.11; `data-dense-ui.md`).
- Tooltips/legends/keyboard/touch/table alternative; missing/null vs zero distinct (`visual-design.md` §8; `data-dense-ui.md`).

---

## 8. Implementation, tooling & QA

- Define tokens in a single source (W3C DTCG / DESIGN.md), build to CSS custom properties / Swift / Compose / WinUI resources; theme via semantic tokens (`design-systems.md` §3; `web.md` §5).
- Material Theme Builder / Material Color Utilities for tonal schemes and dynamic color; validate generated schemes for contrast and brand fit; don't sample arbitrary colors (`color/system` docs; `material-color-utilities`).
- Theme switching live + persistent; follow system preference by default; no flash of wrong theme; test `color-scheme` and form controls (`web.md` §2/§5; `design-engineering.md`).
- Automated checks: contrast linting for token pairs + rendered DOM tests; visual regression across themes/forced-colors; screenshot checks of images/glass; manual color-blind simulation.

---

## 9. Color QA checklist

- [ ] Token layers (primitive→semantic→component); no raw hex/px drift; every color has a role.
- [ ] Palette built on perceptual ramps; neutral-dominant with purposeful accent; brand color mapped to roles + states.
- [ ] Text contrast 4.5:1/3:1, UI/focus/graphics 3:1 on **rendered** backgrounds (images/gradients/glass), light + dark + high-contrast.
- [ ] Color never the only meaning; link affordance, errors, selection, required fields, charts have non-color cues.
- [ ] Hover/pressed/selected/focus/disabled states systematic; focus visible/not obscured; disabled explained.
- [ ] Dark mode follows system by default; surfaces elevate correctly; dark assets prepared; no pure black/white extremes; dark-mode issues checked.
- [ ] Wide-gamut/alpha/compositing tested with fallbacks; dynamic color keeps roles + brand fallback + contrast.
- [ ] Data-viz palettes colorblind-safe, labeled/patterned, contrast-checked, with table/text alternative.
- [ ] Theme flip live/persistent, no wrong-theme flash, forced-colors/prefers-contrast/prefers-reduced-transparency verified.

---

## 10. Sources

- **Material 3**: Color system ([overview](https://m3.material.io/styles/color/system/overview), [how the system works](https://m3.material.io/styles/color/system/how-the-system-works), [roles](https://m3.material.io/styles/color/roles), dynamic color), [Material Color Utilities](https://github.com/material-foundation/material-color-utilities) (HCT tonal palettes), color contrast.
- **W3C**: [CSS Color 4](https://www.w3.org/TR/css-color-4/), [CSS Color 5](https://www.w3.org/TR/css-color-5/), WCAG 2.2 SC 1.4.1/1.4.3/1.4.11.
- **Chrome/web.dev**: [High-definition CSS color guide](https://developer.chrome.com/docs/css-ui/high-definition-css-color-guide), `prefers-contrast`/`forced-colors` (MDN), `prefers-reduced-transparency` (MDN).
- **Design systems**: [Carbon Color](https://carbondesignsystem.com/building-blocks/foundations/color/overview/), [Polaris Colors](https://polaris.shopify.com/foundations/colors), [Atlassian Color](https://atlassian.design/foundations/color), Apple HIG Color, Windows/Fluent color.
- **NN/g**: *Dark Mode: How Users Think About It and Issues to Avoid*; *Low-Contrast Text Is Not the Answer*; *Color Enhances Design*; *Text Over Images*; *Contrast in Charts*; *The Anatomy of a Good Design*; *Glassmorphism*; *Liquid Glass Is Cracked*.
- Full URLs: `sources.md` + `sources-extensions.md`.
