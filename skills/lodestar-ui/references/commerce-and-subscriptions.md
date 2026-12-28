# Commerce, Payments & Subscriptions - Working Reference

> Scope: cart, checkout, payments, subscriptions, dark patterns. For homepage/category/product listing/product detail/on-site search/product discovery see `ecommerce-product-discovery.md` (Baymard + NN/g).

Cart/checkout, payment methods, subscription lifecycle, cancellation and dark-pattern avoidance. Grounded in Baymard Institute checkout research, the FTC dark-patterns report, BEUC/OECD consumer research, NN/g unsubscribe research, Apple Pay HIG and Stripe documentation; items marked *Synthesis* are authored recommendations. Checked **December 2026**. Companion files: `interaction-patterns.md`, `content-ux-writing.md`, `agentic-and-agent-facing.md`.

---

## 1. Cart & checkout (evidence base)

- **Baymard Institute** runs large-scale cart & checkout usability benchmarking (latest research page updated Jul 2025). Their benchmark reports that **59% of leading sites have mediocre or worse checkout UX** (Baymard research page), and identifies cart/checkout issues as a major cause of abandonment.
- Common failure themes Baymard documents: hidden costs late, forced account creation, unclear form fields/errors, missing or confusing payment options, poor mobile checkout, weak order review.

### Checkout rules (grounded + synthesis)
- **Show total cost early** — product, shipping, taxes/fees as soon as calculable; no surprise fees at the final step (also an FTC "sneaking" dark pattern risk).
- **Guest checkout first**; account creation optional after purchase. Don't block progress with a login wall.
- **Linear, single-column flow** on mobile; clear steps/progress; back preserves input; no dead ends.
- **Persistent labels** above fields (not placeholder-only); correct `type`/`inputmode`/`autocomplete` tokens; address autofill; wallet options (Apple Pay/Google Pay) near the top when supported.
- **Errors**: inline next to field + summary at top; explain how to fix; focus first invalid; never clear the cart/form on error.
- **Review & confirm**: items, quantities, total, delivery estimate/address, payment method; explicit "Place order" verb; prevent double submission; show confirmation/receipt with order number.
- **Preserve cart** across sessions/devices (Baymard participants complained when items disappeared during checkout — also cited in the NN/g raw-data study); show stock/price changes transparently.
- **Trust**: security/privacy links near payment; clear return/refund/cancellation terms before purchase; real contact/support path.
- **Accessibility**: WCAG 2.2 AA; 24×24 minimum targets (44–48 recommended), keyboard/passkeys/password managers, autofill, error announcements; 3.3.4 (reversible/confirmed/checked submissions) applies to financial data.
- **Mobile**: numeric keyboards via inputmode, camera card scanning supported, sticky order summary unobtrusive, thumb-reachable primary action.

---

## 2. Payment methods & wallets

- **Apple Pay HIG**: follow button/logo rules, include required privacy statement on websites, show Apple Pay as an option where available, don't wrap the button in other controls. Check live HIG › Apple Pay for exact mark/sizing rules.
- **Stripe docs** cover 3-D Secure/SCA, Payment Intents, wallets, retry/authentication states; design the extra authentication step as a clear, announced, cancellable flow — never a silent modal.
- **Payment Request API / wallets** can reduce form friction; still provide a normal fallback path.
- **Card forms**: proper `autocomplete="cc-number|cc-exp|cc-csc|cc-name"`, card-type detection, formatting, paste allowed, no blocking of password managers.
- **Alternative methods**: bank transfers, BNPL, local wallets — show total cost and fees transparently; don't preselect harmful options.
- **Failures**: decline vs network vs authentication failure explained with next steps; retry safe (idempotency); cart/state intact; don't blame the user.
- *Agentic commerce*: ACP (Stripe/OpenAI/Meta) and AP2 (Google → FIDO) define agent-initiated purchases. Whatever the protocol, checkout must surface explicit user confirmation, receipts, and human override — see `agentic-and-agent-facing.md` §5.

---

## 3. Subscriptions & recurring billing

- **Before subscribing**: show price per period in the same currency and period you charge (monthly/weekly/yearly; avoid misleading "per month" when billed annually), renewal date, total first payment, trial length + what happens after, cancellation policy in plain language.
- **Consent**: explicit, unbundled opt-in; no pre-checked upsells; marketing consent separate from purchase.
- **During**: remind before renewal where required/appropriate; usage/history/upcoming charge and next renewal date visible in account; invoices downloadable.
- **Cancellation**: at least as easy as sign-up (FTC and consumer law push toward click-to-cancel; EU/BEUC also target subscription traps). No forced phone calls, chat-only retention, login walls, or maze. Offer pause/downgrade only as optional alternatives, never as obstruction. Ask feedback **after** cancellation, optional.
- **After**: confirm effective date and what remains available; invoice/refund clarity; don't silently keep access or silently end it early; handle failed payments (dunning) with clear retries and grace periods.

---

## 4. Dark patterns — regulator and consumer-law baseline

- **FTC — Bringing Dark Patterns to Light** (Sep 2022) catalogues deceptive design harms: hidden or misrepresented costs, recurring billing traps, difficult cancellation, confirmshaming, false urgency/countdowns, fake scarcity, disguised ads, trick questions, obstruction, sneaking. Not just unethical — enforcement risk (FTC Act §5, ROSCA, state consumer laws; verify current rules live).
- **BEUC — "Dark Patterns" and the EU Consumer Law** (Feb 2022), **OECD Digital Economy Papers — Dark Commercial Patterns** (2022): regulatory analysis; note EU DSA/consumer authorities and UK CMA consumers enforcement (e.g., subscription-traps work; check current legal status before citing specifics).
- **NN/g — Top 10 Design Mistakes in the Unsubscribe Experience** (Kim Flaherty, 2018; 16 participants ages 19–46, email research):
  1. Mobile-unfriendly email footers; 2. hidden/unrecognizable unsubscribe links (should be labeled **Unsubscribe**, visible, clickable); 3. preference pages with too many checkboxes/steps; 4. confusing checkbox logic; 5. requiring login or personal info; 6. feedback requests gating opt-out; 7. snarky/guilt-inducing copy; 8. pushing resubscribe/prioritized "stay" buttons; 9. sending an extra confirmation email; 10. delayed removal (users expect immediate; study participants tolerated ~36 hours at most; >36 h problematic).
  - Ideal: one click → clear on-site confirmation, polite tone, optional post-hoc feedback.
- **Practical red flags to reject immediately**: hidden fees revealed at final step; false "only 2 left" timers; "No, I don't want to save money" decline buttons; pre-checked add-ons; obstruction of cancel/delete; confusing double negatives; "are you sure you want to lose..." shaming.

---

## 5. Subscription & email preference design (synthesis)

- Preference center: clear current subscription state, frequency options grouped, "unsubscribe from all" at top, per-channel controls (email/push/SMS), no login required from email link (show the address being unsubscribed).
- Distinguish **transactional** messages (always allowed while account exists unless legal constraints) from **marketing** (separately opt-in, easy opt-out).
- Cancel flow: show what is lost, effective date, final bill/refund, export/download data; single primary "Cancel subscription" action with secondary "Keep subscription"; plain confirmation.
- Win-back only after cancellation completes, opt-in; never auto-resubscribe; no retention dark patterns.

---

## 6. Checklist

- [ ] Total cost visible early; no surprise fees; guest checkout available; cart preserved across errors/steps.
- [ ] Single-column mobile flow, persistent labels, autofill tokens, wallet buttons per HIG, password managers/passkeys work.
- [ ] Errors inline + summary, focus first invalid, data preserved; double-submit prevented; confirmation clear.
- [ ] Payment failure/auth steps explained, cancellable, retry-safe.
- [ ] Subscription pricing, billing period, renewal, trial terms, cancellation policy clear before purchase; explicit unbundled consent.
- [ ] Cancel/unsubscribe as easy as sign-up; visible label, no login wall, no feedback gate, no shaming, no forced retry flow; optional feedback after.
- [ ] Removal effective immediately or clear timeline; per-channel opt-outs; no extra confirmation email.
- [ ] No known dark patterns (FTC/BEUC/OECD categories); accessibility verified; localization for currency/date/tax formats.
- [ ] If agent-initiated purchase exists: explicit confirmation, receipts, override/cancel, audit trail.

---

## 7. Sources (URLs in `sources.md`)

- Baymard Institute — *Cart & Checkout UX Research* (updated 2025); *Dark Patterns in UX* (2026).
- FTC — *Bringing Dark Patterns to Light* (Sep 2022); BEUC (Feb 2022); OECD *Dark Commercial Patterns* (2022).
- NN/g — *Top 10 Design Mistakes in the Unsubscribe Experience* (2018); *Transactional Notifications* (2022).
- Apple HIG — *Apple Pay*; Stripe Docs — payments/3-D Secure; W3C Payment Request API.
- Agentic commerce protocols: ACP (Stripe), AP2 (Google/FIDO) — see `agentic-and-agent-facing.md`.
