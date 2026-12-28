# Verification, Testing & AI Evaluation — Working Reference

How to verify implemented UI with evidence, and how to evaluate AI-generated interfaces/features without confusing benchmark scores with usability. Grounded in tool documentation, NN/g studies and HCI research through **December 2026**. Companion files: `accessibility.md`, `design-critique-and-redesign.md`, `ai-ux.md`.

---

## 1. Evidence standard

- **Don't mark a check as passed without evidence**: screenshot, test run, measurement, tool output, or an explicitly stated assumption.
- Separate **observed facts** (what the screenshot/DOM/tool shows) from **inferences** (why it might hurt users) and **recommendations**.
- Automated tools are a floor, not proof. The annual **WebAIM Million** report keeps documenting widespread WCAG failures across top home pages; manual keyboard/screen-reader/zoom checks remain mandatory (WCAG 2.2 AA).
- For agent reviewers: verify the running artifact whenever possible; don't review only a Figma/spec description. If you can't run it, say what remains unverified.

---

## 2. Implementation verification protocol

### 2.1 Test matrix (define before reviewing)
- **Viewports/surfaces**: 320 px (reflow), 375–390 phone, 768 tablet, 1280–1440 desktop, plus product-specific (foldable posture, split view, TV/XR).
- **Themes**: light, dark, high contrast/forced colors, increased contrast.
- **Text**: 200% zoom / Dynamic Type / font scale; 400% zoom where WCAG applies; long translations (+30–40%) and RTL.
- **Inputs**: keyboard only, touch, pointer, screen reader, voice control; reduced motion.
- **States**: loading, empty (first-use vs no-results vs cleared), partial, error, offline, permission-denied, disabled, success.

### 2.2 Automated checks (fast, repeatable, incomplete)
- **axe-core** (Deque) — open-source accessibility rules engine; run in unit/component/integration tests and CI.
- **Playwright — Accessibility testing** — `@axe-core/playwright` integration; also gives snapshots, keyboard runs, screenshots, a11y tree inspection.
- **Storybook — Accessibility tests** — `@storybook/addon-a11y` built on axe-core; tests component stories in isolation (states/variants are easy to cover).
- **Apple Accessibility Inspector** — inspect elements, run **Audits** for common issues, test with assistive features in Simulator/devices.
- **Lighthouse / browser audits** — performance + a subset of a11y/SEO/best practices; not a replacement for axe + manual tests.
- **Visual regression + interaction tests** — viewport/theme snapshots; catch clipping, overlap, layout shifts that rules can't see.
- **Token/style linting** — no raw hex/px in components; tokens only (see `design-systems.md`).
- Known limit: automated rules catch only a subset of WCAG issues (axe documents its coverage; manual testing is required by WCAG-EM/accessibility statements).

### 2.3 Manual checks (where real failures live)
1. **Keyboard walk**: Tab/Shift+Tab order, visible focus (`:focus-visible` not obscured), Enter/Space/Esc/Arrows in widgets, no traps, skip links, focus return after dialogs/route changes.
2. **Screen reader pass**: VoiceOver + TalkBack on mobile; NVDA/JAWS or Narrator on desktop. Names, roles, states, values, headings/landmarks, live announcements, error association, reading order.
3. **Zoom/reflow**: 200% text and 400% zoom (web, 320 px reflow), text spacing overrides (WCAG 1.4.12), no loss/clipping/2D scroll.
4. **Contrast & color**: text 4.5:1 (large 3:1), UI/focus/graphics 3:1, rendered pixels over images/glass/materials; color never the only cue; forced-colors.
5. **Motion & media**: `prefers-reduced-motion` / Reduce Motion; pause/stop for moving content; no >3 flashes/s; captions/transcripts/audio description.
6. **Forms**: persistent labels, autocomplete tokens, error identification + suggestions, focus first invalid, state preserved, paste/password managers/passkeys work.
7. **Content**: real copy, no truncation of essential info, localization expansion, 200% text, placeholder-as-label absent.
8. **Performance** (web): Core Web Vitals targets at p75 (LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1); loading/error/offline states.

### 2.4 Screenshot review checklist
- **Facts first**: what's visible? hierarchy, primary action, contrast, crowding, clipping, mocking placeholder data?
- **State coverage**: does the screenshot prove loading/empty/error/offline/long-content/large-text? If not, mark *unknown*.
- **Compare to goals**: tie each finding to a user goal/rule and severity (see `checklists.md`; NN/g severity 0–4).
- **AI-generated artifacts**: check for fake UI (unwired buttons), emoji-as-icons, invented metrics, duplicated headings/blocks, counterintuitive content flow, oversized low-density containers/single-number cards, wrong pattern from ambiguous terms, low-contrast "subtle" text, generic placeholder copy, inconsistent spacing/radius/type sizes, generic default styling (NN/g › *Prompt to Design Interfaces*, 2025; *Good from Afar*, 2025/2026).

---

## 3. Evaluating AI-generated UI

### 3.1 What benchmarks measure — and what they don't
- **Design2Code** (Stanford; NAACL 2025): benchmark for multimodal LLMs generating front-end code from a webpage screenshot; measures visual/functional fidelity to the screenshot. High fidelity ≠ usable, accessible, or good product design.
- **DesignBench** (2025): benchmark for MLLM-based front-end generation across React/Vue/Angular + vanilla HTML/CSS with multiple tasks. Still a code/visual output proxy.
- **UIClip** (CMU; UIST 2024): data-driven model trained with human ratings to assess UI design quality/relevance given a user goal. Useful signal, not a substitute for user research or accessibility testing.
- Benchmarks are built on screenshots/code; they miss task success, keyboard/screen-reader behavior, error states, localization, and long-term trust.

### 3.2 NN/g findings on AI design tools
- **AI Design Tools Are Marginally Better** (May 2025, Brown/Sponheim/Dykes):
  - **Narrow-scope tools** are the most useful in practice: Figma *Rename layers*, *Rewrite this*, *Find more like*; Khroma Color for palettes; Midjourney for placeholder images/copy.
  - **Wireframe/prototype generators still underperform**: generic layouts, poor information/visual hierarchy, little useful variation; prompt/context limits are a real barrier.
  - **Design-system integration is missing**: no genAI tool effectively used established design systems; prototypes from random elements are not useful for teams.
  - Caution on AI-generated images in final UX: if users notice, trust can plummet — use placeholders for prototyping, not deception.
- **Can AI Generate Good Designs from Raw User Data?** (Chan & Banawa, Nov 2026):
  - Two tasks (flight rebooking form; multistep checkout), ~100 user comments per task, 8 designs per condition.
  - Designs generated from **synthesized findings + recommendations** met **77.9%** of scorecard criteria vs **69.5%** for raw comments alone — **+8.4 pp, p<0.001** (flight +11.4 pp; checkout +5.5 pp).
  - Implication: **context quality shapes AI output**. Give models synthesized findings/recommendations and design-system constraints, not raw feedback dumps.
- **The Core Skill of Design in the AI Era: Critique** (Adam Elman, Jun 2026):
  - For nondeterministic systems, move from specifying exact behavior to **defining what "good" looks like** (objective, but not arbitrary, criteria).
  - **Judge–Evaluate–Iterate**: define criteria → evaluate outputs → refine implementation/judges.
  - Classify cases first, then apply type-specific criteria (e.g., verbosity thresholds that depend on question type).
  - Calibrate LLM judges against human-annotated sets (the author reports F1 ≈ 0.8 as reliable enough for useful evaluation); review failure examples; use good/bad response pairs; **re-run all criteria after changes** to catch regressions.
  - Caveat: visual evaluation is less mature than text/voice; expect accessibility scanners/design-system linters to help.
- **Designer Fund — AI in Design Report 2026** (May 2026): reports 91% of respondents use AI in design work at least weekly (up from 54% in 2025). Adoption is not evidence of quality — evaluate outputs.
- **NN/g AI prototyping evaluation** (*Good from Afar*, Oct 2025; reviewed Aug 2026): detailed prompts including components/design language/states, and attached visual artifacts (sketch/mockup/Figma frame), produced outputs close to human designs; but vague prompts produced inconsistent outputs and wrong patterns ("profile page" read as social-media profile); even detailed outputs lacked hierarchy/grouping, overused colors, poor contrast, inconsistent margins; without visual specs tools defaulted to neutral minimalist sans-serif + bright accents and often Shadcn/Tailwind defaults; tools are best for ideation/early prototypes, not validated production design.
- **NN/g prompt study** (*Prompt to Design Interfaces*, Dec 2025): generic prompts produced "Frankenstein layouts" — clutter, repeated elements, counterintuitive content flow, prominent low-density containers, single-number cards, hierarchy contradicting content priority; precise visual keywords (not "simple/clean/modern"), lightweight references, visual analysis, mock data, and code snippets improved results; don't ask to imitate a brand; visual fidelity ≠ design quality.
- **NN/g UX context** (*UX-Context Design*, Jul 2026): models produce the training-data average without context; curated tokens + rationale (Google Labs DESIGN.md, Apr 2026) plus research synthesis, interaction standards, glossary, user models, world models lean output toward the product; validate with the models used and keep it continuously curated.
- **NN/g practice survey 2026** (*AI in UX*, Oct 2026, n = 521): output quality (54%) and privacy/security (50%) top adoption barriers; 69% of open comments negative; unreliable output and verification burden most-cited negative reason; users described cleaning up "AI slop" and "complex slop-flows". **NN/g custodial-era article** (Aug 2026): obvious AI copy/graphics/audio are "awkward distractions (and reputation killers)"; obvious AI messaging can overwhelm the core value proposition.
- **One output is not an evaluation.** Generative systems are nondeterministic: a single output cannot establish how well an AI system performs. Evaluate with multiple representative inputs, repeated runs, and confidence intervals; the same overall score can conceal different problems — inspect failure cases. Evaluation should resemble a quantitative UX study (NN/g › *One AI Output Is an Example, Not an Evaluation*, Aug 2026).
- **Mock data affects test feedback.** NN/g's *Generating Realistic Mock Data with AI for UX Prototypes* (video, Dec 2026) offers 7 tactics for prompting AI to generate realistic mock data so prototypes and usability tests yield better feedback — pair with the raw-vs-synthesized finding above and `generation-playbook.md` §5.
- **NN/g AI image study** (*AI-Generated Images...*, Aug 2026, n = 77, 6 hero images, one context): undisclosed AI images showed no inherent trust penalty vs stock photos (small, mostly non-significant differences; authenticity +0.4 on 7-point scale); suspicion of AI lowered ratings; representation mattered; review purpose/representation/authenticity/AI errors/context and provenance/disclosure.
- **NN/g visual/testing research** (*Testing Visual Design*, Dec 2024; *Good Visual Design*, Nov 2025; *Anatomy of a Good Design*, 2023; *5 Principles*, 2020/2026; *Taste vs Technical Skills*, 2024; *Template Trap*, 2025; *Glassmorphism*, 2024): see `production-craft.md` and `visual-design.md` for criteria and user-testing methods.

### 3.3 Practical evaluation rubric for AI-generated UI

Executable playbook (templates, worked slop→production examples, anchored 0/1/2 rubric, stop conditions): `generation-playbook.md` §6–§9. Evaluate across multiple representative inputs and repeated runs with confidence intervals — not one screenshot/output (NN/g › *eval-ai-output*, Aug 2026).
- [ ] **Context use**: was the UX context pack (design principles, tokens + rationale, real content, research synthesis, glossary, interaction standards, user/world models) supplied and followed? Are `primary`/typography tokens present and contrast-valid?
- [ ] **Task fit**: does it solve the stated user goal and primary task? (usability test or expert review; not "looks nice").
- [ ] **Design-system compliance**: tokens/components only; no invented one-off styles; states/variants match the system.
- [ ] **Hierarchy & composition**: prominence matches content priority; one primary focus/action; grouping/flow logical; ≤3 type sizes; grid/alignment/spacing consistent; no clutter, duplicated blocks, low-density single-number cards, or wrong pattern.
- [ ] **Direction & brand fit**: one intentional direction; precise style/spec; not generic neutral-sans+bright-accent default, unadapted template, copied brand, neon/glass/gradient decoration without rationale; brand perceivable without logo.
- [ ] **Accessibility**: automated + manual (keyboard, AT names, contrast, zoom, reduced motion).
- [ ] **State coverage**: loading/empty/error/offline/permission/disabled/long text — prompt for them explicitly.
- [ ] **Content**: real copy/data, no lorem ipsum or hallucinated facts/metrics/logos/testimonials; localization-safe; obvious AI copy/graphics checked.
- [ ] **Consistency**: hierarchy, spacing, radii, type, icon family, motion; dark/high-contrast themes.
- [ ] **Robustness**: source code quality, responsive behavior, no fake interactions, no dark patterns.
- [ ] **Truthfulness**: any AI-generated media/content reviewed for purpose/representation/authenticity/errors/context/provenance and labeled where needed; no hidden AI.
- [ ] **Human calibration**: sample judged by humans with criteria; compare judge scores; log failure patterns; visual/brand perception tested with users where risk warrants (5-second, first-click, preference, desirability).
- [ ] **Multi-run evidence**: multiple representative inputs, repeated runs, confidence intervals; failure cases inspected; no single-output generalization (NN/g › *eval-ai-output*, Aug 2026).
- [ ] **Mock data**: realistic/domain-authentic and labeled; synthesized findings + recommendations supplied as constraints rather than raw feedback dumps (`generation-playbook.md` §5).

---

## 4. Clarifying questions & uncertainty

- **UC Berkeley MIMS study (2026, Ho/Jung/Quartson; advisor Coye Cheshire)** — 30 participants, text + image generation tasks:
  - Any clarification (Ask First or Ask After) increased **Trust & Reliability** vs No Questions, but also increased **Cognitive Overhead**.
  - Timing alone produced no significant overall UX difference; **Ask After** yielded significantly higher trust in **text** generation.
  - Clarification works as a **thinking scaffold**, not just an output-quality tool; value scales with task **uncertainty and irreversibility**.
  - Practical rule: ask only when ambiguity materially changes the outcome or the action is irreversible; offer a draft first for editable text; keep questions few and structured. See `ai-ux.md` §8.
- **ClarQ-LLM** (2024): benchmark for models asking/responding to clarifying questions in task-oriented dialogues — useful for evaluating whether an assistant asks *useful* questions instead of interrogating.
- **Calibration & hallucination research**: Anthropic's *Language Models (Mostly) Know What They Know* (2022) showed models can partially predict whether they know an answer; semantic-entropy uncertainty estimation (Nature, 2024) improves hallucination detection. Neither makes confidence cues automatically trustworthy — never fabricate certainty, and state assumptions. For platform/version facts, verify against live sources instead of relying on memory (see §5).

---

## 5. Freshness & fact verification protocol

1. Before stating platform-specific details (component names, OS behavior, token values), consult the matching reference; if the detail is version-sensitive or recent, check the live source link in `sources.md` (Apple HIG JSON, Material sitemap, Microsoft Learn, W3C, etc.).
2. If sources conflict or are silent: say so, give a reasoned recommendation, and label it as such.
3. Don't invent OS features, component names, stats, or research findings. Label authored heuristics as *Synthesis*.
4. Record **checked date** when adding new external claims; re-verify after major OS releases (WWDC, I/O, Build) and standards updates.
5. For legal/regulatory claims (WCAG, EU AI Act, Online Safety Act, FTC rules): link primary text, note jurisdiction/date, and tell the user to confirm with counsel.

---

## 6. Sources (URLs in `sources.md`)

- Deque axe-core docs; Playwright Accessibility testing; Storybook Accessibility tests; Apple Accessibility Inspector + audits; WCAG 2.2; WebAIM Million 2026.
- Design2Code (arXiv 2403.03163; NAACL 2025); DesignBench (arXiv 2506.06251); UIClip (arXiv 2404.12500; UIST 2024).
- NN/g — *AI Design Tools Are Marginally Better* (2025); *Can AI Generate Good Designs from Raw User Data?* (2026); *The Core Skill of Design in the AI Era: Critique* (2026); *One AI Output Is an Example, Not an Evaluation* (Aug 2026); *Generating Realistic Mock Data with AI for UX Prototypes* (Dec 2026); *AI Agents as Users* (2026); *Design Taste vs. Technical Skills in the Era of AI* (2024); *Good from Afar, But Far from Good: AI Prototyping in Real Design Contexts* (2025, reviewed 2026); *Prompt to Design Interfaces* (2025); *UX-Context Design* (2026); *AI in UX* survey (2026); *The Custodial Era of UX* (2026); *The Template Trap* (2025); *Testing Visual Design* (2024); *AI-Generated Images Can Perform as Well as Stock Photography* (2026); *Good Visual Design, Explained* (2025); *The Anatomy of a Good Design* (2023); *5 Principles of Visual Design* (2020/2026); *Glassmorphism* (2024).
- Google Labs — *DESIGN.md* format spec/README (alpha, 2026); IBM Design Language *Principles* (2026) and Carbon foundations (2x Grid, Typography, Spacing, Color, Motion; 2026); GOV.UK *Government Design Principles* (2025).
- UC Berkeley MIMS 2026 — *Ask Before or After? Clarification Timing and User Experience in Generative AI*; ClarQ-LLM (arXiv 2409.06097).
- Anthropic (2022) *Language Models (Mostly) Know What They Know*; *Nature* (2024) semantic entropy; Designer Fund *AI in Design Report 2026*.
