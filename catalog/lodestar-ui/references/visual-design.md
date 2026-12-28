# Visual Design & Foundations — Working Reference

Cross-platform craft rules for color, typography, spacing/layout, iconography, imagery, motion, elevation, shape, dark mode, and data visualization. Platform guides (Apple / Material / Fluent / Web) override where they are more specific.

---

## 1. Visual hierarchy

- Hierarchy is the order in which people notice and understand things. Build it with **size, weight, color/contrast, position, whitespace, and motion** — combine 2–3 cues rather than relying on one; using every cue at once flattens hierarchy.
- **One primary focal point per view**; one primary action per view or region; secondary and tertiary actions are visibly subordinate.
- **Squint test**: blur your vision or view a thumbnail — can you still tell what matters most? **Grayscale test**: if color is removed, does hierarchy still work?
- Consistency: same role → same style everywhere; variation only when it carries meaning.
- **Density**: comfortable and generous for consumer/mobile; compact and information-dense for desktop/data tools; minimal for watch/TV/car; match platform component sizes.
- **Alignment & proximity**: align elements to visible edges/grid; spacing between groups must be clearly larger than within groups (Gestalt); use whitespace before adding lines/borders.
- Use contrast purposefully: one strong accent beats a rainbow; muted backgrounds let primary actions pop.

---

## 2. Spacing, grid & layout

- **Base unit**: 4 px (Material 4 dp, Fluent 4 px, web 4/8 px; Apple uses 8 pt-based spacing with 4-pt fine steps). **Spacing scale**: 4, 8, 12, 16, 24, 32, 48, 64, 96 — use tokens, avoid magic numbers.
- Common starting points: 16–24 px screen side margins on mobile; 24–48 px between sections; 8–12 px between label and field; 16–24 px card padding; 24–32 px between cards/sections; 44–48 px minimum interactive height.
- **Grids**: responsive 4/8/12 columns; gutters 16–24 px; content max-width ~1200–1440 px for marketing pages; reading columns **45–75 characters**; sidebars ~240–320 px.
- **Breakpoints from content behavior**, not specific devices: typical starting points 320, 480, 640, 768, 1024, 1280, 1440, 1920 px; use CSS container queries for component-level adaptation.
- **Safe areas**: notches, Dynamic Island, rounded display corners, home indicator, foldable hinges, TV overscan, watch bezels, car screens; use system inset APIs (`safe-area-inset-*`, `WindowInsets`, safe area guides).
- **Vertical rhythm**: align text blocks to a baseline grid; consistent section spacing; avoid floating elements that break rhythm for decoration.
- **Responsive patterns**: multi-column → single column; table → prioritized columns/cards or labelled horizontal scroll; sidebar → rail → drawer/bottom bar; complex toolbar → overflow; hero → compact header. Never hide *essential* content on small screens.
- **Optical alignment**: icons, play triangles, and punctuation need optical nudges; center icons optically; align numbers/baselines; keep pills/text padding visually balanced.

---

## 3. Typography

- **Roles**: Display, Headline/Title, Subtitle, Body, Caption/Label, Overline (use overlines sparingly). Limit to ~4–6 size roles visible per screen; use weight and color for fine hierarchy.
- **Body sizes**: web default **16 px**; iOS Body **17 pt**; Android Body Large **16 sp**; Windows Body 1 14 px / Body 2 16 px. Avoid essential text below 12 px; captions/counters can be 11–12 px minimum with strong contrast. Inputs on iOS should be ≥16 pt to avoid auto-zoom (web uses 16 px too).
- **Line height**: body ~1.4–1.6; headings ~1.1–1.3; tighter as size grows; looser for long-form reading and CJK scripts.
- **Line length**: 45–75 characters in Latin scripts (~60–65 ideal); mobile ~35–50; long-form 60–75. Limit paragraph length; use short paragraphs and headings for scanning.
- **Alignment**: body text left-aligned (start-aligned, ragged right); avoid justified text on the web; right-align numbers in tables; don't center long text blocks.
- **Emphasis**: bold for key phrases, sparingly; avoid underlining non-links; italics are harder to read on screen — use for titles/terms; avoid all-caps for long text (tracking/legibility suffer).
- **Font pairing**: usually one family with multiple weights; at most two families. Native platforms use system fonts; web brand fonts need robust fallback stacks, subsetting, `font-display`, and language coverage.
- **Numerals**: tabular/lining figures for tables, timers, prices; proportional for prose.
- **Wrapping & truncation**: balance headings (`text-wrap: balance` where supported), avoid orphan words; allow 30–40% expansion for localization; `overflow-wrap`/hyphenation for long words; avoid truncating essential content — if truncated, provide tooltip/expand/details; preserve the distinguishing words at the start.
- **Text scaling**: support 200% resize, Dynamic Type, Android font scale; layouts must reflow, not clip/overlap; don't lock text containers to fixed heights.
- **Starter scale (web, adjust to brand)**: 12 caption · 14 small/overline · 16 body · 18 lead · 20 H4 · 24 H3 · 32 H2 · 40–48 H1 · 56–72 display (fluid with `clamp()`).
- **Accessibility**: contrast ≥4.5:1 normal text, ≥3:1 large; never images of text; respect user font settings; avoid thin weights at small sizes.

---

## 4. Color

- **Color jobs**: brand identity, hierarchy/emphasis, state (success, warning, error, info), selection, links, data visualization, surfaces/elevation. Never use color decoratively to carry meaning.
- **Token tiers**: primitives (palette scales, e.g. blue-50…900) → semantic (`bg.canvas`, `bg.surface`, `bg.subtle`, `text.primary`, `text.secondary`, `text.disabled`, `border.subtle`, `action.primary`, `action.primary-hover`, `status.error`, `focus.ring`) → component tokens. Components consume semantic/component tokens only.
- **Palette construction**: brand color with hover/pressed/on-color/container variants; neutral ramp for text, borders, and surfaces; semantic status colors; data-viz palette (categorical, sequential, diverging). Check contrast for every foreground/background pairing actually used.
- **Contrast thresholds**: normal text **4.5:1** (AA), 7:1 (AAA); large text (≥24 px regular or ≥18.66 px bold) **3:1** (AA), 4.5:1 (AAA); UI components, focus indicators, and meaningful graphics **3:1**. Aim for 7:1 for long-form body copy. Disabled content is exempt from WCAG contrast but must still be recognizable — don't signal disabled only with faintness; use labels, cursor/`aria-disabled`, and context.
- **Color vision deficiency**: ~1 in 12 men and ~1 in 200 women; red–green is most common. Never encode meaning in hue alone — pair with text, icons, shape, pattern, or position. Prefer blue/orange or lightness-differentiated pairs; test deuteranopia/protanopia/tritanopia/achromatopsia simulations and grayscale.
- **Color space**: use perceptual scales (OKLCH/LCH) for even ramps where practical; define tokens in one source and generate sRGB/P3 appropriately; don't pick arbitrary HSL steps that create muddy or uneven ramps.
- **Dark mode**: switch semantic tokens, not raw colors. Surfaces get *lighter* as elevation increases; avoid pure black (#000) for large areas and pure white (#FFF) text (use near-black/near-white to reduce halation/smearing); desaturate/darken saturated brand colors on dark surfaces; strengthen borders slightly (shadows are less visible); provide dark variants for images/illustrations; check contrast and disabled states again. Support System / Light / Dark where platform allows.
- **Dynamic color** (Material You): derive schemes from wallpaper/content/user choice; keep role mapping intact; always provide a brand fallback; don't hardcode colors sampled from a dynamic palette.
- **Gradients/glass**: may add brand depth but must not reduce text contrast or legibility; check actual rendered pixels, not just token pairs; respect Reduce Transparency and provide solid fallbacks.

---

## 5. Icons & imagery

### Icons
- One coherent family per product (outline **or** filled — don't mix styles); consistent stroke width (typically 1.5–2 px on a 24 px grid), corner radius, and metaphor style.
- Sizes: 16/20/24/28/32/40/48 px; align to pixel grid; simplify at small sizes; optical sizing (SF Symbols/Material Symbols support weights/scales).
- Use filled variants consistently for selected/active states (e.g., tab bars) or primary emphasis; don't alternate arbitrarily.
- Icon-only controls need an accessible name, and tooltips on pointer platforms; use universally understood symbols (search, close, back, share, settings, menu) and always pair unfamiliar/destructive concepts with text.
- Provide a text alternative for icons conveying status/meaning (error, warning, success).

### Imagery & illustration
- Purpose first: explain, identify, set tone, build trust, or guide an empty state. Avoid generic stock filler; real product shots often outperform abstract illustrations.
- Art direction: consistent style, palette, lighting, line weight; inclusive, respectful representation (diverse ages, bodies, abilities, cultures) without stereotyping.
- Technical: correct aspect ratio, no upscaling/distortion; responsive sources (`srcset`, `<picture>`, AVIF/WebP); compression; lazy-load below the fold; LQIP/blurhash placeholders; reserve width/height to prevent CLS.
- Accessibility: meaningful alt text (or empty alt for decorative); complex images need long descriptions/data tables; never put essential text in images; don't rely on images alone to convey state.
- Dark mode: provide dark variants or choose imagery that works on both; avoid pure-white image backgrounds floating on dark surfaces.
- App icons: follow platform mask/shape rules (Apple continuous corners, Android adaptive foreground/background, Windows assets); simple, recognizable silhouette at tiny sizes; test on light/dark/tinted backgrounds.

---

## 6. Motion & animation

- **Purpose test**: does the motion (1) orient or maintain spatial context, (2) show continuity/relationship, (3) give feedback, (4) direct attention, or (5) express brand? If none, remove it.
- **Durations**: micro-feedback (hover, press, toggle) **100–150 ms**; small transitions (tooltip, dropdown, checkbox) **150–250 ms**; medium (cards, sheets, page transitions) **250–400 ms**; large/complex **400–600 ms**. Frequent interactions should be fast; rare/epic moments can be slightly longer. Exit animations are typically ~20–30% faster than entrances.
- **Easing**: entering → ease-out/decelerate; exiting → ease-in/accelerate; moving/reordering on screen → ease-in-out/standard; progress/continuous loops → linear. Springs/overshoot are for expressive/playful brand moments (iOS/M3 Expressive) — avoid bouncy easing on utility controls. Use design tokens for curves/durations.
- **Choreography**: shared-element/container transforms show continuity; stagger list items (~20–40 ms, cap total time); fade-through for context switches; avoid animating everything at once; motion must be interruptible and follow gestures.
- **Reduce motion**: provide non-animated equivalents (crossfade/instant) when `prefers-reduced-motion`/Reduce Motion/"Remove animations" is on; disable autoplay/parallax/symbol effects; make reduced-motion the default for large spatial zoom/pan.
- **Never**: block input; hide required content behind long animation; animate layout properties (width/height/top/left) instead of transform/opacity/clip-path; scroll-jack; flash >3/s; use autoplay loops as decoration; rely on motion as the only feedback.
- **Performance**: target 60 fps; test on low-end devices; if it drops frames or adds input latency, simplify.
- Platform token sets: Apple HIG › Motion (system transitions, symbol effects, Reduce Motion); Material 3 easing/duration + Expressive spring physics; Fluent durations/curves + connected animations; CSS transitions/WAAPI + `prefers-reduced-motion`.

---

## 7. Elevation, shape & depth

- **Elevation scale**: 0 canvas → 1 raised card → 2 sticky header/FAB → 3 menus/popovers → 4 dialogs/sheets → 5 toasts/critical overlays. Define tokens per level combining **surface color + shadow + border**; don't invent one-off shadows.
- **Shadows**: subtle, low-opacity; combine a tighter key shadow with a soft ambient shadow; higher elevations get larger blur/spread; light comes from the top. In dark mode prefer lighter surfaces and faint borders over dark shadows. Avoid heavy/black "dirty" shadows and inconsistent angles.
- **Shape/radius scale**: e.g. 0 / 2 / 4 / 8 / 12 / 16 / 24 / full (pill). Map radius to component types consistently (inputs/buttons, cards, sheets, dialogs); nested corners: inner radius ≤ outer radius; pick a corner family per brand (Apple continuous corners, Material shape scale/expressive shapes, Fluent 2/4/6/8/circular, Windows 11 8 px window/4 px inner).
- **Surfaces**: canvas, surface, surface-raised, surface-overlay; avoid stacking too many cards/shadows; use spacing/borders when elevation isn't needed.
- **Depth for focus**: scrim/dim behind modals, anchor popovers to triggers with carets/arrows, sheets slide from the edge they belong to; keep z-index tokens ordered (base → sticky → dropdown → overlay → modal → toast → tooltip).

---

## 8. Data visualization

- **Message first**: one chart = one takeaway/decision. Write the title as the insight ("Signups grew 24% after launch"), subtitle for context/units; annotate important points.
- **Choose the right form**:
  - Comparison → bar chart (horizontal bars for long labels or many categories).
  - Change over time → line (≤4–5 series) or area (stacked only if part-to-whole).
  - Ranking → sorted bar.
  - Part-to-whole → stacked bar or donut/pie only for ≤5 categories where parts clearly sum; otherwise bars.
  - Distribution → histogram, box/violin, dot plot.
  - Correlation → scatter (watch overplotting; use opacity/sampling).
  - Deviation → diverging bar.
  - Flow/process → Sankey, waterfall, funnel (funnel only for real sequential drop-off).
  - Geographic → map with appropriate projection/choropleth rules.
  - Reference: FT Visual Vocabulary.
- **Honesty & axes**: bar/area charts start at zero; line charts may use non-zero baselines only when labelled and not misleading; consistent tick intervals/scales; no dual y-axes unless unavoidable and clearly marked; no 3D/perspective distortion; label truncated axes; show units and time range; state data freshness.
- **Color**: categorical palette of ~6–8 distinguishable colors, consistent series→color mapping across charts; sequential ramps for magnitude; diverging ramps centered on a meaningful midpoint; never red/green alone; highlight one series and mute others; ensure ≥3:1 contrast for key graphical elements and text labels.
- **Labels**: direct labels when possible; readable legend; avoid rotated x-axis labels where possible; format numbers/currencies/percentages per locale; show missing/null data explicitly; handle negative values and log scales clearly.
- **Interaction**: tooltips reveal exact values and work with keyboard/touch; visible focus; filters show active state and reset; linked highlighting only when it clarifies; preserve context on resize; provide table view.
- **Accessibility**: provide a data table/text summary; encode categories with patterns/labels as well as color; sufficient contrast; screen-reader descriptions (summary + table); keyboard-operable interactive charts; charts reflow on mobile/zoom (consider card summaries or horizontal scroll with labelled region).
- **Dashboards**: overview first (key KPIs + main trend), detail on demand; group related metrics; avoid vanity metrics and chartjunk; consistent time ranges/filters; loading/empty/error/stale states; test at target viewing distance (TV/desk).

---

## 9. Dark mode (cross-cutting checklist)

- [ ] Semantic tokens swap by theme; no hardcoded colors in components.
- [ ] Surfaces step up in lightness with elevation; borders remain visible; shadows are restrained.
- [ ] Brand/accent colors are adjusted (not neon on dark); text is near-white, not pure #FFF on pure #000 for large areas.
- [ ] Images/illustrations/icons/charts have dark variants or work on dark; logos remain legible.
- [ ] Contrast, disabled, placeholder, error, focus, selected states re-verified in dark mode and high contrast.
- [ ] System/Light/Dark follows platform preference and updates live; the app doesn't flash the wrong theme on load.

---

## 10. Design tokens (W3C DTCG style example)

```json
{
  "color": {
    "primitive": {
      "blue-600": { "$type": "color", "$value": "#1a73e8" }
    },
    "semantic": {
      "action-primary": {
        "$type": "color",
        "$value": "{color.primitive.blue-600}",
        "$description": "Background for primary actions"
      },
      "text-on-action": { "$type": "color", "$value": "#ffffff" }
    }
  },
  "space": {
    "md": { "$type": "dimension", "$value": "16px" }
  },
  "radius": {
    "control": { "$type": "dimension", "$value": "8px" }
  }
}
```

- **Three tiers**: primitive → semantic/alias → component. Themes (light/dark/high-contrast/brand) swap semantic values; components consume only semantic/component tokens. No raw hex/px drift in components.

---

## 11. Visual QA checklist

- [ ] Hierarchy passes the squint and grayscale tests; one primary focus per view; one primary action per region.
- [ ] Spacing/alignment follow the grid and tokens; grouping by proximity is unambiguous; no accidental cramped/loose areas.
- [ ] Type roles limited and consistent; body sizes meet platform minimums; line length 45–75ch; long/localized text and 200% scaling don't clip.
- [ ] All text/UI pairs meet contrast (4.5:1 / 3:1); color is never the only signifier; CVD/grayscale simulations pass.
- [ ] Dark mode, high contrast, reduced transparency and light mode all verified; no hardcoded colors.
- [ ] Icons from one consistent family; correct sizes/weights; icon-only controls named and tooltipped; icons optically aligned.
- [ ] Imagery sharp, compressed, responsive, alt-texted, inclusive, with dark variants where needed; no images of text.
- [ ] Motion is purposeful and tokenized; durations/easing feel right; reduced motion honored; no blocking/autoplay/scroll-jacking; animations run smoothly.
- [ ] Elevation/radius families consistent; shadows clean in light and dark; no random one-off shadows/radii.
- [ ] Charts use the right form, honest axes, clear labels/units, accessible colors, table/text alternative, and keyboard/touch tooltips.
- [ ] Brand expression is consistent yet restrained; gradients/glass don't harm contrast, legibility, or performance.
- [ ] No placeholder text, inconsistent capitalization, blurry/upscaled assets, or misaligned edges.
