# Production Design Craft & Anti-Slop — Working Reference

How to produce production-grade UI instead of generic "AI slop": assemble real context, choose one intentional direction, apply expert visual craft, avoid documented AI failure patterns, validate with users, and gate delivery. Grounded in NN/g research (2024–2026), Google Labs DESIGN.md, IBM Design Language / Carbon, Apple HIG, Material 3, Fluent 2, Shopify Polaris, GOV.UK and WCAG 2.2; checked **December 2026**. Companion files: `visual-design.md`, `design-systems.md`, `verification-and-ai-evaluation.md`, `design-critique-and-redesign.md`, `checklists.md`.

Every rule below is either attributed to its source inline or explicitly labeled *Synthesis* (workflow assembly only, derived from the cited findings).

---

## 1. Why AI output becomes slop (evidence)

- **Models default to the average of their training data.** "An AI model has been trained on a huge number of search screens, so when you ask for one, it produces an average search screen." It knows what software generally looks like — not your users, domain, design standards, or research, unless that knowledge is in the context (NN/g › *UX-Context Design*, Jul 2026). Context = the request plus instructions, standards, examples, and background; it "leans" the output in a direction.
- **Without specific visual direction, AI tools converge on a generic look.** NN/g's prototyping evaluation (Oct 2025; reviewed Aug 2026) found outputs defaulted to a "similar, generic look using sans-serif typeface and minimalistic styling" with bright accent colors; tools often relied on Shadcn and Tailwind CSS defaults; screens were "flat and interchangeable" and resembled unpolished wireframes (NN/g › *Good from Afar, But Far from Good*).
- **Vague prompts produce structural failures.** Generic prompts produced "Frankenstein layout" outputs: unnecessary visual clutter, repeated design elements, counterintuitive content flow, visually prominent containers with low information density, and large single-number cards that occupy space but add little actionable insight; hierarchy often contradicted content priority (NN/g › *Prompt to Design Interfaces*, Dec 2025).
- **Ambiguous words trigger the wrong pattern.** "Profile page" was interpreted by several tools as a social-media profile (photo, email, contact info) instead of a course-attendee page, pushing task content down; the same pattern is force-fit into a prescribed template when the scenario exceeds the model's training data (NN/g › *Good from Afar*, 2025/2026).
- **Detailed context improves results, but nuance is still missed.** Detailed prompts (components, design language, states) produced outputs close to human designs; attached artifacts (sketch, mockup, Figma frame) improved fidelity further; code-based tools with detailed specs came closest. Even so, outputs missed hierarchy/grouping, overused colors, had poor contrast, and inconsistent margins — "good from afar, but far from good" (NN/g › *Good from Afar*, 2025/2026).
- **Prompt specificity is teachable.** NN/g's Dec 2025 study recommends precise visual keywords instead of "simple, clean, modern", lightweight visual references, AI-assisted visual analysis, realistic mock data, and code snippets; visual fidelity alone is not design quality (NN/g › *Prompt to Design Interfaces*, Dec 2025).
- **Design-system integration is the missing piece in generic generators.** No genAI tool effectively supported established design systems; prototypes assembled from random elements were not useful; 500-character prompts are not enough to carry the context a real design needs (NN/g › *AI Design Tools Are Marginally Better*, May 2025).
- **Adoption is high, but quality and verification are the brakes.** In NN/g's 2026 survey (n = 521), output quality (54%) and data privacy/security (50%) were the top adoption barriers; 69% of open comments expressed some negative sentiment; unreliable output and the burden of verifying it was the most-cited negative reason (40 of 155 negative comments), with respondents describing "AI slop" and cleaning up others' prototypes (NN/g › *AI in UX*, Oct 2026).
- **Obvious AI artifacts damage trust and clarity.** "Copy, graphics, and audio that are so obviously AI-generated ... become awkward distractions (and reputation killers)"; AI messaging can overwhelm the core value proposition; features get built because they can be, not because users need them (NN/g › *The Custodial Era of UX*, Aug 2026).
- **Taste is discernment, not generation capability.** Generative AI lowers the barrier to making things, but quality comes from intentional decisions organized around "a single organizing thought, idea, or vision" plus strategic judgment about users and business goals (NN/g › *Design Taste vs. Technical Skills*, May 2024).
- **Templates are raw material, not answers.** Template-derived deliverables are "often polished but lack originality, personal insight, and the depth that comes from iteration, reflection, and exploring alternative directions" (NN/g › *The Template Trap*, May 2025).
- **Agent-facing lint rules confirm the failure modes.** Google Labs' DESIGN.md linter warns that when colors exist but no `primary` color is defined, agents will auto-generate one; when typography tokens are missing, agents will use default fonts; and it checks component foreground/background pairs for WCAG AA (4.5:1) contrast (Google Labs › DESIGN.md README, alpha, checked Dec 2026).
- **AI fatigue makes human craft a trust signal.** NN/g's *Handmade Designs: The New Trust Signal* (Apr 2026) documents AI-fatigued audiences gravitating toward handmade styles (linocut/naive illustration, risograph, watercolor, hand-lettered type, organic shapes/visible textures, wabi-sabi imperfection); warmth must be authentic to the product (pair with human-sounding copy, test with users, don't hide weaknesses) — not a fake texture; legibility/accessibility still apply (`brand-and-art-direction.md`; `iconography-and-imagery.md`).
- **Visual trends can hurt usability.** NN/g's *Liquid Glass Is Cracked, and Usability Suffers in iOS 26* (Oct 2025/updated 2026) reports crowded/smaller tap targets, lost predictability, changing conventions, and discoverability decline in iOS 26. Don't adopt a trend by default; test legibility, targets, wayfinding, and performance (`visual-design.md` §4; `apple-hig.md`).
- **More evidence doesn't remove the nuance gap.** Even detailed prompts/attached artifacts still missed hierarchy/grouping, overused colors, poor contrast, inconsistent margins — "good from afar, but far from good" (NN/g › *Good from Afar*, 2025/2026). Production bar remains a critique/iterate/verify loop, not one-shot generation (`generation-playbook.md`).

---

## 2. Generation protocol (Synthesis — workflow assembled from the cited findings; individual rules attributed inline)

### 2.1 Assemble the context pack first

1. **Read existing project context before designing**: `DESIGN.md` or equivalent, design tokens, design-system docs/components, brand assets, research synthesis, content glossary, and interaction standards (NN/g › *UX-Context Design*, Jul 2026; NN/g › *AI in UX*, Oct 2026).
2. **If context is missing, create a minimal context pack** from what the user supplied; if brand facts are unknown, state assumptions or ask one concise question. Do not silently invent a brand or copy another company's identity (NN/g › *Prompt to Design Interfaces*, Dec 2025; NN/g › *UX-Context Design*, Jul 2026).
3. **Include visual tokens + rationale.** Google Labs DESIGN.md combines machine-readable tokens (colors, typography, rounded, spacing, motion, components) with plain-language prose explaining what each value is for and how to apply it, including do's and don'ts (Google Labs › DESIGN.md; NN/g › *UX-Context Design*, Jul 2026).
4. **Include UX context beyond visuals** (NN/g proposes a "UX.md"-style file as a hypothesis, Jul 2026):
   - **Research synthesis** — findings stated as constraints (e.g., "users abandon setup when asked for information they do not have on hand");
   - **Interaction standards** — when to confirm vs. allow undo, how errors are worded, expert vs. novice optimization;
   - **Glossary** — the product's and users' vocabulary;
   - **User models** — expertise, concerns, goals, what does not work;
   - **World models** — context of use: interruptions, stress, compliance/audit requirements, device conditions.
5. **Provide real content.** Use real labels, data, and examples whenever available; if not, generate realistic mock data (e.g., JSON) first and refine the design around it (NN/g › *Prompt to Design Interfaces*, Dec 2025).
6. **Validate the context before generating UI**:
   - `primary` color exists; typography tokens exist (DESIGN.md lint: otherwise agents auto-generate a color / use default fonts);
   - component `backgroundColor`/`textColor` pairs meet WCAG AA 4.5:1 for normal text; verify large text (3:1) and non-text/UI (3:1) too;
   - token references resolve; no orphaned or misspelled token groups (Google Labs › DESIGN.md lint rules; WCAG 2.2 SC 1.4.3/1.4.11).

**Minimal DESIGN.md-style skeleton (canonical section order from the Google Labs spec — sections may be omitted, but present ones must stay in this order):**

```markdown
---
name: <Brand / product>
colors:
  primary: "#..."
  on-primary: "#..."
  secondary: "#..."
  tertiary: "#..."
  neutral: "#..."
typography:
  h1: { fontFamily: "...", fontSize: "...", fontWeight: ..., lineHeight: ..., letterSpacing: "..." }
  body-md: { fontFamily: "...", fontSize: "...", ... }
rounded: { sm: "...", md: "...", ... }
spacing: { sm: "...", md: "...", ... }
motion:
  <token>: { duration: "...", timingFunction: "..." }
components:
  button-primary: { backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", rounded: "{rounded.sm}", padding: "..." }
---

## Overview
<one organizing idea; brand & style intent>
## Colors
<what each color means and where it is allowed>
## Typography
<roles, usage, limits>
## Layout
<grid, spacing, breakpoints>
## Elevation & Depth
<levels, shadows, materials>
## Shapes
<radius family, nesting rules>
## Motion & Micro-interaction
<productive vs expressive moments, durations, reduced-motion>
## Voice & Content Strategy
<voice, tone shifts, terminology, real examples>
## Components
<states, variants; link to code via @path where useful>
## Do's and Don'ts
<explicit constraints>
```

*(Section names/order, token types, references like `{colors.primary}`, and external `@path` component references are defined by the DESIGN.md spec. DESIGN.md is alpha/draft — use DTCG for token interchange; see `design-systems.md` §3 and `sources.md`.)*

### 2.2 Choose one intentional direction

- **State one organizing idea/vision** and make every small and large decision serve it; taste is strategic and intentional, connecting micro-visual details to user and business goals (NN/g › *Design Taste vs. Technical Skills*, May 2024).
- **Write or use product-specific design principles** when tradeoffs arise. Effective principles: take a stand on which value matters (name the conflict), inspire empathy (why it matters to users), are concise and memorable, do not conflict with one another, and are few enough to remember (NN/g › *Crafting Product-Specific Design Principles*, Aug 2020).
- **Express the brand through the system, not decoration**: put content and usability first; express brand through color, typography, imagery, illustration, and motion; keep branding integrated (not pasted on), avoid repeated logos/splash screens without value, and never copy another brand's identity (Apple HIG › Branding; NN/g › *Prompt to Design Interfaces*, Dec 2025). Full brand/art-direction system: `brand-and-art-direction.md`.
- **Give the product a recognizable, coherent visual language**: continuity and creativity co-exist; repeatable, reusable elements unify the experience while distinctive use of them creates uniqueness — IBM's test: "If you covered up our logo or name, would you identify an execution as being designed by IBM?" (IBM Design Language › Principles, *Uniquely Unified*, updated Dec 2026).
- **Do not let a template or default library choose the look.** Start from the goal and context; adapt templates deliberately; a polished template output without context lacks originality and depth (NN/g › *The Template Trap*, May 2025).

### 2.3 Give precise direction (when prompting or specifying)

- **Specify the brief**: user, task, page goal, primary action, content order/priority, components, design language, interaction states, platform, constraints (NN/g › *Good from Afar*, 2025/2026).
- **Use precise visual vocabulary, not vague adjectives**: instead of "simple, clean, modern, trendy", name an established style or design-system language (e.g., neobrutalist, glassmorphic, flat, editorial, Material 3, Carbon, Fluent, a specific project system). Do not say "design like Apple/Airbnb" — famous brands do not guarantee good design in your context, and copying identity is not sustainable (NN/g › *Prompt to Design Interfaces*, Dec 2025).
- **Attach lightweight references** when possible: moodboard, inspiration image, screenshot of the design system, sketch, existing mockup, or link to a Figma frame; connect to real design tokens/components where the tool supports it (higher precision than screenshots) (NN/g › *Prompt to Design Interfaces*, Dec 2025; *Good from Afar*, 2025/2026).
- **If only a reference image exists**, use a multimodal model to describe its visual characteristics (typography, palette, spacing, layout, imagery, motion cues) and feed that description into the direction (NN/g › *Prompt to Design Interfaces*, Dec 2025).
- **Provide content and data**: real data from the product/content team, or generated realistic mock data; the design must support the content, not the reverse (content-focused design) (NN/g › *Prompt to Design Interfaces*, Dec 2025).
- **Provide code/component constraints**: project components or open-source design-system snippets (check license/permission); prefer source-of-truth tokens/components over screenshots; beware long snippets eating context (NN/g › *Prompt to Design Interfaces*, Dec 2025).
- **Ask the model to critique its own brief/prompt** for missing context, requirements, or risks before generating (NN/g › *Prompt to Design Interfaces*, Dec 2025).
- **Treat visuals as provisional until validated**: AI prototypes are for ideation, concept exploration, proof-of-concept demos, and rapid usability testing — not final production without validation, iteration, and refinement (NN/g › *Good from Afar*, 2025/2026).

---

## 3. Production visual craft bar (sourced rules)

### 3.1 Composition, hierarchy & grid

- **Hierarchy must match content priority.** One primary focus per view; guide the eye in order of importance using 2–3 cues (size, weight, color/contrast, spacing, placement) — if everything is emphasized, nothing is (NN/g › *5 Principles of Visual Design*, 2020/2026; *Good Visual Design, Explained*, Nov 2025).
- **Limit size variation.** "A visually pleasing design generally uses no more than 3 different sizes"; use 2–3 typeface sizes for hierarchy; make the key element 30–50% larger than others (NN/g › *5 Principles*, 2020/2026; *Good Visual Design*, 2025; *Anatomy of a Good Design*, 2023).
- **Group related things and order content logically**: near = related; more space weakens relationship; use space to create groups without lines; content should flow general → specific; related items belong together (NN/g › *5 Principles*; Carbon › Spacing; NN/g › *Prompt to Design Interfaces*).
- **Use a grid and align everything**: column/modular grids define predictable alignment; use consistent gutters; align typography and elements to grid lines (NN/g › *Good Visual Design*, 2025; *Anatomy*, 2023). Carbon's 2x Grid: **8 px mini unit**, fixed **16 px padding** at standard breakpoints, fluid/fixed/hybrid grids, breakpoints **320 / 672 / 1056 / 1312 / 1584 px** with 4/8/16/16/16 columns, margins 0/16/16/16/24 px; sizing scale **8 / 16 / 24 / 32 / 48 / 64 / 80 px**; use aspect ratios **1:1, 2:1, 2:3, 3:2, 4:3, 16:9** for boxes; keep visible vertical and horizontal key lines (Carbon › 2x Grid, updated Sep 2026).
- **Choose a balance mode intentionally**: symmetrical = quiet/static; asymmetrical = dynamic/engaging; radial = draws the eye to the center (NN/g › *5 Principles*, 2020/2026).
- **Whitespace is structural**: give important elements extra surrounding space to signal importance; a UI may have dense sections, but the whole page should not be crowded — let the eye rest (Carbon › Spacing, updated Sep 2026).
- **Remove gratuitous elements**: AI outputs often add clutter, duplicate blocks, and repeat information; screen space and attention are scarce — combine/reduce, remove decorative noise, and keep the task path obvious (NN/g › *Prompt to Design Interfaces*; NN/g › *The Custodial Era of UX*; IBM Design Language › *Carefully Considered*).

### 3.2 Typography

- **One family (or at most two), used as a system.** Use one font family with multiple styles/weights and a few color variations to differentiate content; avoid many type styles; use the same style for the same purpose consistently (NN/g › *Anatomy*, 2023; *Good Visual Design*, 2025).
- **Reading comfort**: for long text use comfortable leading and shorter line lengths; slightly increase default leading when there are several or long paragraphs (NN/g › *Good Visual Design*, 2025); (see `visual-design.md` §3 for 45–75ch measure, sizes, scaling, and platform fonts).
- **Weight discipline**: IBM Carbon recommends Light (300), Regular (400), Semibold (600); Semibold is ideal for section headers but should not be used for long text; italics only for titles of works, technical terms, names, captions (Carbon › Typography, updated Sep 2026).
- **Keep running text neutral**: use neutral type color for running text; reserve color for meaning — primary color for links/primary actions, other colors for code/warnings/alerts; "Color is not for decoration" (Carbon › Typography, updated Sep 2026).
- **Icons share one geometry**: consistent stroke width, corner radius, and size; label icons where needed (NN/g › *Anatomy*, 2023; see `visual-design.md` §5).

### 3.3 Color, surfaces & depth

- **Restrain the palette.** A monochromatic or two-color palette creates balance and hierarchy and lets content stand out; limit palette to 3–4 colors; neon/highlighter colors distract; only experiment with complex harmonies with strong color skill (NN/g › *Good Visual Design*, 2025; *Anatomy*, 2023).
- **Neutral-dominant, action-accented**: Carbon's default themes are dominated by neutral grays with subtle value shifts for zones; core blue is the primary action color; additional colors are used sparingly and purposefully (Carbon › Color, updated Sep 2026).
- **Layering and themes**: define role-based semantic tokens, not raw hex; in light themes layers alternate White / Gray 10; in dark themes each added layer gets one step lighter; verify every theme (Carbon › Color, updated Sep 2026; see `visual-design.md` §4, §9).
- **Interaction states are systematic**: hover changes a half step lighter (100–70) or darker (60–10); active two steps; selected one step; focus uses a visible 2 px border with ≥3:1 contrast; disabled is de-emphasized gray and is not the only cue (Carbon › Color, updated Sep 2026; WCAG 2.2).
- **Gradients and shadows**: if used, use only two monochromatic/analogous colors, add opacity, keep a consistent light source, and match direction to shape (linear for rectangles, radial for circles); foreground/background shifts should use similar saturation (e.g., white + light gray; black + dark gray) and not extreme contrast (NN/g › *Anatomy*, 2023).
- **Glassmorphism only with a contrast plan**: translucent elements can fail contrast over variable backgrounds — test rendered pixels, use more blur on busy backgrounds, consider simple backgrounds, use established system materials (e.g., Fluent Acrylic), offer solid fallbacks / respect Reduce Transparency & Increase Contrast, and use glass sparingly (NN/g › *Glassmorphism*, Jun 2024; Apple HIG › Materials; Fluent › Materials).
- **Contrast is non-negotiable**: 4.5:1 normal text, 3:1 large text and UI/focus/graphics; check actual rendered background including images, gradients, glass (WCAG 2.2 SC 1.4.3/1.4.11; NN/g › *5 Principles*).

### 3.4 Motion

- **Classify motion as productive or expressive**: productive motion is subtle, efficient, out of the way — for task focus and microinteractions (button states, dropdowns, revealing info, table rendering); expressive motion is for significant moments (opening a new page, primary action, motion that conveys meaning, alerts/notifications). Reserve expressive motion for occasional important moments (Carbon › Motion, updated Aug 2026).
- **Timing and easing**: Carbon duration tokens — fast-01 70 ms (button/toggle), fast-02 110 ms (fade), moderate-01 150 ms (small expansion/short moves), moderate-02 240 ms (expansion/system communication/toast), slow-01 400 ms (large expansion/important notifications), slow-02 700 ms (background dimming); duration grows with distance/size; use standard easing when element stays visible, entrance for appearing, exit for removing; avoid linear movement (Carbon › Motion, updated Aug 2026).
- **Microinteractions**: immediate feedback; `ease-out` on user input; 90–120 ms for microinteractions; large/full-screen transitions should include continuous elements to orient the user (Carbon › Motion, updated Aug 2026).
- **Evaluate motion as purposeful, responsive, meticulous, unobtrusive**: what problem does it solve? does it aid understanding? are related movements unified? does it work on all screen sizes? if average users notice it often, remove or minimize it; keep a static/reduced-motion alternative (Carbon › Motion, updated Aug 2026; WCAG 2.2 SC 2.2.2/2.3.1; see `visual-design.md` §6).

### 3.5 Imagery & illustration

- **Purposeful imagery**: imagery should explain, identify, set tone, or guide; avoid decorative/noise imagery; product/content visuals should add information; crop intentionally so the important element stays visible at every size (NN/g › *Anatomy*, 2023; *Good Visual Design*, 2025; `visual-design.md` §5).
- **If using AI-generated imagery, review it as an asset — not as automatically acceptable**:
  - NN/g's 2026 study (n = 77, 6 hero images in one workplace context) found no inherent trust penalty for undisclosed AI images versus stock photos; differences were small and mostly not statistically significant; however, when participants *suspected* AI, they rated the site less favorably, and representation shaped responses. Do not generalize beyond the tested context (NN/g › *AI-Generated Images Can Perform as Well as Stock Photography*, Aug 2026).
  - Before using an AI image, check: **purpose** (does it support the message?), **representation** (who is shown/missing, leadership roles, stereotypes), **authenticity** (believable people/setting/interactions), **AI errors** (text, hands, screens, glass reflections, background details), **in context** (final crop, size, placement) (NN/g › *AI-Generated Images*, Aug 2026).
  - Check provenance/consent/resemblance/training-data and commercial-use policies of the tool; label/disclose synthetic media where required by law/policy (NN/g › *AI-Generated Images*, Aug 2026; EU AI Act Art. 50 — see `ai-ux.md`/`sources.md`).
  - AI does not automatically produce inclusive imagery; assess diversity, roles, and stereotypes deliberately (NN/g › *AI-Generated Images*, Aug 2026).

### 3.6 Product quality ethos

- IBM's four design principles provide a compact production bar (IBM Design Language › Principles, updated Dec 2026):
  - **Carefully Considered** — design is decision-making; consider usefulness/utility first; remove everything gratuitous; respect the user's time.
  - **Uniquely Unified** — continuity + creativity; recognizable/repeatable/reusable elements, distinctive execution; experiences reinforce each other.
  - **Expertly Executed** — everything communicates (including what you omit); craft every detail; ask "Can it be improved?" and "Have we done more with less?"
  - **Positively Progressive** — advance the experience; remove friction/obstacles to understanding and usability; give more than it takes.
- GOV.UK principles reinforce the process: "Do the hard work to make it simple", "Iterate. Then iterate again", "This is for everyone" (accessible design is good design), "Be consistent, not uniform", and "Minimise environmental impact" (GOV.UK › Government Design Principles, updated Apr 2025).

---

## 4. Critique → iterate → verify (sourced methods; assembled sequence before calling it production-ready)

Executable templates (context pack, mock-data brief, direction brief, page blueprint, state matrix), worked slop→production examples, an anchored judge rubric, multi-run evaluation, and stop conditions live in `generation-playbook.md`.

1. **Define "good" for this deliverable before judging**: criteria tied to the brief/context (task fit, hierarchy/content priority, system compliance, accessibility, state coverage, content truthfulness, brand fit). Classify cases, then apply type-specific criteria; break complex criteria into checkable components (NN/g › *The Core Skill of Design in the AI Era: Critique*, Jun 2026; see `design-critique-and-redesign.md` §2).
2. **Self-critique every generated screen/flow against the context pack and the gate below**; fix, regenerate, and re-run the full criteria after any change (NN/g › *Core Skill of Critique*, Jun 2026). Inspect the actual artifact/screenshot, not just the description (see `verification-and-ai-evaluation.md` §1–§2).
3. **Test visual perception with target users when risk warrants it** (NN/g › *Testing Visual Design*, Dec 2024):
   - **5-second test** — show a design for ~5 seconds for gut reaction/first impression; do not warn participants about the time limit; don't use it for reading copy or fine details.
   - **First-click test** — give a goal task and stop at first click to test whether the entry point/primary action is findable.
   - **Preference test** — 2–3 variants; differences must be immediately detectable to non-designers; change limited elements per variant; counterbalance/randomize order to control order effects.
   - **Word choice (desirability)** — open word choice or closed list including target brand traits, opposites, and distractors; numerical ratings for 3–5 brand qualities only after earlier discovery.
   - **After usability testing** — run behavioral tasks first, ask visual/brand questions afterward to avoid biasing task behavior.
   - **Behavioral** — eyetracking (attention) and A/B tests (behavior) when visual design must prove an effect on task success/conversion.
4. **Judge–evaluate–iterate with calibration**: if using an LLM judge, calibrate it against human-annotated examples (F1 ≈ 0.8 reported as reliable enough for useful evaluation), inspect failures, use good/bad examples, and re-run the full criteria after prompt/model/data changes (NN/g › *Core Skill of Critique*, Jun 2026; `verification-and-ai-evaluation.md` §3).
5. **Do not treat a polished prototype as validated design**: AI prototyping tools are best for early ideation, concept exploration, PoC demos, and rapid usability-testing prototypes; prototypes still require validation, iteration, and hands-on refinement before shipping; showing unframed high-fidelity AI prototypes can divert stakeholder feedback into premature pixel debates (NN/g › *Good from Afar*, 2025/2026).

---

## 5. Anti-slop red flags (check before shipping; derived from the cited rules above)

- [ ] **Context missing or unused**: no `DESIGN.md`/tokens/brand rationale/real content/research synthesis; model left to infer colors/typography/patterns (NN/g › *UX-Context Design*; Google Labs DESIGN.md lint rules).
- [ ] **Generic default look**: neutral minimalist sans-serif + bright accent with no brand/system rationale; default Shadcn/Tailwind-style appearance when the project does not use them; interchangeable "flat" screens (NN/g › *Good from Afar*).
- [ ] **Vague direction**: "simple/clean/modern/trendy" used as the only style brief; imitating a named brand's visual identity (NN/g › *Prompt to Design Interfaces*).
- [ ] **Template pasted unmodified**: template/framework output without adapting to goals, content, users, and context (NN/g › *The Template Trap*).
- [ ] **Clutter & duplication**: extra elements, duplicated progress/stat blocks, repeated content, decorative containers, redundant controls or workflows (NN/g › *Prompt to Design Interfaces*; *The Custodial Era of UX*).
- [ ] **Hierarchy contradicts content priority**: the most visually prominent element is not the main task; low-density containers/single-number cards dominate; related info is separated; unrelated info is grouped (NN/g › *Prompt to Design Interfaces*; *Good from Afar*).
- [ ] **Wrong pattern for the domain**: ambiguous nouns ("profile", "dashboard", "feed") mapped to social-media/generic patterns instead of the task-specific one (NN/g › *Good from Afar*).
- [ ] **Craft drift**: too many type sizes/styles, overused accent colors, poor contrast, inconsistent margins/radii/shadows, gradients/glass/neon without purpose or contrast plan (NN/g › *Good from Afar*; *Good Visual Design*; *Glassmorphism*; *Liquid Glass Is Cracked*; Carbon foundations).
- [ ] **Trend/icon slop**: Liquid Glass/glassmorphism/neon applied without contrast/reduced-transparency/fallback plan; sparkles icon and emoji used as generic AI/action icons; fake "handmade" texture inconsistent with the brand (NN/g › *Liquid Glass*, *Glassmorphism*, *The Problem of the ✨ Sparkles ✨ Icon*, *Handmade Designs*; `iconography-and-imagery.md`).
- [ ] **Fake content**: lorem ipsum, placeholder names, invented metrics/logos/testimonials; generic or obviously AI-generated copy/graphics that distract from the core value proposition (NN/g › *The Custodial Era of UX*; *Prompt to Design Interfaces*).
- [ ] **Unverified production claims**: passes claimed without tokens/system compliance, state coverage, accessibility checks, responsive/locale checks, performance, or rendered-pixel contrast checks (`verification-and-ai-evaluation.md`; `checklists.md` §19).

---

## 6. Production release gate (summary derived from the cited rules; full checklist in `checklists.md` §19)

- [ ] Context pack exists and was used: design principles, tokens + rationale (DESIGN.md-style), typography/primary tokens present, contrast validated, real content/data, UX context (research/interaction standards/glossary/user & world models).
- [ ] One organizing idea + product-specific design principles guide tradeoffs; brand is expressed through color/type/imagery/motion and not pasted on, copied, or left as a generic default/template.
- [ ] Direction is precise (style vocabulary/references/code/tokens), not vague adjectives; the artifact matches the brief's content priority and primary task.
- [ ] Grid/alignment, spacing tokens, hierarchy (≤3 sizes), typography rules, restrained palette, systematic states/contrast, purposeful motion and reduced-motion alternative, purposeful/inclusive imagery all verified.
- [ ] System components/tokens only; all states (default, hover, focus, pressed, selected, disabled, loading, empty, partial, error, offline, permission-denied, long text, 200% text, RTL, dark/high contrast, reduced motion); platform conventions; accessibility (WCAG 2.2 AA + manual); responsive/locale; performance budgets (web CWV p75: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1); no dark patterns; synthetic media labeled where required.
- [ ] Critique → fix → re-verify loop completed with evidence (screenshots, DOM/tool runs, measurements); visual/brand perception tested with users where risk warrants; no "looks polished" shortcuts.
- [ ] No anti-slop red flags remain.

---

## 7. Sources (full URLs in `sources.md`)

- NN/g (2024–2026): *Design Taste vs. Technical Skills in the Era of AI* (May 2024); *Good from Afar, But Far from Good: AI Prototyping in Real Design Contexts* (Oct 2025, reviewed Aug 2026); *Prompt to Design Interfaces: Why Vague Prompts Fail and How to Fix Them* (Dec 2025); *UX-Context Design: Using UX Knowledge to Inform AI-Generated Design* (Jul 2026); *AI in UX: Work Is Faster, But Practitioners Have Mixed Feelings* (Oct 2026); *The Custodial Era of UX: Cleaning Up After AI* (Aug 2026); *The Template Trap* (May 2025); *Crafting Product-Specific Design Principles* (Aug 2020); *Good Visual Design, Explained* (Nov 2025); *The Anatomy of a Good Design: An Analysis of 4 Sites* (Mar 2023); *5 Principles of Visual Design in UX* (Mar 2020, reviewed Sep 2026); *Visual Design: Glossary* (May 2024); *Testing Visual Design: A Comprehensive Guide* (Dec 2024); *Glassmorphism: Definition and Best Practices* (Jun 2024); *AI-Generated Images Can Perform as Well as Stock Photography* (Aug 2026); *AI Design Tools Are Marginally Better: Status Update* (May 2025); *The Core Skill of Design in the AI Era: Critique* (Jun 2026); *Design Critiques* (2016); *Handmade Designs: The New Trust Signal* (Apr 2026); *Liquid Glass Is Cracked, and Usability Suffers in iOS 26* (Oct 2025, updated 2026); *One AI Output Is an Example, Not an Evaluation* (Aug 2026); *Generating Realistic Mock Data with AI for UX Prototypes* (Dec 2026).
- Google Labs — *DESIGN.md* format spec/README (alpha; open-sourced Apr 2026 per NN/g): tokens + prose rationale, section order, lint rules (`missing-primary`, `missing-typography`, `contrast-ratio`, `broken-ref`), exports to DTCG/Tailwind.
- IBM — *Design Language: Principles* (updated Dec 2026); *Carbon Design System*: [2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview/), [Typography](https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview/), [Spacing](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview/), [Color](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview/), [Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview/) (updated 2026).
- GOV.UK — *Government Design Principles* (updated Apr 2025).
- Apple HIG (Branding, Materials, Motion, Writing, Accessibility) and Material 3 / Fluent 2 / Shopify Polaris foundations (checked Dec 2026); WCAG 2.2.
