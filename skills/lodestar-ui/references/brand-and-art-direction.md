# Brand Identity & Art Direction — Working Reference

How a production product builds a recognizable, coherent brand system — and expresses it through interface, imagery, typography, color, motion, and voice without pasted-on decoration or imitation. Grounded in Apple HIG Branding, IBM Design Language, NN/g brand/visual/imagery research (2010–2026), Shopify Polaris, Atlassian, Google Brand Resource Center, and Linear brand documentation. Checked **December 2026**.

Companion files: `typography-craft.md`, `color-and-theming.md`, `iconography-and-imagery.md`, `motion-and-states.md`, `production-craft.md`, `content-ux-writing.md`.

---

## 1. What brand is (and is not) in UI

- **Content and usability first; brand through the system.** Apple HIG asks apps/games to express a unique identity while feeling at home on the platform — expressing brand through color, typography, imagery, illustration, motion, and writing, integrated into the experience rather than bolted on; avoid repeating splash screens/logos without value and never copy another brand (Apple HIG › [Branding](https://developer.apple.com/design/human-interface-guidelines/branding)).
- **"Uniquely Unified" test (IBM):** continuity and creativity coexist — repeatable/reusable elements unify the experience while distinctive execution creates uniqueness. IBM's test: *"If you covered up our logo or name, would you identify an execution as being designed by IBM?"* (IBM Design Language › [Principles](https://www.ibm.com/design/language/philosophy/principles), updated 2026).
- **Brand is a system of decisions, not a moodboard.** Tokens, components, content patterns, imagery, and motion all carry brand; a logo pasted on a generic template fails the test (NN/g › *The Template Trap*, 2025; *Design Taste vs. Technical Skills*, 2024).
- **Copying a famous site is not brand strategy.** Successful sites' design elements often rely on context/constraints that do not transfer; copying surface elements without the reasoning hurts usability and identity (NN/g › *Should You Copy a Famous Site's Design?*; *Prompt to Design Interfaces*, 2025).
- **Human craft is a trust signal in the AI era.** NN/g's *Handmade Designs: The New Trust Signal* (Apr 2026) documents AI-fatigued audiences gravitating toward handmade aesthetics (linocut/naive illustration, risograph, watercolor, hand-lettered type, organic shapes/visible textures, wabi-sabi imperfection) and warmer, human-sounding copy. Use it only if authentic to product/users/team; don't use warmth to conceal product weaknesses; test with users. It is art direction, not a fake filter — accessibility, legibility, and performance still apply.
- **AI-generated brand assets are drafts, not identity.** Review every generated image/illustration for purpose, representation, authenticity, AI artifacts, final crop/context, provenance and disclosure (NN/g › *AI-Generated Images*, Aug 2026; `production-craft.md` §3.5).

---

## 2. Brand foundation (before visual execution)

1. **Positioning & promise** — who the product is for, what it uniquely does, why it is credible (source: business strategy/user research; do not invent).
2. **Brand personality & voice** — 3–4 attributes with "we are / we're not" examples; tone shifts by moment (error, success, sensitive, legal, AI) (`content-ux-writing.md` §2).
3. **Product-specific design principles** — take a stand on tradeoffs, name the value that wins, connect to user impact, keep them few and non-conflicting (NN/g › *Crafting Product-Specific Design Principles to Support Better Decision Making*, 2020).
4. **One organizing idea** — a single design vision/intent that small and large decisions serve (NN/g › *Design Taste vs. Technical Skills*, May 2024; `production-craft.md` §2.2).
5. **Distinctive brand assets** — a small set of recognizable, reusable elements used consistently across product, marketing, docs, and comms (e.g., logo lockup, color roles, signature type treatment, shape/radius language, icon/illustration style, motion signature, sound, photographic treatment). Consistency + repetition build recognition; avoid changing them per page.
6. **Accessibility & inclusion constraints** — brand colors/surfaces must meet contrast; type must scale; imagery must represent people respectfully and not rely on stereotypes; motion must honor reduced-motion (`accessibility.md`; `typography-craft.md`; `iconography-and-imagery.md`).

*Synthesis:* record these in a short brand brief before picking colors/fonts; if the user hasn't supplied brand facts, state assumptions or ask one concise question instead of inventing a brand (`production-craft.md` §2.1).

---

## 3. Identity system elements

### 3.1 Logo & marks

- Provide approved lockups (primary, compact/mark, monochrome, light/dark) and define **clear space**, **minimum size**, **backgrounds**, and **misuse** (stretch, recolor, shadow, crop, low contrast, busy photos). Place at consistent positions; logo should link home on web.
- Don't use the logo as decoration or repeat it inside content; don't bake essential navigation into a logo image; provide accessible name/alt when it is a link/image.
- App icons follow platform masks/grids (Apple continuous corners, Android adaptive icon layers, Windows assets); test at small sizes and on light/dark/tinted backgrounds (`visual-design.md` §5; Apple HIG App icons; Material adaptive icons).

### 3.2 Color, typography & shape as brand carriers

- Brand color must work as **semantic roles**, not just a swatch: primary/action, container, on-colors, neutrals, states; verify light/dark/high-contrast (`color-and-theming.md`).
- Typography roles and scale are part of brand expression; brand fonts are optional — if used on web, plan fallback stacks, licensing, subsetting, and performance (`typography-craft.md`; Google Fonts Knowledge; Apple HIG Typography).
- Shape/radius/elevation families should be consistent per component class; intentional shape language (not every container rounded the same) (`visual-design.md` §7; Material shape scale; Fluent geometry; Apple continuous corners).

### 3.3 Imagery, illustration, iconography & motion

- Define an art-direction brief: subjects, framing/crops, lighting, color grading, environment, people/roles, props, level of realism, do/don't examples. Keep photography/illustration consistent across product, marketing, empty states, onboarding, and errors (`iconography-and-imagery.md`).
- Icons come from one coherent family with consistent grid/stroke/radius/fill rules; custom icons follow the same geometry (`iconography-and-imagery.md` §1).
- Motion signature: repeatable easing/spring/duration tokens and a small set of branded transition moments (productive motion for task; expressive motion reserved for meaningful moments) (`motion-and-states.md`; Carbon Motion; M3 Expressive motion theming).
- Writing is brand: terminology, capitalization, voice, microcopy patterns (`content-ux-writing.md`; Apple HIG Writing; Mailchimp/Google/Microsoft/GOV.UK style guides).

### 3.4 Brand in product vs marketing

- **Product surfaces:** quiet confidence — brand through tokens, type, color, iconography, illustrations, micro-interactions, and voice; never let brand expression break platform conventions or accessibility (Apple HIG Branding; `SKILL.md` priority order).
- **Marketing surfaces:** can be more expressive (bigger type, imagery, motion), but still follow the same brand system and evidence rules (`marketing-and-public-pages.md`).
- **Signature moments:** first-run, empty states, milestones/success, onboarding, 404/error pages, notifications, packaging/receipts — pick a few where brand adds warmth or clarity; avoid confetti/noise on routine actions (`content-ux-writing.md` §3; `motion-and-states.md`).

---

## 4. Art direction workflow

*Synthesis — sequence assembled from the cited guidance; individual rules attributed inline.*

1. **Collect inputs:** positioning, audience, product truth, competitors/category conventions, existing brand assets, content/data, references (NN/g › *Prompt to Design Interfaces*, Dec 2025).
2. **Write the direction brief:** one organizing idea; 3–5 adjectives with concrete visual consequences; references with what to take/not take (style vocabulary, not "modern/clean"); explicit anti-goals (e.g., "no generic purple gradient, no glass cards, no stock handshake").
3. **Build a compact reference board** (moodboard/product screens/type/photo/illustration/motion) and **analyze references** — for images, describe typography, palette, spacing/layout, imagery, motion cues, then translate into tokens/components; never copy a brand's identity (NN/g › *Prompt to Design Interfaces*; *Should You Copy a Famous Site's Design?*).
4. **Translate to tokens & components:** color roles, type scale, spacing/grid, radius/elevation, icon/illustration style, motion tokens, imagery treatment, voice; validate contrast and states (`color-and-theming.md`; `typography-craft.md`; `design-systems.md`).
5. **Design signature + restraint:** one or two memorable brand moments; everything else quiet and usable. If every element shouts, nothing is branded (NN/g › *5 Principles of Visual Design*; IBM *Carefully Considered*).
6. **Audit against "logo-covered" test:** cover the logo/name — is the product still recognizable as this brand? If not, strengthen coherent distinctiveness, not decoration (IBM *Uniquely Unified*; NN/g › *Design Taste*).
7. **Test with humans when risk warrants:** 5-second impression, preference test (only immediately detectable differences, limited elements changed, counterbalanced), word-choice/desirability, behavioral tasks before aesthetic questions (`production-craft.md` §4; NN/g › *Testing Visual Design*, Dec 2024).

---

## 5. Brand & art-direction anti-slop red flags

- Generic default look: neutral sans + bright accent, default component-library skin, no rationale (NN/g › *Good from Afar*, 2025/2026; *Prompt to Design Interfaces*, 2025).
- Unadapted template, copied brand, or "design like Apple/Stripe/Linear" without context (NN/g › *The Template Trap*; *Prompt to Design Interfaces*).
- Inconsistent identity: multiple icon styles, mixed illustration styles, random radii/shadows, several accent colors, logos/symbols repeated as decoration.
- AI clichés: glossy purple/blue gradient blobs, generic glassmorphism cards without contrast plan, emoji-as-icons, sparkles icon for everything AI (NN/g › *The Problem of the ✨ Sparkles ✨ Icon*, 2024; *Glassmorphism*, 2024; *Liquid Glass Is Cracked*, 2025).
- Fake social proof, invented brand names/client logos, stock "diverse handshake" photos that add no information, decorative images users ignore (NN/g › *Photos as Web Content*; `production-craft.md` §5).
- Fake "handmade" styling that hurts legibility/performance or mimics another artist's work; human touches must be authentic, licensed, and consistent.
- Brand voice mismatch: hype/superlatives in high-stakes errors or consent, anthropomorphic AI claims, jargon, inconsistent terminology (`content-ux-writing.md` §1–§2).

---

## 6. Brand system checklist

- [ ] Brand facts sourced from user/existing brand; assumptions stated; no invented brand.
- [ ] Positioning, personality/voice, product-specific design principles, and one organizing idea written down.
- [ ] Logo lockups, clear space/min size/misuse, light/dark variants, accessible usage documented.
- [ ] Distinctive assets chosen (2–5) and applied consistently across product/marketing/docs.
- [ ] Color roles, type scale, spacing/grid, shape/elevation, icon/illustration/photo/motion/voice defined as tokens/patterns, contrast-validated.
- [ ] Art-direction brief + reference analysis + do/don't examples exist; references are not copied brands.
- [ ] Brand passes "logo-covered" recognizability test; brand expression doesn't break platform conventions, accessibility, or performance.
- [ ] Human/handmade or expressive touches are intentional, licensed, legible, and consistent.
- [ ] AI-generated brand assets audited for purpose/representation/authenticity/errors/context/provenance and labeled where required.
- [ ] Brand/desirability perception tested with users when risk warrants (5-second, preference, word choice, behavioral tasks).

---

## 7. Sources

- **Apple HIG**: [Branding](https://developer.apple.com/design/human-interface-guidelines/branding), App icons, Typography, Color, Images, Writing.
- **IBM Design Language**: [Principles](https://www.ibm.com/design/language/philosophy/principles), [Color](https://www.ibm.com/design/language/color/), [Iconography](https://www.ibm.com/design/language/iconography/overview), [Illustration](https://www.ibm.com/design/language/illustration/overview).
- **Google**: [Brand Resource Center](https://about.google/brand-resource-center/); Material 3 color/typography/shape/motion.
- **Shopify Polaris**: [Brand](https://polaris.shopify.com/foundations/brand), [Illustrations](https://polaris.shopify.com/foundations/illustrations), [Icons](https://polaris.shopify.com/foundations/icons), [Content](https://polaris.shopify.com/content).
- **Atlassian Design System**: [Foundations](https://atlassian.design/foundations/typography) (typography, color, iconography, illustrations).
- **Linear**: [Brand Guidelines](https://linear.app/brand); **Figma**: [Best Practices](https://www.figma.com/best-practices/).
- **NN/g**: *Should You Copy a Famous Site's Design?*; *Handmade Designs: The New Trust Signal* (2026); *The Template Trap* (2025); *Design Taste vs. Technical Skills* (2024); *Crafting Product-Specific Design Principles* (2020); *Prompt to Design Interfaces* (2025); *AI-Generated Images* (2026); *Photos as Web Content* (reviewed 2026); *The Problem of the ✨ Sparkles ✨ Icon* (2024); *Testing Visual Design* (2024); *Good from Afar* (2025/2026); *Glassmorphism* (2024); *Liquid Glass Is Cracked* (2025/2026).
- Full URLs: `sources.md` + `sources-extensions.md`.
