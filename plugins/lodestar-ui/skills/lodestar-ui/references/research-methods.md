# UX Research & Measurement — Working Reference

Sources: Nielsen Norman Group (incl. *Testing Visual Design*, Dec 2024), Baymard Institute, Design Council, IDEO, GOV.UK Service Manual, Google HEART framework. Checked December 2026.

---

## 1. Why & how research fits

- Research **reduces uncertainty**. Choose methods by the question and the decision they inform — not by habit or availability.
- Combine **qualitative** (why/how, small N, depth) with **quantitative** (how many/how much, larger N, breadth). Triangulate: analytics shows *what*, research shows *why*, experiments show *whether the change caused it*.
- Research is continuous: generative/discovery → evaluative → monitoring → experimentation.
- **Evidence over opinion**: separate observation, interpretation, and preference; state confidence, sample, and limitations; cite sources; don't generalize from one vocal user.
- **Ethics**: informed consent, right to withdraw, privacy/data minimization, secure storage/retention limits, fair compensation, accessible sessions/materials, special care for vulnerable groups/children/sensitive topics, no deception without debrief (and only when necessary/approved).

---

## 2. Process

- **Double Diamond** (Design Council): Discover (diverge) → Define (converge) → Develop (diverge) → Deliver (converge). **Design Thinking** (IDEO): Empathize → Define → Ideate → Prototype → Test, iterative.
- **Continuous discovery / Lean UX**: small, frequent studies; prototypes; build–measure–learn; don't wait for a perfect plan.
- **Research plan**: decision/question → method → participants/recruitment → tasks or questions → metrics → analysis plan → timeline → ethics. Write "What decision will this change?" at the top.
- **Recruit representative participants**: actual/target users, relevant contexts/devices/abilities; use screeners; avoid friends/colleagues unless explicitly convenience-only; sample size depends on method — qualitative usability rounds often use **5–8 participants per segment** as a rule of thumb (catches most major issues, not all); quantitative studies need power/sample-size analysis.
- **Synthesis**: affinity mapping → themes → insight statements tied to evidence → recommendations prioritized by impact × confidence × effort.
- **Share**: executive summary (top findings + decisions), findings with evidence (quotes/clips, severity), recommendations, limitations, next steps; archive in a searchable repository.

---

## 3. Heuristic evaluation (expert review, no users required)

### Nielsen's 10 usability heuristics
1. **Visibility of system status** — keep users informed with timely, appropriate feedback.
2. **Match between system and the real world** — speak users' language, use familiar concepts and real-world conventions.
3. **User control and freedom** — clear emergency exits, undo/redo, cancel, back.
4. **Consistency and standards** — same words/actions/placement; follow platform conventions.
5. **Error prevention** — constrain inputs, good defaults, confirm destructive actions; prevent problems first.
6. **Recognition rather than recall** — make options, context, and recent items visible; don't force memory.
7. **Flexibility and efficiency of use** — shortcuts/accelerators for experts without penalizing novices; personalization.
8. **Aesthetic and minimalist design** — remove irrelevant content; every extra element competes with what matters.
9. **Help users recognize, diagnose, and recover from errors** — plain-language messages, precise problem, constructive solution.
10. **Help and documentation** — easy to search, context-relevant, task-focused, concrete steps, concise.

**Modern extensions**: #1 covers async/AI states (streaming, background tasks, partial failures); #3 covers AI agency (stop/undo/reject); #5 includes dark-pattern prevention; #8 includes performance/latency; #9 includes AI uncertainty/sources; #10 includes in-context help and AI explanations.

### Other lenses
- **Laws of UX** (use as hypotheses, not proof): Fitts, Hick, Jakob, Miller, Tesler, Doherty, Peak–End, Aesthetic–Usability, Gestalt (proximity/similarity/closure/common region), Von Restorff, Serial Position, Zeigarnik, Goal-Gradient, Parkinson's law, Postel's law, Occam's razor.
- **Cognitive walkthrough**: for each step ask — Will the user try to achieve the right outcome? Will they notice the control? Will they associate the control with the outcome? Will they get appropriate feedback? Good early for new flows.
- **Heuristic evaluation**: 3–5 independent evaluators rate against heuristics, then consolidate; severity scale below. Cheap and fast, but generates false positives — validate with users.
- **Severity scale (Nielsen)**: 0 = not a problem; 1 = cosmetic; 2 = minor; 3 = major; 4 = usability catastrophe (fix before release).

---

## 4. Generative / discovery methods

| Method | Answers | Notes |
|---|---|---|
| **User interviews** | Needs, goals, mental models, pains, language | Open-ended; ask about past behavior, not hypotheticals ("Tell me about the last time…"); avoid leading questions; 30–60 min; 5–10 per segment; never pitch during the interview. |
| **Contextual inquiry / field studies** | How work actually happens in context | Observe in the real environment; ask about actions/artifacts/workarounds; great for workflows, tools, accessibility contexts. |
| **Diary studies** | Behavior/habits over time, rare events | Days/weeks; prompts + incentives; low burden; good for health, habits, AI assistant use. |
| **Surveys** | Attitudes/prevalence at scale | Careful wording (no leading/double-barreled questions), balanced scales, screener, pre-test, incentives, report response rate; NPS/CSAT caveats. |
| **Card sorting** (open/closed/hybrid) | Mental models for IA and labels | 15–30 participants; analyze similarity matrices; don't over-interpret small differences. |
| **Tree testing** | Findability of an IA without visual design | Task success, directness, time, first click; 50–200 participants; validate labels/structure. |
| **Competitive analysis** | Patterns, gaps, opportunities | Inventory flows/patterns/rationale; don't copy without understanding context; pair with analytics. |
| **Stakeholder interviews / analytics review** | Goals, constraints, baseline behavior | Align success metrics and scope; identify data already available. |
| **Co-design / participatory design** | Solutions with users/stakeholders | Workshops; especially valuable for sensitive, domain-specific, or inclusive design. |

---

## 5. Evaluative methods

### Usability testing
- **Formative** (iterate design, find problems) vs **summative** (measure against benchmarks); **moderated** (in-person/remote, richer why) vs **unmoderated** (remote tools, larger reach, less control).
- Tasks are realistic scenarios with a goal — **no UI hints** ("You want to invite a teammate to the project. Show me how you'd do that."). Think-aloud protocol; neutral moderation ("What did you expect to happen?"); don't help or lead.
- Capture: task success (binary/levels), time on task, errors, recovery, paths, help-seeking, **SEQ** after each task, quotes/clips, observed confusion.
- Typical round: **5–8 participants per segment**; run multiple rounds; pilot the script first.
- **Script skeleton**: consent/recording → warm-up/background questions → tasks with scenarios (one at a time) → probes ("What were you thinking when…?") → SEQ → wrap-up (what was easy/hard, anything missing) → debrief + compensation.
- **Common mistakes**: testing to confirm your design, helping participants, asking "Do you like it?", testing only the happy path, skipping mobile/accessibility users, over-generalizing from convenience samples.
- Include people with disabilities and assistive technology; test on realistic devices/network/text sizes.

### Other evaluative methods
- **First-click test / 5-second test**: quick perception and first-action checks, unmoderated, larger samples. 5-second test captures gut first impression (don't warn about the time limit; not for reading copy/details); first-click stops at the first click for a goal task (NN/g › *Testing Visual Design*, Dec 2024).
- **Heuristic evaluation / cognitive walkthrough**: see §3.
- **Desirability/preference tests**: semantic differential / word-choice / 3–5 brand-trait ratings, not a substitute for behavior. Preference tests need differences immediately detectable to non-designers, limited elements changed per variant, counterbalanced/randomized order; run behavioral tasks before aesthetic questions (NN/g › *Testing Visual Design*, Dec 2024). Full visual-design test protocol in `production-craft.md` §4.
- **Benchmarking**: repeat standard tasks/metrics across releases to track trends.
- **Wizard-of-Oz / concierge prototypes**: humans fake the AI/back-end to test value and UX before building the model.
- **Accessibility testing**: WCAG audit + manual AT testing + disabled participants (see `accessibility.md`).

---

## 6. Quantitative UX metrics

- **HEART framework** (Google): **H**appiness, **E**ngagement, **A**doption, **R**etention, **T**ask success — for each define Goals → Signals → Metrics. Pair with product/business goals.
- **AARRR (pirate metrics)**: Acquisition, Activation, Retention, Referral, Revenue — growth context.
- **North Star Metric** + input metrics; avoid vanity metrics (page views, downloads) disconnected from delivered value.
- **Usability metrics**: task success rate, completion time, error rate, error recovery rate, abandon rate, help/contact rate; **SEQ** (Single Ease Question, 1–7) per task; **SUS** (System Usability Scale, 0–100 — ~68 is average; report distributions and context, not pass/fail thresholds); **NPS** (−100…100; relationship/loyalty, not a usability metric; report response rate/sample and beware gaming); **CSAT**; **CES** (customer effort).
- **Web performance**: Core Web Vitals at p75 (LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1), crash-free sessions, p50/p95 latency.
- **AI metrics**: task success, time-to-useful-result, acceptance/apply rate, edit distance, regenerate rate, thumbs ratio, escalation/handoff rate, trust calibration, safety incidents, cost/query, latency (see `ai-ux.md`).
- **Analytics**: funnels, cohorts, retention curves, path analysis, event tracking plan; privacy-respecting and consent-based.

---

## 7. Experimentation (A/B tests)

- **Hypothesis format**: "Because we observed X, we believe change Y will cause Z for segment W; we'll know via metric M."
- One **primary metric** + guardrail metrics (revenue, retention, performance, accessibility, support contacts, safety).
- **Power/sample size** calculated before launch; decide duration up front (usually ≥1–2 weeks, covering full weekly cycles); pre-register analysis; **avoid peeking/optional stopping**; check sample ratio mismatch.
- Watch novelty effects, seasonality, external events, interference, multiple comparisons; validate surprising results with follow-up research; consider long-term holdouts.
- Define ship/iterate/rollback criteria and guardrails before launch; feature flags/canary; monitor safety and accessibility; don't test changes that harm vulnerable users.

---

## 8. Synthesis & communication

- **Affinity map** → themes → **insights** written as: *We observed… (evidence). This suggests… (interpretation). So we should… (recommendation).*
- **Personas**: only when grounded in data and used for decisions (avoid fictional stereotypes); **journey maps / service blueprints** for end-to-end experience and gaps; **user flows/task analysis** for steps and decision points; **experience maps** for emotions.
- **Prioritize**: severity × frequency × strategic fit; impact/effort matrix; small experiments.
- **Report**: executive summary (top 3–5 findings + recommendation), findings with evidence + severity, recommendations, limitations/confidence, next steps; archive consented notes/recordings; keep a decision log; measure after shipping.

---

## 9. Research with AI

- AI can help with transcription, thematic coding, summarizing, generating test scripts/drafts, and scenario exploration — **but synthetic users/personas are not a replacement for real users**, especially for accessibility, trust, and high-stakes domains.
- Validate AI-derived insights against real data; protect participant privacy when sending data to models; disclose AI use where relevant.
- For AI features, research the **interaction** (understanding, trust calibration, error recovery, over-/under-reliance, prompt crafting, handoff expectations), not just model accuracy; use Wizard-of-Oz, diary, and longitudinal studies.

---

## 10. Research QA checklist

- [ ] Research questions and the decisions they inform are stated before methods are chosen.
- [ ] Participants represent target users/contexts/abilities; screener used; consent and privacy handled.
- [ ] Tasks/scenarios neutral and realistic; no leading; pilot conducted.
- [ ] Qualitative + quantitative triangulation; sample size and limitations stated.
- [ ] Expert/heuristic review and analytics paired with real-user evidence.
- [ ] Findings tied to evidence with severity; recommendations prioritized and actionable.
- [ ] Accessibility included (disabled participants, assistive tech, WCAG checks).
- [ ] Metrics defined with formulas/targets (HEART/usability/AI); A/B tests powered and valid.
- [ ] Insights archived/shared; decisions logged; follow-up measurement planned.
