# Typography & Typesetting Craft — Working Reference

Deep guidance for choosing, scaling, setting, loading, and shipping type across web and native products. Extends `visual-design.md` §3 and `content-ux-writing.md`. Grounded in Google Fonts Knowledge, web.dev typography/font guidance, W3C CSS Fonts 4 / CSS Text 4, Material 3, Apple HIG, Carbon, Fluent, and NN/g typography/readability research. Checked **December 2026**.

---

## 1. Type system architecture

- **Define roles, not one-off sizes.** Common role families: Display, Headline/Title, Subtitle, Body, Label/Caption, Overline. Material 3 uses 15 roles (Display/Headline/Title/Body/Label × Large/Medium/Small); Apple uses semantic Dynamic Type text styles; Fluent uses a type ramp; Carbon uses productive/expressive type sets. Use the platform's semantic roles on native; on web define a small set of semantic type tokens (NN/g › *Typography Terms and Definitions*; `visual-design.md` §3).
- **Limit visible hierarchy.** "A visually pleasing design generally uses no more than 3 different sizes" for hierarchy; key elements 30–50% larger; use weight/color/spacing for fine levels rather than many sizes (NN/g › *5 Principles of Visual Design*; *Anatomy of a Good Design*; `production-craft.md` §3.1–3.2).
- **Tokenize:** family, size, weight, line-height, letter-spacing, case/transform, OpenType features, and semantic role names (e.g., `type.body.md`, `type.heading.lg`) in design tokens/DESIGN.md; components consume tokens (`design-systems.md` §3; `production-craft.md` §2.1).
- **One family (at most two), used systematically.** Multiple weights/styles of one family can carry hierarchy; pair only with a clear functional reason (display vs text, brand vs product). Avoid mixing unrelated families per screen (NN/g › *Anatomy of a Good Design*; *Good Visual Design, Explained*).

---

## 2. Choosing typefaces

- **No single "best" font for online reading.** NN/g's study of high-legibility fonts found a **35% difference in reading speed between the best and worst** tested fonts, and reading speed decreased ~**11% per 20 years of age** — legibility depends on typeface, size, and reader (NN/g › *Best Font for Online Reading: No Single Answer*, 2022).
- Choose for **script coverage, language support, weights, legibility at small sizes, numerals, licensing, and performance budget**, not trend alone. Provide robust fallback stacks; test in target languages (`global-and-input.md`; Google Fonts Knowledge).
- **System fonts** are the default on native (SF Pro/New York/SF Mono, Roboto/Roboto Flex, Segoe UI Variable) and a reliable zero-download option on web (`SKILL.md` §5). **Brand fonts** are intentional choices; subset and license them.
- **Licensing:** confirm web/app/embedding rights, self-hosting permission, modification, and redistribution; don't ship fonts without a valid license. Keep license records with assets.
- **Font pairing:** limit to two families; assign clear roles (display vs body); avoid two similar-but-different sans; don't use display fonts for long body text.

---

## 3. Sizes, measure, leading, tracking

- **Base body sizes:** web **16 px**; iOS Body **17 pt**; Android Body Large **16 sp**; Windows Body 1 14 px / Body 2 16 px (verify platform refs). Inputs on iOS/web at least **16 px** to avoid auto-zoom. Avoid essential text below 12 px; 11–12 px only for secondary captions with strong contrast (`visual-design.md` §3).
- **Line height:** body ~1.4–1.6; headings 1.1–1.3, tighter as size grows; looser for long-form reading and CJK; don't use fixed-height containers that clip at larger text (`visual-design.md` §3; WCAG 1.4.4/1.4.12).
- **Line length:** 45–75 characters for Latin body (~60–65 ideal); mobile ~35–50; long-form 60–75; set `max-width` in `ch` where possible (`web.md` §2).
- **Alignment:** start-aligned ragged-right for body; avoid justified web text; right-align numbers in tables; don't center long blocks; balance short headings (`text-wrap: balance` where supported, progressive enhancement).
- **Tracking/kerning:** enable `font-kerning: normal`; tighten large display headings slightly, loosen all-caps/small caps; never apply all-caps to long text; scripts like Arabic must not receive letter-spacing (breaks joining) (`global-and-input.md`; CSS Text 4).
- **Fluid typography:** use `clamp(min, preferred, max)`/viewport units carefully with a max cap; respect user zoom and `prefers-reduced-motion` not relevant; test at 320 px and 200% zoom. Avoid viewport-only font sizing that disables zoom (`web.md` §2; design-engineering).
- **Numerals & OpenType:** tabular/lining figures for tables, financial values, timers (`font-variant-numeric: tabular-nums lining-nums`); proportional for prose; use real small caps/fractions/ligatures via `font-variant-*`/`font-feature-settings` only where supported and tested. Avoid synthetic bold/italic (`font-synthesis: none` when real faces exist) (CSS Fonts 4; MDN).
- **Variable fonts:** use axes (e.g., `wght`, `wdth`, `opsz`, `slnt`) and named instances to get responsive weights/optical sizing without many files; define families across weight/optical size; test rendering and performance; subset aggressively (Google Fonts Knowledge; NN/g › *Variable Fonts and Wide-Screen Layouts*; CSS Fonts 4).

---

## 4. Micro-typography & editorial quality

- Use proper punctuation and characters: curly quotes/apostrophes, en dash for ranges, em dash spaced per style guide, ellipsis character, multiplication sign, minus sign, ©/®/™ correctly; non-breaking spaces before units (`10 kg`) and inside short expressions; non-breaking hyphens where appropriate.
- **Avoid widows/orphans** (single word last line) with balanced headings, `text-wrap: pretty` where supported, or manual copy tuning; don't use `<br>` for layout across locales.
- **Wrapping & hyphenation:** `overflow-wrap: anywhere` only where safe, `hyphens: auto` with `lang` set; avoid breaking URLs badly; allow 30–40% expansion for localization; don't truncate essential content; preserve distinguishing words (`visual-design.md` §3; `global-and-input.md`).
- **Script-specific:** CJK needs appropriate fonts (not fallback tofu), comfortable line-height, no faux italics; Arabic/Hebrew need logical direction, bidi isolation (`dir="auto"`, `<bdi>`), no tracking; Devanagari/Thai need complex-script shaping support and taller line-height; always set `lang`/`dir` for correct shaping/hyphenation (W3C i18n; CSS Text 4; `global-and-input.md`).
- **Editorial hierarchy:** lead paragraph, subheads, pull quotes, captions, bylines, footnotes, code/keys, inline links: define distinct roles in the type system; links must remain distinguishable without color alone (underline or strong affordance; NN/g › *Guidelines for Visualizing Links*, reviewed 2026).

---

## 5. Font loading & performance (web)

- Ship **WOFF2** (with fallbacks only if legacy support requires); **subset** to used scripts/characters and use `unicode-range` for language-specific slices; avoid loading every weight/style (Google Fonts Knowledge; web.dev › *Best practices for fonts*).
- Critical brand fonts: **preload** only the 1–2 files needed above the fold (`<link rel="preload" as="font" type="font/woff2" crossorigin>`); don't preload every weight.
- Use `font-display: swap` or `optional` to avoid invisible text (FOIT); accept/plan FOUT; reserve space with fallback metrics (`size-adjust`, `ascent-override`, `descent-override`, `line-gap-override`) to reduce CLS (web.dev › *Best practices for fonts*; Chrome/web.dev font guidance).
- Keep fallback stacks metric-compatible; test font swap at slow network/CPU throttling; avoid layout shift from late fonts; self-host where privacy/performance/licensing supports it (`web.md` §2; `design-engineering.md`).
- Avoid loading fonts for icon sets when inline SVG/SF Symbols/Material Symbols are better (`iconography-and-imagery.md`).

---

## 6. Accessibility & user control

- **Resizable text:** support 200% zoom / Dynamic Type / font scale; layouts reflow, no clipping/overlap; don't set fixed heights on text containers (WCAG 1.4.4; `visual-design.md` §3).
- **Text spacing:** must survive WCAG 1.4.12 overrides (line-height 1.5×, paragraph spacing 2×, letter-spacing 0.12em, word-spacing 0.16em) without loss of content/functionality.
- **Contrast:** 4.5:1 normal text, 3:1 large text (≥24 px regular / ≥18.66 px bold); aim 7:1 for long-form body; placeholders/disabled still need to be recognizable; never images of text (WCAG 1.4.3/1.4.5/1.4.9; `accessibility.md`).
- **No text baked into images** except logos/essential imagery with full text alternative; captions/transcripts; alt text describes meaning not "image of".
- **Don't disable zoom** (`user-scalable=no`, `maximum-scale=1`); respect OS text-size settings on native; allow line-height override (`web.md` §2).
- **Readability:** short paragraphs, headings, bullets, plain language, left-aligned, avoid thin weights at small sizes, avoid long italic/all-caps blocks (`content-ux-writing.md` §4).
- **Localization:** test longest locales, RTL, CJK, numerals/currency via `Intl.*`; allow text expansion; don't lock button widths (`global-and-input.md`).

---

## 7. Typography QA checklist

- [ ] Type roles defined as semantic tokens; ≤3 sizes visible for main hierarchy; one family or purposeful pair; consistent usage per role.
- [ ] Body size meets platform minimum; line-height comfortable; measure 45–75ch (mobile 35–50); start-aligned; headings balanced.
- [ ] Numerals tabular where compared; OpenType features intentional and tested; letter-spacing/kerning correct; no tracking on Arabic.
- [ ] Fonts licensed; WOFF2/subset/unicode-range/preload/fallbacks configured; no CLS/FOUT jank; no invisible text.
- [ ] Micro-typography correct (quotes, dashes, ellipses, non-breaking spaces); no widows/orphans; long words/URLs wrap.
- [ ] 200% text/zoom, WCAG text-spacing overrides, 320 px reflow, long locales, RTL, CJK/Indic/Arabic rendering pass.
- [ ] Contrast thresholds met on rendered backgrounds; links visible without color alone; no images of text; captions/transcripts/alt text complete.
- [ ] Typography supports the brand/direction (noticeable, coherent) — not default-font sameness (NN/g 2026; `brand-and-art-direction.md`).

---

## 8. Sources

- **Google Fonts Knowledge** — [fonts.google.com/knowledge](https://fonts.google.com/knowledge) (typeface selection, pairing, variable fonts, web fonts).
- **web.dev** — [Learn Design: Typography](https://web.dev/learn/design/typography), [Best practices for fonts](https://web.dev/articles/font-best-practices).
- **W3C** — [CSS Fonts Module Level 4](https://www.w3.org/TR/css-fonts-4/), [CSS Text Module Level 4](https://www.w3.org/TR/css-text-4/), WCAG 2.2 SC 1.4.3/1.4.4/1.4.12.
- **Platforms** — [Material 3 Typography](https://m3.material.io/styles/typography/overview); [Apple HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography); [Fluent 2 Typography](https://fluent2.microsoft.design/typography); [Windows Typography](https://learn.microsoft.com/en-us/windows/apps/design/style/typography); [Carbon Typography](https://carbondesignsystem.com/building-blocks/foundations/typography/overview/).
- **Design systems** — [Polaris Typography](https://polaris.shopify.com/foundations/typography), [Atlassian Typography](https://atlassian.design/foundations/typography).
- **NN/g** — *Best Font for Online Reading: No Single Answer* (2022); *Variable Fonts and Wide-Screen Layouts*; *Legibility, Readability, and Comprehension*; *Typography Terms and Definitions*; *Good Visual Design, Explained*; *Anatomy of a Good Design*; *Guidelines for Visualizing Links* (reviewed 2026).
- **MDN** — [Variable fonts](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_fonts/Variable_fonts_guide), [`font-variant-numeric`](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric), [`@font-face`](https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face).
- Full URLs: `sources.md` + `sources-extensions.md`.
