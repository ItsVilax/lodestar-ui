# Identity, Security, Privacy & Trust & Safety UX — Working Reference

Sign-in/accounts, passkeys, consent/privacy, safety-by-design, age assurance and moderation/reporting UX. Grounded in NIST SP 800-63B-4, FIDO Alliance passkey UX guidance, RFC 9700, ICO Children's Code, Ofcom Online Safety work, eSafety Commissioner Safety by Design and TSPA curriculum; gaps marked *Synthesis* are authored recommendations. Checked **December 2026**. Companion files: `ai-ux.md` §9, `interaction-patterns.md` §11, `accessibility.md` §5.

---

## 1. Authentication & account access

### Passkeys / phishing-resistant sign-in
- **FIDO Alliance UX Guidelines for Passkey Creation and Sign-ins** (2023, third UX compendium; updated design guidelines 2024) and **passkeycentral.org/design-guidelines** are the primary UX reference.
- Practical rules (from FIDO guidance + platform docs):
  - Offer passkeys as a first-class option, not buried; explain benefit in plain language ("Sign in with your face, fingerprint, or screen lock").
  - Support creation at natural moments (after first successful sign-in, in account settings) and multiple devices/synced providers; handle lost-device/recovery flows without lockout.
  - Clear account recovery fallback; never silently downgrade to weak methods.
  - Conditional/autofill UI (platform) + explicit "Sign in with passkey" button; explain cross-device QR flows.
- **NIST SP 800-63B-4** (final Jul 2025) — federal digital identity guidance: favor phishing-resistant authenticators, allow password managers/paste, avoid arbitrary composition rules and periodic rotation, check passwords against breach data, rate-limit/throttle attempts, offer safe recovery. (Exact requirements vary by AAL; check live text.)
- **RFC 9700 — OAuth 2.0 Security Best Current Practice** (Jan 2025): current OAuth security baseline (PKCE, redirect handling, token handling, etc.). For third-party sign-in/consent screens follow it; don't invent flows.
- **WebAuthn** (W3C) is the web API underpinning passkeys; reference MDN/web.dev for implementation behavior.
- **Session & device management**: list devices/sessions, last active location/time, revoke remote sessions; notify on new sign-in; step-up re-auth for sensitive actions; clear sign-out everywhere.
- **Recovery**: don't ask for more data than needed; backup codes/passkeys/email recovery; explain tradeoffs; protect against account enumeration (generic error copy: "If an account exists, we sent…").
- **Auth UX**: visible password requirements before typing; show/hide toggle; paste allowed; error guidance specific; don't use security questions/KBA; don't block disposable emails purely for heuristics; don't make users re-enter data (WCAG 3.3.7/3.3.8).
- **Account deletion**: findable in settings, explain effect/grace period, confirm, offer data export; no obstruction.

---

## 2. Privacy, consent & permissions

- Ask for permissions **in context**, after a clear pre-explanation of value and data use; handle denial with a working fallback and path to Settings (see `interaction-patterns.md` §11).
- **Consent UI**: equal visual weight for accept/reject; no pre-ticked boxes; granular where practical; easy withdrawal; no cookie walls where prohibited; record consent; don't use dark patterns (EDPB/FTC positions; verify local law).
- **Data minimization**: collect only needed fields; explain why; allow skip where possible; avoid dark-pattern "optional" fields.
- **Transparency**: privacy notice in plain language; just-in-time notices near sensitive data; clear retention/deletion; export/download.
- **Payment/identity sensitive flows**: strong confirmation, no data in URLs/logs, mask card/ID numbers, avoid screenshot/screen-share exposure.
- **Security UI**: scam/phishing warnings with clear safe action; never ask for passwords/OTP via email/phone; anti-fraud messages specific.

---

## 3. Trust & Safety: design safety in from the start

**eSafety Commissioner (Australia) — Safety by Design** (since 2018 consultation; page updated 2021): three principles —
1. **Service provider responsibility** — embed safety in leadership, culture, product design.
2. **User empowerment and autonomy** — give users control and easy-to-use safety tools.
3. **Transparency and accountability** — clear rules, reporting, consequences.

Six foundations help embed safety in culture, policies, product features and design. **Young people's vision** (from eSafety consultation): user control over safety; clear rules that are easy to read and visible; safety tools to **report and block both people and content**; sanctions/consequences for rule violations; scanning/filtering for inappropriate content.

**Regulatory anchors to check live:**
- **UK ICO Children's Code** (Age Appropriate Design Code, 2020; 15 flexible standards): best interests of the child, data protection by default, transparency, detrimental use of data, data minimization, limits on profiling, geolocation, parental controls, age assurance, etc.
- **UK Online Safety Act / Ofcom**: age assurance duties (2024) and **Ofcom Use of Age Assurance Report 2026** (Jul 2026) assessing how sites/apps check age; user reporting/blocking expectations for regulated services. Ofcom also published **User empowerment and content control tools** research (Jul 2025) testing how design affects people's choices.
- **TSPA (Trust & Safety Professional Association) curriculum** — Content Moderation and Operations, **User Appeals**, Quality Assurance: appeals serve fairness/transparency/error correction; moderation needs process, tooling and metrics.

**Design patterns (*Synthesis* anchored in eSafety/TSPA/Ofcom):**
- **Report flow**: reachable where content appears; low-friction (≤3 steps); preselect context (item/user); clear categories in plain words with examples; optional detail; confirm submission + expectation of next steps; store evidence; allow anonymous/safety concern paths; never notify the reported user.
- **Block/mute/restrict**: distinguish clearly — mute (hide, no notification), block (both directions, explain consequences), restrict (limit interactions). Make reversal discoverable.
- **Appeals & status**: acknowledge receipt; give decision + reason + policy reference; offer appeal with a different reviewer where feasible; communicate outcomes; measure reversal rates and response times.
- **Moderation notices**: specific, non-judgmental, actionable; link to policy; don't shame or leak reporter identity; provide human escalation for safety-critical cases.
- **Age assurance / minors**: age-appropriate defaults; high-privacy age checks (proportional, minimize data, no retention beyond purpose); age-gate design doesn't trick minors; default-safe settings; parental controls where required.
- **Crisis/self-harm/emergency**: localized helplines, clear escalation, no graphic detail; don't auto-share user info; test partner assets are current.
- **Safety admin tooling**: moderator wellbeing (content warnings, blurbs, rotation), audit logs, consistent enforcement, no engagement incentives for harmful content.

**Known gap:** apart from platform policies and regulator guidance, there is little vendor-neutral UX guidance for consumer report/block/appeal flows; the checklist below is therefore partly authored. Validate with affected users and safety experts.

---

## 4. Checklist

- [ ] Passkeys offered and explained; recovery/lost-device paths work; password managers/paste allowed; no arbitrary password composition rules; throttling/breach checks.
- [ ] OAuth/third-party sign-in follows RFC 9700; consent screen shows scope/data clearly.
- [ ] Sessions/devices visible & revocable; new sign-in notice; re-auth for sensitive actions.
- [ ] Account deletion/data export findable, explained, confirmed; no obstruction.
- [ ] Permissions in context with value explanation; denial fallback; consent equal-weight, granular, withdrawable.
- [ ] Safety by Design: provider responsibility, user empowerment, transparency/accountability addressed in product decisions.
- [ ] Report/block/mute/appeal flows reachable, low-friction, specific, status-communicating; consequences explained; no reporter exposure.
- [ ] Minors: age-appropriate defaults, compliant age assurance with data minimization, parental tools where required.
- [ ] Crisis resources localized/current; escalation path; moderator tooling supports wellbeing and auditability.
- [ ] Fraud/scam warnings specific and actionable; sensitive data masked; privacy notice plain-language.
- [ ] Legal claims linked to primary text with jurisdiction/date; confirm with counsel.

---

## 5. Sources (URLs in `sources.md`)

- NIST SP 800-63B-4 (Jul 2025); FIDO Alliance UX Guidelines for Passkey Creation and Sign-ins (2023) + passkeycentral.org design guidelines; W3C WebAuthn; RFC 9700 OAuth 2.0 Security BCP (Jan 2025); OWASP Cheat Sheets.
- eSafety Commissioner — *Safety by Design*; ICO — *Age Appropriate Design Code* (Children's Code); Ofcom — *Age assurance* + *Use of Age Assurance Report 2026* + *User empowerment and content control tools* (Jul 2025); TSPA — *Content Moderation and Operations / User Appeals*.
- NN/g — permission requests (2019), informed consent (2022); see `interaction-patterns.md` §11.
