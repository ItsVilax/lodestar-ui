# AI Generation Playbook — Executable Instructions, Templates & Evaluation

Operational layer for AI agents using this skill: fill-in templates, generation sequence, stop conditions, realistic data protocol, reference analysis, worked slop→production examples, and an anchored evaluation rubric. Grounded in NN/g studies (2024–2026), Google Labs DESIGN.md, and this skill's cited sources. Checked **December 2026**.

Everything labeled *Synthesis* is a workflow/template assembled from cited findings; individual rules cite their source inline. Companion files: `production-craft.md` (craft bar & gates), `checklists.md` §19 (release gate), `verification-and-ai-evaluation.md`, `design-critique-and-redesign.md`.

---

## 1. Mandatory generation sequence (Synthesis — follow in order)

1. **Classify & scope.** Identify artifact type(s): public page (`marketing-and-public-pages.md`), app page archetype (`page-archetypes.md`), flow/component (`interaction-patterns.md`/`complex-components.md`), domain surface (data-dense, commerce, etc.), platform/surface, audience, primary task. Ask **at most one concise clarifying question** only if ambiguity materially changes the outcome or the action is irreversible; otherwise state assumptions (`verification-and-ai-evaluation.md` §4; `SKILL.md` §7).
2. **Read existing context first.** Repository `DESIGN.md`/tokens/components/brand assets, UX context pack, content/glossary, research synthesis, design-system docs. Do not invent a brand or overwrite an existing system (`production-craft.md` §2.1; NN/g › *UX-Context Design*, Jul 2026).
3. **Build/validate the context pack if missing.** Use the templates in §2. Validate `primary`/typography tokens, token references, and contrast before generating UI (Google Labs DESIGN.md lint; `production-craft.md` §2.1). If brand facts are unknown, state the minimal assumption or ask.
4. **Choose one intentional direction + archetype.** Write the direction brief (§2.3) and select page archetype(s)/layout model with rationale. No vague "clean/modern", no pasted template, no copied brand (`production-craft.md` §2.2–2.3; NN/g › *Prompt to Design Interfaces*, Dec 2025; *The Template Trap*, 2025).
5. **Content & data before layout.** Write real labels/copy and realistic data following §5; state data volume, length, locale, and edge cases. Synthesized findings + recommendations beat raw comment dumps for AI design quality (+8.4 pp scorecard criteria, p<0.001 in NN/g Nov 2026 study — `verification-and-ai-evaluation.md` §3.2).
6. **Blueprint & state matrix.** Fill page blueprint (§3) and state matrix (§4): default, hover, focus, pressed, selected, disabled, loading, empty variants, partial, error, offline, permission, long text, 200% text, RTL, dark/HC, reduced motion (`SKILL.md` §1.4; `checklists.md` §7–8).
7. **Generate with system primitives.** Native components first; tokens/components from the context pack only; no raw hex/px in components; real attributes/semantics; no fake/unwired interactions (`production-craft.md` §2; `web.md`; `design-systems.md` §8).
8. **Self-critique → fix → re-verify (Judge–Evaluate–Iterate).** Inspect the actual rendered artifact/screenshot if possible; score with the anchored rubric (§6); fix and re-run **all** criteria after any change (`design-critique-and-redesign.md` §2; NN/g › *The Core Skill of Design in the AI Era: Critique*, Jun 2026).
9. **Deliver with evidence.** Include direction/context summary, state matrix, accessibility section, assumptions/open questions, and verification evidence (tool runs/measurements/screenshots or explicitly mark unverified) (`SKILL.md` §9; `production-craft.md` §4).

---

## 2. Templates

### 2.1 UX context pack (DESIGN.md + UX context)

*Synthesis — structure from NN/g › "UX-Context Design" (Jul 2026), Google Labs DESIGN.md, and `production-craft.md` §2.1.*

```markdown
# UX Context — <product>
## Product & users
Who they are | goals/jobs | expertise | constraints | world/context of use (interruptions, stress, compliance, device, network) | what does not work today
## Design principles
3–6 product-specific principles: each names the tradeoff it resolves, why users care, and a concrete example ("<principle> — because <user impact> — e.g., <behavior>").
## Research synthesis (as constraints)
Finding → design constraint (not raw quotes): e.g., "Users abandon setup when asked for data they don't have → never require <X> before value; offer import/later."
## Interaction standards
When to confirm vs undo | error wording rules | autosave/validation timing | density/expert vs novice defaults | destructive-action policy | keyboard/command conventions | AI disclosure/confirmation policy
## Glossary / terminology
Term | user-facing definition | do-not-use synonyms | locale notes
## Content & data model
Entities/fields/relationships | realistic volume/range/edge cases | locale/format | tone | example records | what is real vs mock (labeled)
## Design tokens & rationale (DESIGN.md-style)
primary/on-primary/secondary/tertiary/neutral + type roles + rounded + spacing + motion + components; prose for what each is for and do/don't; contrast-validated; token refs resolve.
## Assumptions & open questions
What we assumed because brand/facts were missing; what must be confirmed before production.
```

### 2.2 Mock-data brief (per screen/dataset)

*Synthesis grounded in NN/g › "Generating Realistic Mock Data with AI for UX Prototypes" (Dec 2026) and "Raw vs Synthesized Data" (Nov 2026).*

```markdown
Dataset: <name> | domain: <e.g., invoices, patients, flights>
Fields: <name, type, constraints, format/locale, optionality>
Volume: min / typical / max rows or content length; what the UI must do at each
Distribution: realistic skew/outliers (e.g., many small values, few large; a few long names; multi-word/unicode names) — not uniform placeholders
Relationships/state: statuses, dates/times/time zones, totals derived correctly, referential links, empty/partial/error cases
Edge cases: longest/shortest, missing field, zero vs null, negative/refund, archived, permission-limited, mixed locale/script
Realism checks: would a domain expert accept these? no "John Doe", "Lorem ipsum", "test123", fake brand logos or testimonials unless explicitly labeled example
Label: how the prototype indicates mock data; never present invented metrics/reviews as real
```

### 2.3 Direction brief

```markdown
Organizing idea: <one sentence; every decision serves it>
Audience & task: <...>
Archetype/model: <chosen archetype/layout model + why>
Visual vocabulary (precise, not adjectives): <e.g., editorial Swiss grid, Material 3 tonal + Roboto Flex, IBM Carbon enterprise density — with references>
References: <image/URL/Figma/code/tokens> — take: <layout/type/color/...>; don't copy: <identity/assets/content>
Brand/design principles applied: <...>
Signature moment(s): <1–2 deliberate, restrained; where brand matters>
Explicit anti-goals: <e.g., no generic sans+purple gradient, no glass cards, no fake logos, no repeated hero cards, no carousel>
System/token constraints: <DESIGN.md/tokens/components; theme(s); density>
```

---

## 3. Page blueprint template

```markdown
# Page: <name> — <platform/surface> | Archetype: <...>
User goal / primary task / success signal:
Entry points & routes:
Content blocks (top→bottom) with priority and source content:
Primary action (one) | Secondary | Destructive (separated):
Components & tokens (system names only):
States: default / loading / empty(first-use, cleared, no-results, filtered) / partial / error / offline / permission / long / 200% / RTL / dark / HC / reduced motion
Accessibility: headings/landmarks, focus order & return, names/roles/states, live announcements, contrast, targets, keyboard, motion, media/captions
Responsive/adaptive: compact/medium/expanded nav/panes/density/safe areas
Instrumentation: primary task event + guardrails (errors/abandon/support)
Assumptions / open questions / unverified:
```

---

## 4. State matrix template

| Component | Default | Hover | Focus-visible | Pressed | Selected/Active | Disabled | Loading | Error/Invalid | Read-only | Other |
|---|---|---|---|---|---|---|---|---|---|---|
| Primary button | / | / | / | / | / | / | label+spinner, width stable | n/a | n/a | destructive variant |
| Input | / | / | / | / | / | / | / | icon+text+assoc | / | indeterminate |

Include token/visual change, programmatic state (`aria-*`/native), and announcement for each state; verify keyboard/touch/dark/HC/reduced-motion (`design-systems.md` §4; `checklists.md` §7; `motion-and-states.md` §3).

---

## 5. Realistic content & data protocol

- **Real content first.** Use real product labels/data/examples from the repo/stakeholders; if missing, build realistic mock data rather than lorem ipsum (`production-craft.md` §2.1; NN/g › *Prompt to Design Interfaces*, Dec 2025).
- **Synthesize findings into constraints.** Convert research into short rules the design must satisfy; don't paste raw interviews or rely only on raw feedback (NN/g › *Raw vs Synthesized Data*, Nov 2026).
- **Use realistic distributions & edge cases.** Real datasets are skewed, inconsistent, multilingual, and incomplete; include long names/addresses, missing images, zero vs null, extreme numbers, archived/permission-limited items, mixed statuses, dates/time zones (`visual-design.md` §3; `global-and-input.md`; mock-data brief §2.2; NN/g mock-data video Dec 2026).
- **No fake trust signals.** Never invent customer logos, testimonials, ratings, metrics, awards, security claims, or "live" numbers; if a demo needs sample data, label it clearly and keep it plausible (NN/g › *Prompt to Design Interfaces*; *The Custodial Era of UX*, 2026; `production-craft.md` §5).
- **Content stress test:** at least one longest/shortest/empty/error/locale/RTL variation per key screen; verify no truncation of essential info; copy fits buttons/cards/tables; 200% text; 30–40% expansion (`global-and-input.md`; `content-ux-writing.md` §5).
- **Real copy rules:** specific labels, action verbs, plain language, error what/why/fix, empty-state next step; no "Oops", "Submit", "Invalid" (`content-ux-writing.md` §3; `interaction-patterns.md` §5).

---

## 6. Reference-image / visual-analysis protocol

From NN/g › *Prompt to Design Interfaces* (Dec 2025): when only a reference image exists, use a multimodal model to describe visual characteristics and feed that description into the direction; attach references/code/tokens for higher precision. *Synthesis: extraction template:*

1. **Type:** families, number of families/weights/sizes, scale relationships, casing/tracking/leading, alignment, line length.
2. **Color:** palette (dominant/neutral/accent/semantic), light/dark behavior, contrast, gradients/glass/shadows, imagery color grade.
3. **Layout & spacing:** grid/columns, margins/gutters, density, alignment, section rhythm, whitespace, hierarchy cues (2–3 cues per level).
4. **Components & states:** button/input/card/dialog anatomy, radius/elevation families, icon/imagery style, state treatments visible.
5. **Motion cues:** transition type/duration/easing visible in video/prototype; reduced-motion plan.
6. **Content & voice:** headline/body style, terminology, density, tone.
7. **What NOT to copy:** brand identity, logos, proprietary copy/imagery, unique illustration/icon assets; extract principles/structure only. Never say "design like <brand>" (NN/g; `production-craft.md` §2.3).
8. **Translate:** map observations to tokens/components for *this* product's context; flag what the reference doesn't prove (usability, accessibility, performance).

---

## 7. Worked "slop → production" examples (Synthesis illustrations)

These are illustrative rewrites of common AI outputs using the cited rules — not benchmark scores.

### 7.1 Landing page
- **Slop:** dark hero with purple gradient, "Unlock the power of AI", three equal feature cards with generic icons, fake logo strip, fake testimonial, pricing table with hidden annual default.
- **Production:** plain-language hero naming the user + outcome + one concrete CTA labeled with verb+object; real product screenshot/annotated workflow; outcome-led feature blocks with real UI crops (no repeated cards); honest pricing with monthly/annual toggle state shown and renewal terms; real named proof or none; FAQ with real objections; clear contact/legal; contrast-verified text over any image; accessible nav/footer. Rules: `marketing-and-public-pages.md` §2–§5; `content-ux-writing.md` §3; NN/g homepage/product-page/pricing research.

### 7.2 Dashboard
- **Slop:** 4 giant KPI cards with random green arrows, a pie chart with 12 slices, a table of fake names, no timeframe, no states.
- **Production:** dashboard whose metrics answer decisions (e.g., overdue invoices, cash at risk), each with definition/timeframe/source/target; one primary trend + exception list with next actions; filters applied visibly to all cards; table with real columns/sort/export scope; loading skeleton, empty/first-run connect-data state, partial/stale/error states, permission-limited view; chart has text summary + data table alternative; no color-only encoding. Rules: `data-dense-ui.md` §4; `page-archetypes.md` §6; NN/g dashboard/chart research; `production-craft.md` §5.

### 7.3 Sign-in page
- **Slop:** centered glass card on stock photo, placeholder-only fields, "Invalid credentials", no recovery, no passkey, no terms/privacy.
- **Production:** minimal chrome, product identity, passkey first + SSO/email fallback, persistent labels/autocomplete, show-password, paste allowed, recovery link/flow, error summary + inline errors (no account enumeration unless policy), throttling message with wait time, preserve input, accessibility/keyboard/zoom, working offline/loading states. Rules: `page-archetypes.md` §3; `global-and-input.md` §3; `identity-security-and-trust.md`; WCAG 3.3.8.

### 7.4 Empty state
- **Slop:** gray box "No data" with a decorative illustration.
- **Production:** explains what belongs here, why it matters, primary CTA (create/import/templates/examples), secondary help path, distinguishes first-use vs cleared vs filtered-no-results vs error vs locked; keeps illustration secondary; accessible heading/action; no fabricated sample metrics. Rules: `interaction-patterns.md` §5; NN/g › *Designing Empty States in Complex Applications*.

---

## 8. Anchored evaluation rubric (generated UI)

Use for self-review and for LLM judges; score 0/1/2 per criterion with anchor descriptions. *Synthesis* derived from NN/g 2025–2026 studies, Google Labs DESIGN.md lint, `verification-and-ai-evaluation.md` §3.3, `production-craft.md` §5–§6. Calibrate judges against human labels (NN/g reports F1 ≈ 0.8 as usable; re-run all criteria after changes), and **never evaluate one output** — use multiple representative inputs, repeated runs, confidence intervals, and inspect failure cases (NN/g › *One AI Output Is an Example, Not an Evaluation*, Aug 2026).

| # | Criterion | 0 — fail / slop | 1 — partial | 2 — production |
|---|---|---|---|---|
| 1 | Context use | No context pack; invented brand/tokens; ignored repo system | Some context used; gaps/assumptions unstated | Context pack read/built; tokens validated; assumptions stated; existing system respected |
| 2 | Task fit & hierarchy | Wrong pattern/ambiguous noun; competing CTAs; hierarchy contradicts content priority | Task clear, some prominence/grouping issues | One primary task/action; prominence matches content priority; grouping/flow logical; no clutter/duplication/vanity cards |
| 3 | Direction & brand | Generic sans+bright accent, pasted template, copied brand, decoration without rationale | Some direction but vague or partially applied | One organizing idea; precise vocabulary/references; brand expressed through system; passes "logo-covered" test |
| 4 | Content & data truth | Lorem ipsum, fake logos/metrics/testimonials/ratings, placeholder copy, obvious AI copy/graphics | Mostly real but generic or unlabeled mock | Real or clearly labeled realistic mock data; domain-authentic; edge cases; no fake trust signals |
| 5 | System/token compliance | Raw hex/px, ad-hoc one-offs; missing primary/typography tokens; contrast fail | Partial tokens; some drift | Tokens/components only; refs resolve; contrast-validated; DESIGN.md lint clean |
| 6 | State coverage | Only happy path | Some states, missing key ones | Full state matrix incl. loading/empty variants/partial/error/offline/permission/disabled/long/200%/RTL/dark/HC/reduced motion |
| 7 | Accessibility | Contrast/focus/labels/keyboard/AT blockers | Automated pass with manual gaps | WCAG 2.2 AA + manual keyboard/screen reader/zoom/targets/motion/forms verified with evidence |
| 8 | Craft (type/color/imagery/motion/layout) | >3 sizes, arbitrary palette/margins/radii, low contrast, mixed icon/illustration styles, noisy motion | Mostly consistent, some drift | Restrained palette, disciplined type/spacing/grid, coherent iconography/imagery, purposeful motion/tokens |
| 9 | Responsive/locale/robustness | Broken at 320 px/200%/RTL; layout shift; fake interactions | Works mostly, some clipping/expansion issues | Content-driven responsive/adaptive, long locales/RTL, real interactions, performance budgets met |
| 10 | Evidence & verification | Claims "done/polished" without artifact inspection | Partial checks, unverified claims | Rendered artifact inspected; tools/screenshots/measurements; facts vs inferences; fixes re-verified; full criteria re-run |

**Scoring (Synthesis):** any 0 on criteria 1, 4, 5 (contrast), 6, 7 = blocker → fix before claiming production-ready; total ≥18/20 with no blocker = candidate for production gate, still subject to human validation (`checklists.md` §19; `production-craft.md` §4–§6).

---

## 9. Stop / fix conditions (hard gates)

Stop and fix (or clearly state unverified/draft) when any is true:

- Missing `primary`/typography tokens, unresolved token references, or contrast failure (DESIGN.md lint; WCAG) → build/validate tokens first (`production-craft.md` §2.1).
- Lorem ipsum, fake logos/testimonials/metrics/ratings, invented legal/security claims, or unlabeled mock data → replace with real/labeled realistic data (`production-craft.md` §5; §5 above).
- Ambiguous domain noun produces generic/wrong pattern (e.g., "profile" → social profile instead of domain-specific page) → clarify/choose domain archetype first (NN/g › *Good from Afar*, 2025/2026).
- Generic default look, unadapted template, copied brand, "simple/clean/modern" only direction → write direction brief/reference analysis first (NN/g › *Prompt to Design Interfaces*, 2025; *The Template Trap*, 2025).
- Only happy path / missing core states → complete state matrix before delivery (`checklists.md` §19).
- Accessibility blockers (keyboard trap, missing names, contrast, focus obscured, no labels) → fix and verify (`accessibility.md`; `verification-and-ai-evaluation.md` §2).
- AI-generated imagery/media created/used without purpose/representation/authenticity/error/context/provenance review → audit or replace; label/disclose where required (`production-craft.md` §3.5; `iconography-and-imagery.md` §4).
- Claims of "production-ready", usability, or benchmark success without artifact inspection/evidence → downgrade wording, run checks, mark unverified (`verification-and-ai-evaluation.md` §1; `SKILL.md` §8).
- Judge/eval based on a single AI output or uncalibrated judge → run multiple representative inputs/repeated runs/confidence intervals; calibrate against human labels; review failures (NN/g › *eval-ai-output*, Aug 2026; *Core Skill of Critique*, Jun 2026).

---

## 10. Clarifying questions & delivery format

- Ask only when ambiguity changes the outcome or the action is irreversible; offer a draft first for editable text; keep questions few/structured/quick options (UC Berkeley MIMS 2026; `verification-and-ai-evaluation.md` §4).
- Deliver: **(1) assumptions/context pack summary, (2) direction + archetype rationale, (3) artifact(s), (4) states matrix, (5) accessibility section, (6) checklist/evidence results (or unverified items), (7) open questions.** Use severity labels and cite sources (`SKILL.md` §9).

---

## 11. Sources

- **NN/g**: *UX-Context Design: Using UX Knowledge to Inform AI-Generated Design* (Jul 2026); *Prompt to Design Interfaces* (Dec 2025); *Good from Afar, But Far from Good* (Oct 2025, reviewed Aug 2026); *Can AI Generate Good Designs from Raw User Data?* (Nov 2026); *The Core Skill of Design in the AI Era: Critique* (Jun 2026); *One AI Output Is an Example, Not an Evaluation* (Aug 2026); *AI in UX* survey (Oct 2026); *The Custodial Era of UX* (Aug 2026); *The Template Trap* (May 2025); *Design Taste vs. Technical Skills* (2024); *Generating Realistic Mock Data with AI for UX Prototypes* (video, Dec 2026); *AI Design Tools Are Marginally Better* (May 2025); *AI-Generated Images* (Aug 2026).
- **Google Labs**: [DESIGN.md](https://github.com/google-labs-code/design.md) (alpha; lint rules, section order, DTCG/Tailwind export).
- **UC Berkeley MIMS 2026**: clarification timing study; **Anthropic** (2022) calibration; **Nature** (2024) semantic entropy (see `verification-and-ai-evaluation.md`).
- Full URLs: `sources.md` + `sources-extensions.md`.
