# Notifications & Cross-Channel Messaging — Working Reference

Push, SMS, email and in-app notifications: channel choice, content, permissions, interruption, preferences. Grounded in Apple HIG, Material 3/Android guidance, NN/g diary research on transactional notifications and unsubscribe research, and CHI interruptibility research. Checked **December 2026**. Companion files: `interaction-patterns.md` §10, `content-ux-writing.md`, `commerce-and-subscriptions.md`.

---

## 1. Pick the channel by user expectation

From NN/g › **Transactional Notifications: Their Characteristics and When to Use Them** (Feifei Liu, Nov 2022; longitudinal diary studies, respondents from four countries):

| Channel | Users expect / best for | Avoid |
|---|---|---|
| **SMS** | Crucial, time-sensitive info; details to reference later (pickup codes, delivery time/address); order cancellations/status changes; requests needing quick response (transaction confirmation, 2FA). More durable than push, longer than push, works when app absent/uninstalled, more reliable on poor data. | Marketing/promotional content; high frequency (feels invasive; phone number is personal). |
| **Push** | Non-urgent status changes, suggestions to return to the app (shipping update, items in cart), linking to an in-app destination. | Urgent-only information; anything users must keep for later (easy to clear by accident; depends on app installed + notifications enabled + connectivity). |
| **Email** | Detailed receipts, policies, summaries, information needing formatting/links; less urgent details. | Expecting immediate reading; using email for urgent verification when SMS/push is expected. |
| **In-app** | Contextual status, inbox/history, digests, things users can act on while present. | Using in-app only for critical time-sensitive alerts the user won't see. |

- **Transactional ≠ marketing**: transactional messages relate to existing orders or customer–company relations; marketing persuades/engages. Keep preferences and legal consent separate.
- **Cultural context matters**: study participants in China used SMS/WeChat-style channels for business communication; participants in Western countries relied on email for account relations. Localize channel strategy.
- **Respect urgency**: participants forgave a 30-minute delay for automated customer-service replies, but were annoyed when delivery SMS arrived 30 minutes after delivery.

---

## 2. Content that works

- **Headline/subject states the purpose** — not the brand name repeated (the app name is already shown). Good: "Rate your trip", "Refund issued", "Some items delivered". Bad: brand name as headline, generic "Update".
- **Front-load key facts** — people scan the first few words; push length is tightly limited (roughly 50–240 characters depending on platform), SMS has little formatting.
- **Include enough to act without hunting**: order/item context, status change, amount, expected date, next step/link. Zara-style "order #123" without items or ETA frustrated users; pickup SMS without contents made a participant walk to the wrong order.
- **Concise but complete** — short sentences, plain language, one clear action; deep-link to the exact in-app screen (or relevant web page) where possible.
- **Localize** dates, currency, addresses, names; don't truncate essential details; preview on lock screen (privacy-aware defaults).
- **Quiet by design**: only send when the user benefits; avoid frequent "engagement" nudges; batch non-urgent updates into digests; honor quiet hours/user timezone where supported.

---

## 3. Platform specifics

- **Apple HIG**: Notifications + Managing notifications — get permission with context; support Focus/summary behavior; use notification categories/actions sparingly; critical alerts require special entitlement; respect Settings; don't use notifications for marketing without clear opt-in; provide in-app controls.
- **Android / Material 3**: notification channels with user-visible importance; channel names/descriptions meaningful; group related notifications; let users adjust per channel; use MessagingStyle/BigText/actions appropriately; respect Do Not Disturb; don't abuse full-screen intents; runtime `POST_NOTIFICATIONS` permission (Android 13+) asked in context with rationale.
- **Windows/Fluent**: toast notifications are for timely info; respect Focus Assist/notification settings; keep actions minimal; include app identity.
- **Web push**: browser permission prompt only after user intent; explain value first; provide settings/preferences page; respect expired subscriptions.

---

## 4. Permission requests (pre-prompt priming)

- Ask **at the moment of value**, not on first launch; explain in one line what the user will get and how often (NN/g › *3 Design Considerations for Effective Mobile-App Permission Requests*, 2019; *Designing Effective App Permission Requests* video).
- Prefer contextual in-app prompt → system prompt; if denied, keep the feature usable with fallback and a path to Settings; never nag repeatedly.
- Track opt-in, delivery, open, disable rates per channel; a high disable rate means over-notifying.

---

## 5. Interruption & receptivity

- **CHI 2016 — My Phone and Me: Understanding People's Receptivity to Mobile Notifications** (Mehrotra et al.): receptivity to notifications depends on context (cognitive load, physical activity, location, mood/history); one-size timing fails. Design for timing/context where feasible (batching, delivery windows), don't optimize purely for opens.
- **NN/g 2022**: too many notifications annoy users, who then disable *all* communication from the organization. Consider severity tiers: 2FA/security > order/delivery > reminders > promotional.

---

## 6. Preferences, opt-out & lifecycle

- **Per-channel and per-category controls**, easy to find in-app, remembered; separate marketing vs transactional; SMS "STOP" support where required; email unsubscribe.
- **Unsubscribe experience** (NN/g › *Top 10 Design Mistakes in the Unsubscribe Experience*, Kim Flaherty, 2018; 16 participants):
  - Links must be **visible, labeled "Unsubscribe", clickable/tappable**, mobile-optimized footers; one click ideal.
  - Don't require login or personal info; don't gate opt-out behind feedback (ask optional feedback after); no confusing checkbox logic; avoid long preference pages — put **"Unsubscribe from all"** prominently at top.
  - No snarky/guilt-trip copy, no prioritized "stay subscribed" buttons, no pre-selected stay options, no resubscribe push.
  - Confirm on-site; don't send an extra confirmation email for unsubscribing.
  - Process immediately or state exact delay (participants found 36+ hours problematic); longer delays read as broken promises.
- **Re-engagement**: win-back only after opt-out is complete and with permission; never auto-resubscribe; notification analytics guardrails (frequency caps, quiet hours, suppression after disables).
- **Transactional email** (NN/g transactional email research): clear subject, concise scannable details, enough info to act, mobile-friendly, plain reply/contact path.

---

---

## 7. Email & newsletter UX / visual craft

Grounded in NN/g newsletter/email research (*Newsletters*; *Visual Newsletters*; *Mobile Email Newsletters*; *Email Subject Lines*; *Transactional and Confirmation Email*; *State of Transactional Email*) and the Mailchimp content style guide; technical email-client behavior marked *Synthesis* from these and WCAG.

### 7.1 Structure & content
- **From name + subject + preheader** carry the purpose and key fact; front-load the point; don't repeat the brand name as the only headline; keep subject honest to the body (NN/g › *Email Subject Lines*).
- **Scannable hierarchy:** one primary message/goal per email, clear H1/headline, short sections, one clear CTA; consistent header/footer with real sender identity, physical address/legal links where required, unsubscribe/preferences.
- **Transactional vs marketing:** transactional emails (receipts, confirmations, security) contain exact details (order/item/amount/date/next step) and minimal promotion; marketing/newsletters need explicit consent, frequency expectations, and clear opt-out (`commerce-and-subscriptions.md`; `notifications-and-messaging.md` §1/§6).
- **Inbox & mobile:** show the key fact in the first screen; use short paragraphs, descriptive link text, alt text; test at 320–390 px; one-column layout; tap targets comfortable; don't rely on hover.
- **Dark mode & imagery:** test images/logos/backgrounds in light/dark; provide alt text; avoid image-only emails (text lost when images blocked); don't bake essential copy into images; optimize image weight (NN/g › *Visual Newsletters*; *Mobile Email Newsletters*; *Synthesis* on client rendering).

### 7.2 HTML/rendering constraints (*Synthesis*)
- Email clients vary widely in CSS support: use robust, widely supported patterns (fluid single-column, max-width container, inline or embedded CSS where clients allow, web-safe fallback fonts, table-based layout for legacy Outlook where needed); avoid JS, video-only content, and fragile CSS dependencies.
- Set `lang`/`dir`, semantic headings, `role="presentation"` on layout tables where supported, explicit image dimensions, high-contrast text, ≥16 px body type, underlined links; provide a plain-text alternative and view-in-browser link.
- Support **List-Unsubscribe**/one-click where mailbox providers support it and the legal/organizational policy allows; preferences/unsubscribe visible, one click, no login wall, no shaming, processed immediately or stated delay (NN/g › *Top 10 Design Mistakes in the Unsubscribe Experience*; `SKILL.md` §7; `commerce-and-subscriptions.md`).
- Test in real mailbox clients (web + mobile) and with screen readers; test images off, dark mode, long translations/RTL, and small screens; measure delivery/open/click/unsubscribe/complaint — not opens alone (open rates unreliable; NN/g/industry).
- Avoid preheader duplication, giant hero-only emails, fake urgency/countdowns, hidden ads, misleading subject lines, and dark-pattern opt-out (NN/g email/unsubscribe research; `interaction-patterns.md` §15).

---

## 8. Checklist

- [ ] Channel chosen deliberately per message type/urgency; transactional vs marketing separated; local/cultural expectations considered.
- [ ] Headline states purpose; key facts front-loaded; deep link to the exact destination; plain language; no truncation of essentials.
- [ ] Permission prompted in context with value explanation; denial fallback; no nagging.
- [ ] Platform rules followed (iOS categories/Focus, Android channels/importance, Windows toasts, web push).
- [ ] Frequency caps, quiet hours, digesting; high-severity alerts reserved for truly urgent/security events.
- [ ] Preferences per channel/category in-app; SMS STOP; easy unsubscribe (visible, one-click, no login, no shaming, immediate).
- [ ] Email: sender/subject/preheader clear, one goal/CTA, real identity, responsive single-column, alt text + text alternative, dark-mode/client/screen-reader tested, unsubscribe/preferences compliant, no image-only or dark-pattern design.
- [ ] Delivery/opt-in/disable metrics monitored; copy tested for comprehension and truncation.
- [ ] Accessibility: notifications announced when appropriate; sound/vibration respect settings; visual alternatives; no meaning by sound/color only.

---

## 9. Sources (URLs in `sources.md` + `sources-extensions.md`)

- NN/g — *Transactional Notifications* (Feifei Liu, 2022); *Top 10 Design Mistakes in the Unsubscribe Experience* (Kim Flaherty, 2018); *3 Design Considerations for Effective Mobile-App Permission Requests* (2019); *Designing Effective App Permission Requests* video; *Newsletters*; *Visual Newsletters*; *Mobile Email Newsletters*; *Email Subject Lines*; *Transactional and Confirmation Email*; *State of Transactional Email*.
- Apple HIG — *Notifications*, *Managing notifications*; Material 3 — *Content design: Notifications*; Android Developers — *Notifications* guide; Mailchimp Content Style Guide.
- CHI 2016 — *My Phone and Me: Understanding People's Receptivity to Mobile Notifications* (Mehrotra et al.); WCAG 2.2 (1.1.1, 1.4.3/1.4.4, 1.3.1, 2.4.4, 3.2.2).
