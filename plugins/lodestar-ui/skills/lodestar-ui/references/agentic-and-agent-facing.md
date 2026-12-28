# Agentic UX & Agent-Facing Design — Working Reference

Two related but distinct problems: **agentic UX** (designing agents humans delegate to) and **agent-facing design** (designing products that AI agents use as interfaces). Grounded in vendor guidance and studies current to **December 2026**; anything marked *Synthesis* is an authored recommendation, not a quoted rule. Companion files: `ai-ux.md` (core AI UX), `verification-and-ai-evaluation.md` (testing/eval), `sources.md`.

---

## 1. What counts as an agent

- **AI agent** (NN/g, Apr 2026): a system that pursues a goal by iteratively taking actions, evaluating progress, and deciding its own next steps. Not every AI feature is an agent — don't add autonomy where a deterministic flow or single-turn assistant is enough.
- **Agentic UX** = the human–agent relationship: delegation, permissions, plans, progress, confirmations, interruption, receipts, escalation.
- **Agent-facing design (AX / "agents as users")** = making the product usable by an agent acting for a human: semantics, structure, APIs, protocols, policies.

---

## 2. Agentic UX — building agents people trust

**Microsoft Learn › Design for agents** (updated Jul 2026; preview content) sets three design pillars:
1. **Responsible AI** — agents are transparent, fair, worthy of trust.
2. **Accessibility and inclusion** — works for users of all abilities and backgrounds.
3. **Human-centered design** — user needs, context, and goals stay central.

It also separates **foundational customization** (icon, name, attribution — set identity and expectations) from **extended customization** (dialogs, streamed responses — define interaction quality), and asks designers to know the agent's visual anatomy and entry points (agent home, chat input, prompt starters, returning-user view).

**Microsoft Design › UX design for agents** (Apr 2025) publishes agent-specific UX design principles (see `sources.md`). Use with the HAX guidelines in `ai-ux.md` §11.

**Google Cloud** (Dec 2026): *Agentic AI Responsible Use Guidelines* and architecture guides ("Choose a design pattern for your agentic AI system", Nov 2026) — useful for responsible-use expectations and system patterns (single-agent, multi-agent, human-in-the-loop). Architecture guides are not UI rules; translate them into interface behavior.

**EU AI Act Article 50** + Commission transparency guidelines (Dec 2026): users must be informed when interacting with an AI system; synthetic content disclosure requirements apply. Verify exact duties/deadlines against live texts for the jurisdiction and use case.

**Design requirements (grounded in HAX / PAIR / above + `ai-ux.md` §6):**
- **Delegation contract**: before work, show what the agent will do, which tools/data/accounts it can touch, expected cost/time, and what it will *not* do. Let users adjust scope and autonomy level.
- **Least privilege & per-capability opt-in**: request only the access needed; separate read vs write vs pay; re-authenticate or re-confirm for sensitive actions.
- **Plan → act → show progress**: step log with statuses, pause/cancel/interrupt, spend/rate limits, graceful partial results.
- **Consequential actions**: preview exact effect, confirm at the moment it matters, never blanket pre-approve irreversible or externally visible actions; provide receipts and an audit trail.
- **Recovery & control**: undo/revert, stop, retry, edit plan, escalate to a human; keep user context; notify on completion or failure.
- **Prompt-injection defense at UI level**: untrusted content (web pages, email, files) is never treated as instructions; show provenance/taint where relevant; restrict tools; don't expose secrets in logs/outputs.
- **Escalation paths**: when uncertain, high-stakes, refused, or repeatedly failing, hand off with context.

See `ai-ux.md` §6, §9, §10 for the full control/safety/eval baseline.

---

## 3. Agents as users — what changes

NN/g › **AI Agents as Users** (Sarah Gibbons & Kate Moran, Apr 2026):
- "User" is no longer synonymous with "human". Agents have a goal, encounter an interface, try to accomplish it, and either succeed or fail.
- Three current interaction routes:
  1. **Vision / screenshots** — like humans visually; slow, token-expensive, error-prone, misses dynamic content.
  2. **Accessibility tree** — roles, labels, states, hierarchy; far cheaper and more reliable. *"Interfaces that are well-built for accessibility are already more legible to agents."*
  3. **Direct API access** — bypasses the UI; MCP standardizes agent-to-API interaction.
- **Design for both (near term)** — essentially accessibility fundamentals:
  - Clear, descriptive labels: no icon-only buttons, no "click here", no labels that depend on visual context.
  - Predictable, consistent patterns: navigation, forms, state changes; prevents compounding errors across steps.
  - Structural markup must reflect visual grouping; don't encode information architecture only visually (position, color, columns).
- **Strategic caveat** — agent-friendliness is a product decision, not a universal mandate. Legitimate reasons to resist or gate agents: the visit *is* the product (ad-funded content, browse-driven discovery); intentional friction for legal/safety reasons (trading controls, healthcare/HIPAA); competitively sensitive data; the platform wants to be the agent layer itself. Blocking agents also carries competitive risk. Decide deliberately; don't accidently make agent access brittle or, conversely, wide open.

---

## 4. Making an interface agent-ready

01. **Start with accessibility & semantics** — semantic HTML, native controls, accessible names/roles/states, logical headings/landmarks, tables that are real tables, form labels and error associations. This serves screen readers, voice control, and agents at once (NN/g 2026; WCAG 2.2).
02. **Make state machine-readable** — loading/empty/error/offline/success, disabled vs unavailable, selected, required; reflect in DOM/ARIA/API, not only color or pixels. Surface clear error text with recovery actions.
03. **Stable, addressable flows** — real links with URLs, deep-linkable state, predictable order, no hidden hover-only actions or icon-only toolbars; preserve state on back/refresh.
04. **Structured data & metadata** — Schema.org/JSON-LD for products, events, FAQs, organization; clean headings; sitemaps; stable IDs; machine-readable policies. Microsoft **NLWeb** (Build 2025) shows conversational endpoints built on Schema.org formats.
05. **APIs, MCP, tools** — expose an explicit, permissioned interface for common tasks (read/write separated, scoped tokens, audit logs, rate limits, idempotency). MCP has an official **MCP Apps** extension for interactive UI inside AI clients (2026 docs) — treat it as a surface with the same accessibility/trust rules.
06. **Human-in-the-loop by design** — when an agent acts (booking, checkout, form submission, messaging): explicit confirmation, clear final review, receipts, cancel/undo, no dark patterns; agent payments need mandates and auditability (see protocols §5).
07. **Bot & abuse policy** — publish terms; separate good agent traffic (identified agents, signed agent traffic where supported) from abusive scraping; rate-limit rather than break accessibility; CAPTCHA must have accessible alternatives and not be the only defense.
08. **Test with real agents** — run agent benchmarks/tasks (e.g., WebArena-style tasks, Playwright/computer-use agents) and inspect accessibility tree, network/API, error recovery, and token cost. Complements human usability testing; doesn't replace it.

*Note:* Agent-ready website frameworks exist in early research (e.g., arXiv preprint 2607.12056, 2026) and community checklists; treat them as emerging, not standards. No vendor-neutral, peer-reviewed AX design standard exists yet.

---

## 5. Protocols & standards landscape (as of Dec 2026 — verify live)

| Protocol / standard | What it is | Notes / status |
|---|---|---|
| **MCP** (Model Context Protocol) | Open standard for connecting AI apps/agents to tools, data, workflows | Broad client support; docs at modelcontextprotocol.io; **MCP Apps** extension for interactive UI inside AI clients |
| **A2A** (Agent2Agent) | Agent-to-agent communication/discovery | Google-contributed; Linux Foundation project (Jun 2025); LF reported 150+ organizations (Apr 2026) |
| **ACP** (Agentic Commerce Protocol) | Open standard for agents to complete purchases with merchants | Stripe, OpenAI, Meta (per Stripe docs); powers ChatGPT Instant Checkout (Sep 2025) |
| **AP2** (Agent Payments Protocol) | Payments/mandates for AI agents | Google (Sep 2025); donated to FIDO Alliance (Apr 2026) |
| **NLWeb** | Conversational endpoints for websites using Schema.org | Microsoft open project (Build 2025) |
| **llms.txt** | Proposed `/llms.txt` Markdown file summarizing a site for LLMs | Community proposal (2024), **not an adopted standard**; don't rely on it instead of accessibility/structured data |

Design implication: keep UI, structured data, and API surfaces consistent. A protocol is plumbing — users still need consent, confirmation, receipts, and an escape hatch.

---

## 6. Practical checklist

- [ ] Agent use case justified; autonomy level chosen deliberately; humans keep control of consequential actions.
- [ ] Agent identity/name/icon/attribution set; entry points and returning-user state clear.
- [ ] Plan, scope, permissions, progress, stop/cancel, receipts/audit, undo and human escalation exist.
- [ ] Prompt-injection defenses and least-privilege tool scopes evaluated; secrets never exposed.
- [ ] UI is accessible-first: semantic controls, names/roles/states, headings, labels, error associations — verified with assistive tech.
- [ ] Machine-readable states/errors; stable URLs; structured data where relevant.
- [ ] API/MCP surface documented, scoped, rate-limited, idempotent; UI and API behavior agree.
- [ ] Agent traffic policy explicit; accessible bot defenses; no brittle dark patterns.
- [ ] Agent users/use cases tested (task success, recovery, cost), alongside human testing.
- [ ] Transparency per EU AI Act Art. 50 / applicable law verified on live sources.

---

## 7. Anti-patterns

- Treating every AI feature as an autonomous agent; no scope/limit/settings.
- Icon-only or unlabeled controls as the only path; hover-only actions; state conveyed by color/position alone.
- Blocking agents by breaking accessibility (e.g., replacing semantic controls with canvas/divs) or by CAPTCHA-only walls.
- Silently auto-executing purchases/messages/deletions; no receipt or undo; no kill switch.
- Assuming "agent-ready" means scraping-friendly; ignoring data/business/regulatory constraints.
- Citing llms.txt or a protocol as a substitute for semantics, accessible structure, and an API.

---

## 8. Sources (see `sources.md` for URLs)

- Microsoft Learn — *Design for agents* (updated Jul 2026, preview); Microsoft Design — *UX design for agents* (Apr 2025); Microsoft HAX Toolkit.
- NN/g — *AI Agents as Users* (Gibbons & Moran, Apr 2026); *A Concrete Definition of an AI Agent* (Apr 2026); *AI Agents…* related articles.
- Google — PAIR Guidebook; Cloud *Agentic AI Responsible Use Guidelines* (Dec 2026); *Choose a design pattern for your agentic AI system* (Nov 2026).
- Apple HIG — *Generative AI*; EU AI Act Art. 50 + transparency guidelines (Dec 2026); Smashing Magazine — *Designing for Agentic AI* (Feb 2026).
- Protocol docs: MCP, A2A (Linux Foundation), ACP (Stripe docs), AP2 (Google/FIDO), NLWeb (Microsoft), llms.txt (proposal).
- OpenAI — *Computer-Using Agent / Operator* (Jan 2025); WebArena (arXiv 2307.13854); *Designing Agent-Ready Websites for AI Web Agents* (arXiv 2607.12056, preprint 2026).
