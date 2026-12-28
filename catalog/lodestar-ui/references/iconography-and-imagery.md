# Iconography, Illustration & Photography — Working Reference

Systems for icons, illustrations, photography, and other visual assets — consistency, usability, accessibility, art direction, sourcing, and AI-image review. Extends `visual-design.md` §5 and `brand-and-art-direction.md`. Grounded in Apple HIG (SF Symbols, Images), Material Symbols/icon guidelines, IBM Design Language, Atlassian, Polaris, Carbon, NN/g icon/imagery research (2010–2026), and WCAG 2.2. Checked **December 2026**.

---

## 1. Icon system

### 1.1 One coherent family

- Pick **one** icon family per product (outline **or** filled as the base; don't mix unrelated sets). Consistent stroke weight, corner radius, cap/join style, grid, and visual weight; sizes from the family's scale (`visual-design.md` §5; Material 3 › [Icons](https://m3.material.io/styles/icons/overview); Apple HIG › [SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols)).
- **Geometry:** design/validate icons on a consistent pixel grid; typical UI sizes 16/20/24/28/32/40/48 px; align to pixel grid; simplify/de-emphasize interior detail at small sizes; optical alignment (icons often need optical nudges vs geometric centering) (`visual-design.md` §2/§5).
- **Platform-native symbols first:** SF Symbols (weights, scales, optical alignment, rendering modes), Material Symbols (variable font axes: fill, weight, grade, optical size), Fluent icons, Carbon icon library. Use native symbol sets where the platform expects them and follow their metadata/rendering rules (Apple HIG SF Symbols; Material Symbols; Fluent/Windows iconography; Carbon icons).
- **Filled vs outlined:** use filled variants consistently for selected/active states (e.g., tab bar) or emphasis; never alternate arbitrarily (`visual-design.md` §5; Apple HIG tab bars).
- **Custom icons:** draw new icons on the same grid/keyline/stroke rules as the family; review alongside existing icons at 100% and in context; keep metadata (name, keywords/accessibility label, sizes, themes, grid notes). Store as SVG (optimized, no raster icons except where unavoidable) with a source/version record.

### 1.2 Icon usability & labeling

- **Recognizability ≠ interpretation.** NN/g's icon research distinguishes whether users recognize an icon and whether they interpret its meaning correctly; both must be tested with target users, in and out of context (NN/g › *Icon Usability: When and How to Evaluate Digital Icons*, 2024/2026; *Icon Usability*; *Icon Testing*).
- Use **universally understood symbols** (search, close, back, settings, menu, share) where conventions exist; pair unfamiliar, ambiguous, or destructive concepts with **visible text**. Icon-only controls require an accessible name, and tooltips on pointer platforms (`visual-design.md` §5; `accessibility.md`).
- **Avoid ambiguous metaphors and decorative icon overload.** The sparkles icon (✨) is used for AI features but lacks standardized meaning and can mislead users (NN/g › *The Problem of the ✨ Sparkles ✨ Icon*, 2024). Don't use emoji as UI icons; don't reuse the same icon for different actions; keep icon meanings consistent across the product.
- Status/meaning icons (error, warning, success, info) need a text alternative/adjacent text; never color-only. Icons in buttons should preserve label width/loading states; icon buttons need pressed/selected state exposed (`interaction-patterns.md` §7; `accessibility.md`).
- **Icon animation** only to explain state change or draw attention to a meaningful event; respect reduced motion; don't animate decorative icons continuously (`motion-and-states.md`; WCAG 2.2.2/2.3.1).

### 1.3 Icon QA

- [ ] Single family/grid/stroke/weight; no mixed styles or emoji-as-icons; selected/active fills consistent.
- [ ] Correct sizes/optical alignment; crisp on 1x/2x and light/dark/high-contrast; meets 3:1 non-text contrast where meaningful.
- [ ] Icon-only controls have accessible names + tooltips; ambiguous/destructive icons have visible text; no duplicate meanings.
- [ ] Recognizability/interpretation tested with target users; icon meanings documented in the design system.
- [ ] SVG optimized; sprite/icon font avoided where it breaks accessibility/rendering; dark/HC variants provided.

---

## 2. Illustration system

- **Purpose first:** illustration should explain a concept, orient in an empty state, guide onboarding, soften an error, or express brand — not fill space. Decorative filler is ignored and can look generic (NN/g › *Photos as Web Content*; *Imagery in Visual Design*; `visual-design.md` §5).
- **Style system:** define a small, repeatable visual language — line/fill treatment, stroke weight, palette (derived from brand tokens), character construction, geometry/perspective, texture, level of detail, motion (if any) — and provide do/don't examples. Leading systems publish such guidance: IBM Design Language Illustration ("illustrations have a job to do; support content and guide understanding"), Atlassian Illustrations, Shopify Polaris Illustrations.
- **Consistency over quantity:** use a small library of approved illustrations; don't mix 3D blobs, flat characters, gradients, and line art on adjacent screens. Reuse and recompose rather than generating one-offs (IBM Design Language; Polaris; Atlassian).
- **Inclusive & respectful:** depict diverse ages, bodies, abilities, cultures, roles without stereotyping; avoid tribal/religious/cultural symbols carelessly; test with target audiences (`content-ux-writing.md` §2; `accessibility.md` §9).
- **AI-generated illustrations:** treat as drafts; review purpose, representation, authenticity, artifacts (hands, text, screens, reflections), consistency with the library, licensing/provenance; disclose where required (NN/g › *AI-Generated Images*, Aug 2026; `production-craft.md` §3.5). Generic AI "blob/gradient" art is a slop tell; avoid unless it is genuinely the art direction.
- **Handmade/human cues (2026):** NN/g documents AI-fatigued audiences responding to human-made qualities (hand-drawn marks, print textures, photography, organic shapes) as trust signals (NN/g › *Handmade Designs: The New Trust Signal*, Apr 2026). If used, commission/license real work or create a consistent authentic style; don't fake it with an AI filter, and keep text/legibility zones clean.
- **Accessibility:** decorative illustrations get empty alt/hidden; informative illustrations need concise alt text or supporting text; don't bake essential copy into images; animations respect reduced motion; check contrast of overlaid text.

---

## 3. Photography & imagery

- **Informative photos attract attention; decorative stock is ignored.** Eyetracking shows users scrutinize photos of real products, real people, and information-carrying images, while "feel-good" decorative imagery gets skipped (NN/g › *Photos as Web Content*, reviewed Aug 2026; *Imagery in Visual Design*; *Picture Superiority Effect*).
- **Art direction brief:** subject, setting, framing/crop, lighting, color treatment, lens/angle, props, wardrobe, people/roles, emotion, what to avoid. Keep a consistent grade across a set; show real product/UI rather than idealized mockups; don't retouch away real accessibility/diversity.
- **Relevance & honesty:** images must support the adjacent claim; no misleading stock (fake offices/teams/customers), no invented product results; avoid imagery that implies endorsement or results not actually provided (`marketing-and-public-pages.md`; `production-craft.md` §5).
- **People:** real people (not obvious stock models) when authenticity matters; respectful, non-stereotyped representation; consent/model releases; avoid tokenism.
- **Product/UI shots:** legible crops at actual display size; don't show fake dashboards or unreadable interfaces; annotate/key the relevant part; provide 2x/3x assets where needed.
- **Text over photos:** reserve a solid/scrim/local gradient backing; verify contrast on rendered image (including lightest/darkest crop areas) at all breakpoints; avoid thin fonts over busy photos (NN/g › *Ensure High Contrast for Text Over Images*, reviewed Jan 2026; WCAG 1.4.3).
- **Technical delivery:** correct aspect ratio, no upscaling/distortion; responsive `srcset`/`<picture>` with AVIF/WebP + fallback; explicit width/height or `aspect-ratio` to prevent CLS; lazy-load below the fold, prioritize LCP image; compress; LQIP/blurhash placeholders where appropriate; optimize SVG; provide dark-mode variants or choose images that work on both; don't put essential text in images (`visual-design.md` §5; `design-engineering.md`; web.dev image guidance).
- **Licensing & provenance:** record source, photographer/illustrator, license/usage rights, expiration, territory, model/property releases, AI generation metadata; don't use unlicensed images or imitate a living artist's style.

---

## 4. AI-generated imagery workflow (NN/g 2026 + provenance)

NN/g's 2026 study (n = 77, 6 hero images, one workplace context) found **no inherent trust penalty** for undisclosed AI images vs stock photography in that test (small, mostly non-significant differences), but **participants who suspected AI rated the site less favorably**, and representation shaped responses. Do not generalize beyond that tested context (NN/g › *AI-Generated Images Can Perform as Well as Stock Photography*, Aug 2026; `verification-and-ai-evaluation.md` §3.2).

Before shipping any AI image:

1. **Purpose** — does it support the message/task, or is it decoration?
2. **Representation** — who is shown/missing; roles; stereotypes; diversity; respect.
3. **Authenticity** — believable people/settings/interactions; not implying fake customers/products/testimonials.
4. **AI errors** — text, hands, screens, glass reflections, logos, backgrounds, physics.
5. **Context** — final crop/size/placement, text-over-image contrast, mobile crop, dark mode.
6. **Provenance/licensing** — tool terms, training-data/consent concerns, commercial-use rights, C2PA/metadata where supported, disclosure where required (e.g., EU AI Act Art. 50) or where it could mislead (`ai-ux.md`; `sources.md`).

---

## 5. Asset system & governance

- Maintain libraries for icons, illustrations, photography/art direction, and logos with: naming convention, variants (sizes, light/dark/HC), formats (SVG/AVIF/WebP/PNG), usage rules, do/don't, license/provenance metadata, owner and review cadence.
- Document when to use an icon vs illustration vs photo vs none; provide empty-state/onboarding/error sets rather than ad-hoc assets.
- Review new assets against the family's style/grid/color tokens before merging; deprecate old assets with migration notes (`design-systems.md` §5–§6).
- Measure asset performance (size, LCP/CLS impact, broken links/missing alts); run automated checks for alt text, dimensions, formats.

---

## 6. Imagery QA checklist

- [ ] Icons: one family/grid/stroke; correct sizes; crisp; selected/filled consistent; named/tooltipped; meanings tested; no emoji-as-icons; accessible names.
- [ ] Illustrations: purposeful, consistent style system, inclusive/respectful, licensed/provenance recorded, text zones clear, decorative hidden from AT.
- [ ] Photos: informative/real, art-directed, representative, licensed/released, honest, not misleading; text contrast over images passes on rendered crops.
- [ ] Technical: responsive sizes/formats, explicit dimensions, lazy/eager loading by fold, compression, dark/HC variants, no image-of-text, alt text/long descriptions/captions.
- [ ] AI images: purpose/representation/authenticity/errors/context/provenance reviewed; disclosure where required; no fake trust signals.
- [ ] Asset library governance: naming, variants, metadata, ownership, review, deprecation in place.

---

## 7. Sources

- **Apple HIG**: [SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols), [Images](https://developer.apple.com/design/human-interface-guidelines/images), App icons, Tab bars.
- **Material**: [Icons overview](https://m3.material.io/styles/icons/overview), [Applying icons](https://m3.material.io/styles/icons/applying-icons), [Designing icons](https://m3.material.io/styles/icons/designing-icons), [Material Symbols](https://fonts.google.com/icons).
- **IBM Design Language**: [Iconography](https://www.ibm.com/design/language/iconography/overview), [Illustration](https://www.ibm.com/design/language/illustration/overview); [Carbon icons](https://carbondesignsystem.com/elements/icons/library/).
- **Atlassian**: [Iconography](https://atlassian.design/foundations/iconography), [Illustrations](https://atlassian.design/foundations/illustrations); **Polaris**: [Icons](https://polaris.shopify.com/foundations/icons), [Illustrations](https://polaris.shopify.com/foundations/illustrations); **Windows/Fluent**: [Icons](https://learn.microsoft.com/en-us/windows/apps/design/style/icons).
- **NN/g**: *Icon Usability: When and How to Evaluate Digital Icons* (2024/2026); *The Problem of the ✨ Sparkles ✨ Icon* (2024); *Photos as Web Content* (reviewed 2026); *Imagery in Visual Design*; *Picture Superiority Effect* (2026); *Ensure High Contrast for Text Over Images* (reviewed 2026); *AI-Generated Images Can Perform as Well as Stock Photography* (Aug 2026); *Handmade Designs: The New Trust Signal* (Apr 2026).
- **WCAG 2.2**: 1.1.1, 1.4.3, 1.4.5, 1.4.11, 1.4.13, 2.2.2, 2.3.1.
- Full URLs: `sources.md` + `sources-extensions.md`.
