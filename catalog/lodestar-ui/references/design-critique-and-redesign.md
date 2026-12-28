# Design Critique, AI-Assisted Design & Redesign — Working Reference

How expert critique works, how to define "good" for probabilistic AI systems, what research says about AI-generated design quality, and how to approach redesign without breaking user trust. Grounded in NN/g research/guidance, academic studies and practitioner sources through **December 2026**. Companion files: `verification-and-ai-evaluation.md`, `visual-design.md`, `design-systems.md`.

---

## 1. Design critique (human practice)

From NN/g › *Design Critiques: Encourage a Positive Culture to Improve Products* (Sarah Gibbons, 2016):

- **Design critique** = analyzing a design and giving feedback on whether it meets its objectives — not merely judging it. Two breeds: **standalone critiques** (improve a specific work) and **design reviews** (evaluated against heuristics / approval gate).
- Three conditions for effective critique:
  1. **Clear scope** for the conversation (what is and isn't being critiqued).
  2. **Agreed-upon design objectives** (who the users are, what problem is being solved) — without them feedback is subjective.
  3. **Conversation rather than command** — directives ("I would have done it differently") shut discussion down.
- **Facilitation**: a designated facilitator (rotate the role); agenda/scope shared beforehand; cross-disciplinary participants; round-robin or quota formats (e.g., 2 strengths + 1 improvement); time-boxing; reframing opinionated comments against the goal (e.g., "How does this layout help the user finish faster?"); documenting decisions/action items; follow-up.
- **Presenter**: restate objectives; tell the story of decisions; present concisely; share work in advance; ask specific questions.
- **Pitfalls**: no agreed objectives/personas; bloated sessions; taking feedback personally; jumping to solutions; only discussing negatives.

**Agent implication**: an AI critique should behave like a good critiquer — state the goal being served, separate observation from inference, cite a rule/source, avoid personal-taste nitpicks, acknowledge what works, and produce actionable fixes with severity.

---

## 2. Defining "good" for AI systems (critique in the AI era)

From NN/g › *The Core Skill of Design in the AI Era: Critique* (Adam Elman, Jun 2026):

- Generative systems are **nondeterministic** — exact specs can't guarantee behavior. Designers define **what "good" looks and doesn't look like**, then evaluate outputs against it.
- **Judge–Evaluate–Iterate loop**:
  1. **Define judging criteria** — as objective as possible without being arbitrary. Classify outputs/cases first, then apply type-specific criteria (e.g., verbosity depends on question complexity).
  2. **Evaluate outputs** — start with humans annotating real outputs; scale with calibrated LLM judges.
  3. **Iterate** — fix implementation/prompts/judges; inspect failures; turn reclassified failures into better criteria; repeat.
- **Calibrate every LLM judge** against a representative human-annotated test set; the author reports **F1 ≈ 0.8** as reliable enough to produce useful evaluation results. Uncalibrated judges can degrade performance.
- **Break complex criteria into components** (e.g., separate checks for typefaces, sizes, brand color, WCAG contrast) — cheaper, clearer, often deterministic.
- **Watch for regressions**: any prompt/model/data change can affect unrelated criteria — re-run the full criteria set, not just the changed one.
- **Good/bad response pairs** are useful for finetuning when prompt changes fail; **failure examples** guide iteration.
- **Caveat**: text/voice evaluation is more mature than visual evaluation; accessibility scanners and design-system linters are emerging tools for the latter.
- **Critique doesn't end with the session:** NN/g's *After Design Critique Ends* (May 2026) covers turning critique into follow-through; log decisions/owners/fixes and re-verify. *Design Disposables* (May 2026) distinguishes rough thinking artifacts from deliverables so exploration doesn't get confused with production output.

See `verification-and-ai-evaluation.md` §3 for evidence on AI-generated UI quality (Design2Code, UIClip, DesignBench; NN/g studies); executable rubric/anchors/examples in `generation-playbook.md` §6–§9.

---

## 3. "Anti-slop": evidence-based defaults for generated UI

**Read `production-craft.md` first for the full generation protocol, craft bar, and release gate.** Core evidence:

- **Context determines default vs specific output.** Models trained on many screens produce an "average search screen" unless given users, domain, standards, examples, and research; context "leans" output. NN/g proposes curated, machine-readable UX context (DESIGN.md-style tokens + prose; a "UX.md"-style pack with research synthesis, interaction standards, glossary, user/world models) (NN/g › *UX-Context Design*, Jul 2026; Google Labs › DESIGN.md, Apr 2026).
- **Without specific direction, AI tools converge on a generic look**: neutral minimalist sans-serif + bright accents, Shadcn/Tailwind defaults, interchangeable screens; vague prompts produce "Frankenstein layouts" — clutter, repeated elements, counterintuitive flow, oversized low-density containers, single-number cards, hierarchy contradicting content priority; ambiguous nouns trigger wrong patterns (NN/g › *Good from Afar*, Oct 2025/reviewed Aug 2026; NN/g › *Prompt to Design Interfaces*, Dec 2025).
- **Detailed prompts and references help, but nuance still slips**: detailed specs and attached artifacts (sketch/mockup/Figma frame/code/tokens) produce closer results; outputs still miss hierarchy/grouping, overuse colors, poor contrast, inconsistent margins; "good from afar, but far from good." AI prototypes are for ideation/early testing, not validated production design (NN/g › *Good from Afar*, 2025/2026; *Prompt to Design Interfaces*, 2025).
- Narrow-scope AI features are most useful (layer rename, copy rewrite, find-similar, palette building, placeholder images); whole-screen generators produced generic layouts, weak hierarchy, little variation, and ignored established design systems (NN/g › *AI Design Tools Are Marginally Better*, May 2025).
- Context quality changes results: synthesized findings + recommendations outperformed raw feedback by +8.4 pp scorecard completion (NN/g, Nov 2026) — see `verification-and-ai-evaluation.md` §3.2.
- Practice survey (n = 521): output quality (54%) and privacy (50%) top adoption barriers; 69% of open comments negative; verification burden the most-cited negative reason; respondents described "AI slop" cleanup (NN/g › *AI in UX*, Oct 2026). AI UX debt comes from shipping before evaluating; obvious AI copy/graphics distract and harm reputation (NN/g › *The Custodial Era of UX*, Aug 2026).
- Template-derived work can be "polished but lack originality, personal insight, and depth"; start from goals and adapt deliberately (NN/g › *The Template Trap*, May 2025).
- Adoption is near-universal (Designer Fund 2026: 91% weekly AI use vs 54% in 2025), so unguided defaults spread quickly. Benchmarks show visual/code fidelity is measurable, while usability/a11y/brand fit still need human criteria.

**Practical defaults (Synthesis — distilled from the cited research + design systems; tailor to the product; see `production-craft.md` for sourced specifics):**
- **Start from context, not a blank canvas**: assemble/read the context pack (design principles, tokens + rationale, real content, research synthesis, interaction standards, glossary, user/world models); validate primary/typography tokens and contrast before generating.
- **Start from the system, not a blank canvas**: existing tokens, components, type ramp, spacing grid, elevation levels. If none exists, choose a small, coherent token set first.
- **One intentional direction**: one organizing idea; precise visual vocabulary and references; brand expressed through color/type/imagery/motion, integrated not pasted; never copy a brand or leave a template unadapted.
- **Restraint over decoration**: neutral-dominant palette with one purposeful accent; one type family with weights; 4/8 px spacing scale; limited radii/shadow levels; no random gradients/glass/neon; gradients/shadows only with two monochromatic/analogous colors, opacity, consistent light source; glassmorphism only with contrast plan and solid fallbacks.
- **Hierarchy**: one primary focus per view/region; one primary action; combine 2–3 cues (size, weight, contrast, position, space); ≤3 type sizes; prominence must match content priority; no clutter/duplication or single-number vanity cards.
- **Real content**: real labels, errors, empty states, data; no lorem ipsum, fake metrics/logos/testimonials, emoji as icons, or placeholder "John Doe" data in deliverables.
- **Native/platform patterns first**: don't dress one OS as another; icon-only buttons need accessible names and tooltips; one icon family; disambiguate domain nouns before choosing a pattern.
- **State completeness**: default, hover, focus, pressed, selected, disabled, loading, empty, error, offline, long text, 200% text, RTL.
- **AI-generated media**: NN/g's 2026 study found no inherent trust penalty for undisclosed AI images in one tested context, but suspicion lowered ratings; review every image for purpose, representation, authenticity, AI errors, and final crop/context; check provenance/consent/commercial-use policies; label synthetic content where required or where it could mislead (NN/g › *AI-Generated Images*, Aug 2026; earlier 2025 caution still applies to authenticity-dependent trust).
- **Prompt context**: give the model product goals, audience, design system/tokens, synthesized user findings, target platform, states to cover, real/mock content, references, and explicit "do not" rules.
- **Always critique & verify** against objectives, accessibility, states, and the anti-slop red flags in `production-craft.md` §5 — "good enough" polish is not proof; test visuals with users using 5-second/first-click/preference/desirability methods where risk warrants (NN/g › *Testing Visual Design*, Dec 2024).

---

## 4. Redesign (brownfield) without breaking trust

- **Users hate change — complaints after a launch don't prove the new design is worse** (NN/g › *Users Hate Change*). Expect change aversion; separate it from real usability defects with evidence.
- NN/g › *Radical Redesign or Incremental Change?* — choose based on whether problems are systemic (mental model, brand, architecture broken) vs localized; incremental change is usually lower-risk when the product works and issues are specific; radical redesign needs a compelling case, appetite, and validation.
- **Baseline before changing**:
  - Define success metrics up front — Google **HEART** framework (Happiness, Engagement, Adoption, Retention, Task success; Rodden, Hutchinson & Fu, 2010).
  - Audit current pain points by severity × frequency (see NN/g severity 0–4); don't redesign from aesthetics alone.
  - Preserve familiar anchors where possible (navigation labels, key actions, mental models); communicate what changes and why.
- **De-risk delivery**: roll out incrementally/opt-in/beta; feature flags; A/B or staged rollout with guardrails; watch accessibility and performance regressions; keep rollback paths; migrate components/tokens gradually rather than a big-bang rewrite.
- **Re-test after launch**: complaints, task success, support contacts, conversion/retention, a11y defects; distinguish novelty effects from durable improvement.
- **Redesigning with AI**: the model is a collaborator, not the source of truth — supply research synthesis + system constraints, generate options, then use design critique and empirical evaluation; don't trust AI-generated prototypes for product-quality judgments (NN/g 2025).

---

## 5. Spec craft & handoff (expert practice)

- **Nathan Curtis** (EightShapes) on *Component Specifications* (2023) and *Spec-Driven UI Component Development* (2026): specs should capture what a component **is** and **does** across anatomy, variants, states, dimensions/tokens, behavior, content, accessibility, and code — not just static redlines; spec-driven development ties docs to code and tests.
- **W3C Design Tokens Community Group — Format Module 2025.10** (Oct 2025): the DTCG JSON format (`$type`, `$value`, `$description`, aliases) is the canonical token exchange format; see `design-systems.md` §3.
- Use the component/screen spec templates in `checklists.md` §7–§8; include a **states section** and **accessibility section** in every spec.
- Severity scales: NN/g's 0–4 rating (frequency, impact, persistence — Nielsen, 1994) is the shared reference for review findings; define Blocker/High/Medium/Low mapping explicitly (see `SKILL.md` playbook B).

---

## 6. Checklist

- [ ] Critique scope, user goals, and objectives stated before findings.
- [ ] Observations separated from inferences; each issue cites a rule/source and suggests a fix + severity.
- [ ] What works is acknowledged; personal-taste nitpicks removed.
- [ ] For AI features/outputs: "good" criteria defined and tested; LLM judges calibrated on human labels; full suite re-run after changes; multiple representative inputs/repeated runs, not a single output (NN/g › *eval-ai-output*, Aug 2026).
- [ ] Critique follow-through: decisions/owners/fixes logged, re-verified; disposable exploration artifacts clearly separated from deliverables (NN/g › *After Design Critique Ends*, *Design Disposables*, May 2026).
- [ ] Generated UI starts from a context pack (design principles, tokens + rationale, real content, research/interaction/glossary/user/world models) and real design-system tokens/components, and covers all required states.
- [ ] Generated UI passes anti-slop red flags (`production-craft.md` §5) and the production gate (`checklists.md` §19): hierarchy matches content priority, no clutter/duplication/wrong patterns, precise direction, not generic/template/copied brand.
- [ ] Redesign has baseline metrics, hypothesis, incremental rollout, rollback, and post-launch measurement.
- [ ] Component spec covers anatomy, variants, all states, behavior, keyboard/AT, content, tokens, code, changelog.
- [ ] Evidence/claims are dated and verifiable; authored synthesis is labeled as such; visual/brand perception tested with users where risk warrants (5-second, first-click, preference, desirability).

---

## 7. Sources (URLs in `sources.md`)

- NN/g: *Design Critiques* (2016); *After Design Critique Ends* (May 2026); *Design Disposables* (May 2026); *The Core Skill of Design in the AI Era: Critique* (2026); *One AI Output Is an Example, Not an Evaluation* (Aug 2026); *AI Design Tools Are Marginally Better: Status Update* (May 2025); *Can AI Generate Good Designs from Raw User Data?* (2026); *Design Taste vs. Technical Skills in the Era of AI* (May 2024); *Good from Afar, But Far from Good: AI Prototyping in Real Design Contexts* (Oct 2025, reviewed Aug 2026); *Prompt to Design Interfaces: Why Vague Prompts Fail and How to Fix Them* (Dec 2025); *UX-Context Design: Using UX Knowledge to Inform AI-Generated Design* (Jul 2026); *AI in UX: Work Is Faster, But Practitioners Have Mixed Feelings* (Oct 2026); *The Custodial Era of UX: Cleaning Up After AI* (Aug 2026); *The Template Trap* (May 2025); *Crafting Product-Specific Design Principles* (Aug 2020); *Testing Visual Design: A Comprehensive Guide* (Dec 2024); *AI-Generated Images Can Perform as Well as Stock Photography* (Aug 2026); *Users Hate Change* (video); *Radical Redesign or Incremental Change?*; *Severity Ratings for Usability Problems* (Nielsen, 1994).
- Google Labs — *DESIGN.md* format spec/README (alpha; open-sourced Apr 2026); see `design-systems.md` §3, `production-craft.md` §2.
- Designer Fund — *AI in Design Report 2026* (2026).
- Nathan Curtis — *Component Specifications* (2023), *Spec-Driven UI Component Development* (2026); W3C DTCG Format Module 2025.10.
- Google Research — HEART framework (Rodden, Hutchinson, Fu, 2010).
- Benchmarks/research: Design2Code, UIClip, DesignBench (see `verification-and-ai-evaluation.md`).
