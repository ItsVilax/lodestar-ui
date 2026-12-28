# AI UX — Working Reference

Scope: generative AI features, assistants/chatbots, copilots, agents, GenUI, AI content generation, personalization. Sources: Apple HIG › Generative AI, Microsoft HAX Toolkit, Google PAIR Guidebook, IBM Design for AI / Carbon for AI, Shape of AI, Ant Design X, Fluent 2 Copilot UI kits, NN/g 2025–2026 AI UX research. Checked December 2026.

---

## 1. Principles

1. **Solve a real user problem.** AI is a means, not a feature checkbox or marketing badge. If deterministic UI solves the task better, use it.
2. **Use the least-interactive interaction model that gets the job done** (see §2). Don't force chat for everything.
3. **User agency & control**: preview, accept/reject/edit, undo, stop/cancel, regenerate, edit the prompt; confirm consequential actions; the user decides — AI proposes.
4. **Transparency & calibrated trust**: disclose AI nature, capabilities, limits, and data use; mark generated content where it could be mistaken for human; cite sources/grounding; show uncertainty honestly; no anthropomorphic deception.
5. **Privacy & permissions**: minimize data; explain what leaves the device or goes to third parties; memory controls; enterprise data controls; explicit opt-in for sensitive uses.
6. **Safety & inclusion**: guardrails for harmful content, bias testing, age-appropriate defaults, special care in high-stakes domains, abuse reporting, human escalation.
7. **Preserve user work & context**: drafts, history, memory controls, context indicators; never discard input.
8. **Design for failure**: AI will be wrong, refuse, time out, or hit limits — every failure mode needs a recovery path.
9. **Feedback & evaluation**: easy, granular feedback; offline evals + online metrics + monitoring; iterate.
10. **Accessibility**: generated content and streaming must be keyboard/screen-reader accessible; don't announce every token; provide alt text/captions; honor reduced motion.
11. **Latency & cost awareness**: stream results, acknowledge immediately, allow stop/background, show usage/cost for metered features, degrade gracefully.
12. **No dark patterns**: no hidden AI, no fake certainty, no auto-subscribe, no manipulative anthropomorphism, no forced AI in flows that don't need it.

---

## 2. Choosing the interaction model

| Model | Best for | Examples | Avoid when |
|---|---|---|---|
| **Deterministic UI (no AI surface)** | Exact rules, high-stakes precision, repeatable workflows | Calculations, validation, settings | AI adds no value or adds risk |
| **Inline suggestion / autocomplete / smart defaults** | Reducing effort inside an existing flow | Reply drafts, code completion, field suggestions | Suggestions are noisy/wrong often; they must be dismissible and accepted explicitly |
| **Inline generation / transform (select → action)** | Editing/summarizing/rewriting existing content | "Rewrite", "Summarize", "Fix grammar", "Translate" | Output needs to be fully explainable/repeatable |
| **Structured prompt → editable draft** | Content creation with parameters | Email draft, image generation, report outline | Open-ended exploration or follow-up questions |
| **Conversational assistant (chat)** | Open-ended Q&A, exploration, multi-turn help | Support assistant, research helper | Single deterministic action, bulk data entry, quick settings |
| **Copilot in context (side panel/inline)** | Assistance inside a workspace/document | Microsoft 365 Copilot, coding assistants | No access to context or no clear insertion point |
| **Agent / autonomous workflow** | Delegating multi-step tasks with tools | Booking, file organization, research agents | Irreversible actions without confirmation/undo; unclear permissions |
| **Generative UI (GenUI) controls** | Structured input inside a conversation (buttons, checkboxes, chips, small forms) that gathers context or lets users pick among finite options | Clarifying constraints, choosing output format/scope, selecting items before generation | Replacing real UI with brittle generated controls; hiding context/why asked; inaccessible widgets; no free-text fallback |

- **Hybrid is normal**: chat + structured cards + buttons; suggestions in the composer; forms for parameters; direct manipulation for edits.
- **Entry point**: place AI where the need arises (in context). Don't hide it behind a separate "AI" tab if the task lives elsewhere — and don't scatter AI across every screen.
- **Autonomy**: default to the lowest autonomy that accomplishes the task (suggest → draft → act with approval → act autonomously with guardrails).
- **GenUI (2026 evidence):** NN/g's *GenUI in Real Life: Buttons and Checkboxes* (Mar 2026) documents AI chats generating simple UI elements (Google AI Mode checkboxes, Claude buttons) to gather context, reduce typing/memory load, and personalize results — **context is critical**; *GenUI vs. Vibe Coding: Who's Designing?* (Mar 2026) distinguishes who decides to build and who benefits, warning about build-your-own-everything approaches. *Synthesis:* use GenUI only for finite, structured choices that actually change the next step; keep widgets accessible/keyboard-operable (use real controls/APG patterns), explain why each choice is asked, allow free-text/correction, never auto-apply consequential choices, and don't rely on AI-generated forms for complex/high-stakes data (use deterministic UI).

---

## 3. Onboarding, disclosure & mental models

- **First-run**: explain what it can and can't do (concrete examples, not hype), how data is used, how to get better results, how to correct it. Skippable and replayable in Help.
- **Capability framing**: example prompts/tasks; expectations for accuracy, latency, knowledge freshness/cutoff, supported languages/file types, size limits.
- **Label AI content** where confusion with human authorship could mislead (support replies, images, summaries, translations); never fake human identity/emotion. Disclosure decisions are context-dependent — use NN/g's *When Should You Disclose AI Use? The PACED Framework* (Sep 2026) alongside legal requirements (EU AI Act Art. 50; `identity-security-and-trust.md`).
- **Show context/model** when relevant ("Using your company files", "Web search on", "Fast / Thinking model") via progressive disclosure — not clutter.
- **Explain access requests** (files, screen, mic, account) before system prompts; honor denial with fallback.

---

## 4. Chat / assistant UX anatomy

- **Empty state**: short greeting + 3–5 concrete starter prompts relevant to context + composer. Avoid a blank chat with only "How can I help?".
- **Composer**: multiline auto-grow; placeholder with an example request (not instructions); attach files/images; voice input (with transcript + text fallback); clear send behavior (Enter vs Ctrl/Cmd+Enter, hint visible); **Stop** while generating; model/mode selector behind a menu when needed; optional character/context indicator.
- **Messages**: clear speaker distinction; readable measure (~60–75 characters); safe markdown rendering (code blocks with copy, tables, lists); streaming indicator; citations as numbered links/sources; images with alt text; long reasoning collapsed under a summary.
- **Per-response controls**: copy, regenerate/retry, edit prompt, thumbs up/down (+ optional reason), share/export, stop while streaming, show sources, delete. Controls reachable by keyboard/touch — not hover-only.
- **Conversation management**: history with rename/search/delete, new chat, pin/folders, clear context indicator, temporary/incognito chat, export, sync; privacy controls obvious.
- **Long conversations**: summarize/compact, allow editing an earlier prompt and regenerating from there (branching), preserve context, warn when context budget is low; never silently forget important instructions.
- **Streaming**: immediate acknowledgement; visible Stop; partial output usable; reserve layout space to avoid jumps; screen readers announce the final response (or chunks) politely — not every token.
- **Suggestions/follow-ups**: 2–4 relevant, dismissible; don't push users into loops; free-form input always available.
- **Errors/refusals**: distinguish network/system error, rate limit, safety refusal, insufficient context, unsupported request; explain and offer next step (retry, rephrase, adjust settings, add context, human help); never spin forever; keep partial output.

---

## 5. Output UX

- **Editable and actionable**: insert/copy/replace/apply, accept/reject, compare with original (diff), regenerate only the selection, undo. Never auto-overwrite user work.
- **Structure**: short summary first, details on demand; headings, bullets, tables, cards for structured data; avoid walls of text; match requested length/format; ask a clarifying question only when ambiguity materially changes the result.
- **Grounding & citations**: show sources with links/snippets; offer "why this answer?"; distinguish sourced facts from model-generated content; warn when no source was found; validate links before presenting where possible.
- **Uncertainty**: confidence cues only if calibrated; phrase limitations honestly ("I couldn't find…", "This may be outdated"); avoid both fake certainty and excessive hedging.
- **Modalities**: generated images/media labeled with provenance; alt text/captions; code blocks with language, copy, insert/run, safety cautions; file exports.
- **Formatting safety**: sanitize markdown/HTML, block remote-image tracking, safe link handling, never auto-execute code or open URLs.
- **Tone**: helpful, transparent, not sycophantic; no fake emotions or claims of sentience.

---

## 6. Agentic AI (tools, actions, autonomy)

- **Autonomy levels**: suggest → draft → act with approval → act autonomously with guardrails. Default lower for high-impact actions; let users configure per tool/domain.
- **Before acting**: show the plan/steps and scope; request **least-privilege** permissions (files, accounts, browsing, purchases); explain data access; explicit opt-in per capability.
- **During**: visible progress/step log; pause/cancel/interrupt; handle mid-plan failures with rollback/partial results; timeouts/retries; spend/call limits.
- **Consequential actions**: confirm with the exact effect ("Send email to 12 recipients", "Delete 3 files", "Purchase $49.99"); no blanket pre-approval for irreversible actions; re-auth for sensitive actions; preview/dry run where possible.
- **After**: action log/audit trail (what changed, how to undo/revert); receipts; notifications; error recovery; human escalation.
- **Guardrails**: sandboxing, data-loss prevention, defenses against prompt injection from untrusted web/email/files, no data exfiltration, respect tenant/enterprise policy, kill switch, rate/cost limits.
- **Human handoff**: when uncertain, high-stakes, repeatedly failing, or refused — escalate to a human with context; never loop endlessly.

---

## 7. Memory, personalization & context

- Show what the assistant remembers and where context comes from; let users view/edit/delete memories, turn memory off, clear history, use temporary chats.
- Don't silently store sensitive data; separate personal vs work/tenant data; explain personalization benefits; allow reset.
- Use context to reduce questions; ask only what's needed; avoid being creepy (e.g., referencing data the user didn't expect you to know without explanation).
- Enterprise: admin controls for retention, audit logs, data residency, DLP, SSO/SCIM, model choice, training opt-out; user-facing indicator of org policy.

---

## 8. Prompting UX

- Placeholder shows an example request; starter prompts above/within the composer; prompt templates/workflows for recurring tasks; optional "improve prompt".
- Clarifying questions only when needed, with quick options; never interrogate.
- Parameters (tone, length, format, language, model) as simple controls with good defaults, progressive disclosure under "Options", remembered last choices.
- File/image input: drag & drop + browse, previews, limits explained up front, remove, processing status, errors, quality expectations (e.g., OCR).
- Multimodal: voice input with visible transcript, camera capture, screen selection; always offer a text alternative.
- Input safety: length limits with counter, preserve draft on error, don't lose text; don't execute prompt-injected content from attachments/web pages.

---

## 9. Trust, safety & governance

- **Content safety**: guardrails for harmful/illegal content, self-harm, harassment, sexual content involving minors, etc.; age-appropriate defaults; respectful refusal UX that explains policy without preaching; report/abuse path.
- **High-stakes domains** (health, finance, legal, safety, employment, education): disclaimers that don't dodge responsibility, human review, cite authoritative sources, avoid definitive advice, offer escalation.
- **Bias & inclusion**: test across demographics, languages, and disabilities; monitor disparities; allow feedback/correction; don't use sensitive attributes improperly.
- **Provenance**: label AI-generated/synthetic media; preserve C2PA/metadata where supported; disclose manipulated content; watermark where appropriate.
- **Security**: prompt injection from untrusted content, tool allowlists/permissions, confirmation for external actions, no secret leakage in outputs/logs, tenant isolation.
- **Explainability**: sources, tool steps, reasons for recommendations, model/version/date; notify meaningful behavior/model changes.
- **Model changes**: announce capability/behavior changes; version APIs; roll back bad changes; A/B with safety guardrails.

---

## 10. Feedback, evaluation & metrics

- **In-product feedback**: one-tap thumbs + optional reason chips (inaccurate, unhelpful, unsafe, biased, other) + free text; correction editing; report conversation; non-blocking; acknowledge that feedback is used. Don't ask after every message.
- **Offline evals**: golden sets, rubrics, human-validated LLM judges, groundedness/hallucination checks, refusal/safety tests, red-teaming/jailbreaks, bias/language coverage, prompt-injection tests, latency/cost.
- **Online metrics**: task success, time-to-useful-result, acceptance/apply rate, edit distance to accepted output, regenerate rate, abandonment, thumbs ratio, human escalation rate, retention, complaints, safety incidents, cost per query, p50/p95 latency.
- **Trust calibration research**: test over-reliance and under-reliance; do UI cues (sources, uncertainty) change appropriate reliance? Measure comprehension and task outcomes, not only satisfaction.
- **Monitoring**: privacy-respecting logging, failure review, drift, canary releases, guardrail alerts, incident response.
- **Research methods**: Wizard-of-Oz prototypes, diary studies, contextual inquiry, longitudinal studies, participatory design with affected communities.

---

## 11. Microsoft HAX — 18 guidelines for human-AI interaction

**Initially**
1. Make clear what the system can do.
2. Make clear how well the system can do what it can do.
3. Time services based on context.
4. Show contextually relevant information.
5. Match relevant social norms.
6. Mitigate social biases.

**During interaction**
7. Support efficient invocation.
8. Support efficient dismissal.
9. Support efficient correction.
10. Scope services when in doubt.
11. Make clear why the system did what it did.
12. Remember recent interactions.

**When wrong**
13. Learn from user behavior.
14. Update and adapt cautiously.
15. Encourage granular feedback.

**Over time**
16. Convey the consequences of user actions.
17. Provide global controls.
18. Notify users about changes.

---

## 12. Other platform guidance

- **Google PAIR Guidebook** — chapters: User Needs + Definition; Data Collection + Privacy; Mental Models; Explainability + Trust; Feedback + Control; Errors + Graceful Failure. Use as a design checklist.
- **Apple HIG › Generative AI** — responsible AI (inclusive, careful, privacy-protective); user agency; transparency; handle variable/unexpected output; allow revert/retry; feedback/reporting paths; don't auto-apply transformations.
- **IBM Design for AI / Carbon for AI** — enterprise trust, explainability, AI labels/components, responsible AI practices.
- **Fluent 2 Copilot UI kits** — AI patterns and components for Copilot experiences on Web/iOS/Android; use Fluent tokens/components.
- **Shape of AI** — catalog of AI UX patterns: explore pattern families such as suggestions, generation, summarization, rewrite, recommendations, memory, citations/sources, feedback, agents, guardrails, controls, cost, identity, disclosure, onboarding, errors, handoff.
- **Ant Design X** — components/patterns for AI interfaces (e.g., prompts, conversations, attachments, feedback, sources).

---

## 13. Anti-patterns

- Chatbot for everything / AI as the only way to do a simple deterministic task.
- Hidden AI (user doesn't know content is generated) or anthropomorphic deception (pretending to be human, fake feelings/friendship).
- Overclaiming capabilities, fake confidence, no citations, fabricated links.
- Unskippable AI takeovers, auto-apply, no undo, overwriting user work.
- Regenerate/follow-up spam engineered to maximize engagement.
- Long unformatted walls of text; broken markdown; no copy/export.
- Prompt injection via untrusted content; over-broad tool permissions; auto-sending messages or purchases.
- Dark patterns: AI upsells in critical flows, hidden usage costs, forced AI features, default-on training on user data.
- No memory controls, no history deletion, no temporary chat.
- Thumbs with no reason/action; feedback ignored; no monitoring or evals.
- Inaccessible streaming (screen reader spam, motion, no keyboard stop), low-contrast AI accents, English-only evaluation.
- Refusals with no explanation or alternative; error states with no recovery.
- No human escalation for high-stakes or repeated failures.

---

## 14. AI feature checklist

- [ ] Real user problem; interaction model deliberately chosen (least interactive that works); entry point in context.
- [ ] GenUI controls (if used): structured finite choices, real accessible controls, context/why explained, free-text fallback, no auto-apply of consequential choices; complex data stays deterministic.
- [ ] Capabilities, limits, and data use disclosed per context/PACED + legal requirements; examples/starter prompts; easy dismissal/opt-out.
- [ ] User control: edit prompt, stop, regenerate, accept/reject, copy/insert, undo; no auto-overwrite.
- [ ] Streaming/loading states; Stop works; each failure (network, safety refusal, rate limit, timeout, insufficient context) has a recovery path.
- [ ] Output structured, editable, grounded/cited; uncertainty honest; formatting sanitized.
- [ ] Agentic actions: plan preview, least-privilege permissions, confirmation for consequential/irreversible steps, audit log, cancel, rollback, human handoff.
- [ ] Privacy: data minimization, explicit consent for sensitive data, memory view/edit/delete/off, temporary chat, enterprise controls.
- [ ] Safety: guardrails, bias/harm testing, age-appropriate defaults, high-stakes disclaimers, abuse reporting, prompt-injection defenses.
- [ ] Feedback: thumbs + reason + correction/report; feedback acted on; offline evals + online metrics + monitoring.
- [ ] Accessibility: keyboard operable, final-result announcements (not every token), alt text, reduced motion, contrast, captions for voice.
- [ ] Cost/latency: streaming, usage/cost visible where metered, rate-limit messaging, graceful degradation.
- [ ] Model/version/behavior changes communicated; global controls/settings; no dark patterns.
- [ ] Tested with real users including over-/under-reliance, diverse languages/disabilities, and red-teaming.

---

## 15. 2026 pointers: agentic UX, evaluation & agent-facing design

- **Microsoft Learn › Design for agents** (updated Jul 2026, preview): three pillars — Responsible AI, accessibility & inclusion, human-centered design; foundational customization (icon/name/attribution) vs extended (dialogs, streamed responses).
- **Microsoft Design › UX design for agents** (Apr 2025): agent-specific UX design principles; use with HAX (see §11).
- **Google Cloud** (Dec 2026): *Agentic AI Responsible Use Guidelines* and agentic design-pattern architecture guidance.
- **NN/g › AI Agents as Users** (Apr 2026): agents reach products via screenshots, accessibility tree, or direct API; accessibility semantics are the near-term foundation. Full detail and protocols: `agentic-and-agent-facing.md`.
- **Clarifying questions** (Berkeley MIMS 2026; 30 participants): clarification raises trust/reliability but also cognitive overhead; timing mattered only in one case (Ask After → higher trust in text tasks); ask when uncertainty/irreversibility is high. See `verification-and-ai-evaluation.md` §4.
- **Evaluation**: NN/g judge–evaluate–iterate loop with human-calibrated judges (F1 ≈ 0.8 reported as reliable); benchmarks (Design2Code/UIClip/DesignBench) measure fidelity, not usability. One output is not an evaluation: use multiple representative inputs, repeated runs, confidence intervals, and failure analysis (NN/g › *One AI Output Is an Example, Not an Evaluation*, Aug 2026). See `verification-and-ai-evaluation.md` §3 and `design-critique-and-redesign.md` §2.
- **Chat & GenUI guidance (2026):** NN/g › *AI Chatbots Design Guidelines* (Apr 2026), *GenUI in Real Life: Buttons and Checkboxes* (Mar 2026), *GenUI vs. Vibe Coding* (Mar 2026), *Designing Use-Case Prompt Suggestions* (2025), *When Should You Disclose AI Use? The PACED Framework* (Sep 2026). Execution templates/rubric: `generation-playbook.md`.
- **Regulatory**: EU AI Act Art. 50 transparency obligations + Dec 2026 guidelines; verify live text for jurisdiction/use case.
