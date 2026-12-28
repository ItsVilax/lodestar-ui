# Content & UX Writing — Working Reference

Sources: Apple HIG › Writing + Apple Style Guide; Material 3 › Content design; Microsoft Writing Style Guide; Google developer documentation style guide; Mailchimp Content Style Guide; GOV.UK content design; Google Fonts Knowledge; Practical Typography. Checked December 2026.

---

## 1. Principles

- **Content is interface.** Labels, buttons, errors, empty states, notifications, and consent are UX — write them with the same care as layout.
- **Clear beats clever.** Useful beats promotional. Concise beats vague. Human beats robotic. Consistent beats varied.
- **Start from the user's moment**: who reads this, on which device, under what stress, and what do they need to do next?
- **Plain language**: common words, short sentences (roughly 15–20 words average), active voice, second person ("you"), present tense, one idea per sentence/paragraph. Critical instructions should be understandable at a lower-secondary reading level.
- **Front-load**: put the most important information first; users scan.
- **Scannable**: short paragraphs (1–3 sentences), descriptive headings, bullets/numbered steps, tables for comparisons, bold lead-ins.
- **Consistent terminology**: one term per concept across UI, help, marketing, and support; keep a termbase/glossary; prefer users' vocabulary.
- **Tone adapts, voice stays constant**: brand voice is stable; tone changes for error, success, sensitive, or legal moments.
- **Empathy, never blame**: no "You entered it wrong"; don't shame users or use dark patterns.
- **Global-ready**: avoid idioms, puns, and cultural references; expect ~30–40% text expansion; write for localization and RTL from day one.

---

## 2. Voice & tone

Define **voice** with 3–4 attributes and "we are / we're not" examples (e.g., *Direct* — we say it plainly; we're not blunt or cold. *Warm* — we're friendly; we're not saccharine or over-familiar).

**Tone matrix (examples; adapt to brand):**

| Moment | Tone | Guidance |
|---|---|---|
| Routine success | Brief, warm, specific | "Invite sent to anna@example.com." — no confetti for trivia. |
| Milestone success | Slightly more celebratory | Proportional to effort; still offer next step. |
| Error / failure | Calm, honest, solution-oriented | No jokes at the user's expense, no exclamation marks, no blame. |
| Sensitive / high-stakes (health, finance, bereavement, security) | Direct, respectful, careful | No humor/marketing; explain what happens next and how to get help. |
| Onboarding / marketing | Benefit-led, inviting, concrete | Show value, not vague superlatives or hype. |
| Consent / legal | Plain, transparent, neutral | No coercion, no double negatives, equal choices. |
| AI interaction | Transparent, helpful, honest about limits | Don't pretend to be human or certain when unsure (see `ai-ux.md`). |

- Pronouns: "you" for the user, "we" for the product/company; avoid "I" unless you have an honest persona; avoid gendered pronouns (use singular *they*); write in the user's language, not internal jargon.
- **Inclusive language**: person-first or identity-first per community preference; avoid ableist metaphors ("blind spot", "crazy", "crippled", "tone-deaf"), slang, idioms; don't assume gender, age, family, ability, income, or location; use diverse names/examples; avoid "normal/abnormal", "suffer from", "victim".
- **No misleading anthropomorphism**: AI/assistants must not claim human feelings, sentience, or certainty they don't have.

---

## 3. UI copy patterns

| Context | Formula | Good example | Avoid |
|---|---|---|---|
| **Primary button** | Verb + object | "Save changes", "Create account", "Send invite" | "Submit", "OK", "Continue" alone when a verb is clearer |
| **Cancel** | Standard label | "Cancel" | Mixing "No", "Close", "Dismiss" for the same role |
| **Destructive button** | Repeat the verb | "Delete project" / "Remove 3 items" | "Yes", "OK", "Remove" (ambiguous) |
| **Confirmation dialog** | Verb + object + consequence | Title: "Delete project?" Body: "This permanently deletes 3 files and 2 sharing links." Buttons: **Delete project** / Cancel | "Are you sure?" / "Yes, I'm sure" |
| **Link** | Describe destination/action | "View invoice", "Read the accessibility statement" | "Click here", "Read more" alone |
| **Field label** | Persistent noun/short phrase | "Work email" | Placeholder as the only label |
| **Placeholder** | Format example, not instructions | "name@example.com" | "Enter your email here" |
| **Helper text** | Why/how, one short sentence | "We'll only use this for receipts." | Long legal paragraphs under every field |
| **Switch/setting label** | Describe ON state positively | "Email notifications" (ON = receive) | "Disable notifications" (double negative) |
| **Error message** | What + why + fix | "That password is too short. Use at least 12 characters." | "Invalid input", "Error 422", "You failed to…" |
| **Empty state (first use)** | Explain + motivate + CTA | "No projects yet. Create a project to organize your work." [New project] | "No data" |
| **No search results** | Restate query + recovery | "No results for 'invoice 2024'. Check the spelling or clear filters." [Clear filters] | Blank screen |
| **Permission priming** | Value + data + choice | "Allow notifications to get alerts when your order ships. You can change this anytime in Settings." [Enable notifications] [Not now] | Immediate system prompt with no context |
| **Success toast** | Specific outcome + next/undo | "Message archived." [Undo] | "Success!" |
| **Loading copy** | Set expectations | "Exporting 128 photos… This usually takes under a minute." | "Please wait" with no context |
| **Onboarding** | Benefit headline + 1–2 sentences + one action | "Track your runs, set goals, and see progress over time." [Start] [Skip] | Feature-list carousel |
| **Tooltip** | One sentence of clarification | "Paste a link to a YouTube or Vimeo video." | Essential-only instructions hidden in tooltip |
| **Notification** | Who/what/why + action, concise | "Your invoice #1042 is due tomorrow. [View invoice]" | Clickbait, vague "Check this out!" |
| **404** | Human explanation + routes out | "We can't find that page. It may have moved or been deleted." [Search] [Home] | Stack trace or dead end |

- **Loading buttons**: keep the label width stable, show progress ("Saving…"), and prevent double submission.
- **Error message examples**:
  - "That password is too short. Use at least 12 characters." *(specific, fix)*
  - "Couldn't save your changes because you're offline. Reconnect and try again — your edits are safe." *(what/why/fix + reassurance)*
  - "We couldn't find an account for name@example.com. Check the spelling or create an account." *(careful with account enumeration/security policy)*
  - "Your bank declined the payment. Try another card or contact your bank." *(actionable)*
- **Success messages**: specific outcome + optional next step or undo; celebrate only meaningful milestones; respect reduced motion.
- **Consent**: equal visual weight for accept/decline; no pre-checked optional consents; explain data use plainly; withdrawing must be as easy as giving.

---

## 4. Writing for accessibility

- **Alt text**: decorative images → empty alt/hidden; informative images → describe meaning/purpose concisely (don't start with "image of"/"picture of" — screen readers announce it); functional images/icon buttons → describe the action; complex charts → short alt + data summary/table/long description.
- **Links**: descriptive out of context; state if a link opens a new tab/window or downloads a file (visually + programmatically).
- **Headings**: descriptive and hierarchical (H1 → H2 → H3, no skipped levels); headings and page titles are navigation for screen readers.
- **Plain language** helps people with cognitive disabilities, non-native speakers, translation, and everyone under stress; expand acronyms on first use; define jargon; avoid double negatives.
- **Errors**: described in text (not color/icon only), linked to the field, with a suggestion; announced via live regions.
- **Media**: accurate captions/subtitles with speaker IDs and sound descriptions; transcripts; audio description for visual-only information.
- **No directional language** ("on the right", "click the button below") — layouts change in responsive, RTL, and screen-reader order. Use control names ("Select Continue").
- **Avoid images of text**; if unavoidable, provide a full text alternative.
- **Labels and instructions** visible and programmatically associated; placeholders are examples, never labels.
- **Readability**: body ≥16 px on web, contrast ≥4.5:1, line length 45–75 characters, left-aligned, no all-caps for long text, avoid long italic passages.
- **Forms**: state requirements before the field; mark required/optional in text; give examples; explain errors next to fields.

---

## 5. Localization & internationalization

- Allow **~30–40% text expansion** (German, Finnish, Russian, Vietnamese and others can run much longer); avoid fixed-width buttons/containers; design for wrapping; test with pseudo-localization.
- **Never concatenate sentence fragments.** Use full sentences with placeholders and ICU MessageFormat for plurals (zero/one/two/few/many/other), gender, selection, and ordinals.
- Give translators **context**: screenshots, notes, character limits, tone; maintain a glossary/termbase; avoid reusing one string for different meanings.
- **RTL**: mirror layout and directional icons; keep numbers/URLs/dates correct; test bidi text and mixed-direction strings.
- **Locale formats**: dates, times (12/24h), time zones, numbers, decimal separators, currency, units, phone/address formats, name order — use `Intl.*` APIs; avoid forcing first/last name fields where inappropriate.
- Avoid idioms, puns, sports/cultural references, abbreviations, and regional metaphors; don't use uppercase transforms for emphasis (varies by language).
- Localize imagery (gestures, currency, maps, holidays, people) and leave room for text; don't bake text into images.
- Plurals: never ship "1 items" — use ICU plural rules; handle gendered grammar where languages require it.
- Legal/privacy links and terms must be localized and current.

---

## 6. Style conventions by platform/system

| System | Capitalization & conventions | Reference |
|---|---|---|
| **Apple** | Choose title case or sentence case per UI element type and apply consistently throughout the app (title case feels formal, sentence case casual). Use Apple product terms and nomenclature correctly; conversational, concise, direct. | [HIG › Writing](https://developer.apple.com/design/human-interface-guidelines/writing), [Apple Style Guide](https://support.apple.com/guide/applestyleguide/welcome/web) |
| **Material 3 / Android** | Sentence case; plain language; active voice; concise; global writing, word choice, notifications, alt text; text resizing/truncation rules. | [M3 Content design](https://m3.material.io/foundations/content-design/overview) |
| **Microsoft / Windows** | Sentence case; plain, direct, conversational; active voice; "you"; front-load the point; no jargon; consistent terminology. | [Microsoft Writing Style Guide](https://learn.microsoft.com/en-us/style-guide/welcome/) |
| **Google developer docs** | Sentence case for headings/titles; second person; active voice; consistent code font/term formatting; front-load answers. | [Google developer documentation style guide](https://developers.google.com/style) |
| **Mailchimp** | Friendly, human voice; style guide covers grammar, web style, accessibility, plain language. | [Mailchimp Content Style Guide](https://styleguide.mailchimp.com/) |
| **GOV.UK** | Plain English, user-first, active voice, short sentences, "you"; no jargon; accessible content; A–Z style guide. | [GOV.UK content design](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/) |

**Rule**: when building native UI for a platform, follow that platform's style for system surfaces; use brand voice for product-specific content without breaking platform conventions. Pick one capitalization style per element type and never mix randomly.

---

## 7. Content design process

- **Audit & inventory** existing copy; find duplication, inconsistency, jargon, dark patterns.
- **Model content** alongside flows: what does the user need to know, decide, and do at each step? Write real copy in designs — no lorem ipsum.
- **Componentize** copy patterns (CTA, error, empty state, permission, confirmation, success) in the design system with variables/limits.
- **Test content**: comprehension tests, cloze tests, 5-second tests, preference tests, readability checks; watch real users read and act; measure task success, not just preference.
- **Maintain** a termbase/glossary, voice-and-tone guide, and localization notes; review copy with legal/localization/accessibility early, not at the end.
- **AI copy** needs extra care: disclose limits, explain data use, offer the same human-help routes (see `ai-ux.md`).

---

## 8. Common mistakes

- "Oops! Something went wrong." → say what happened and what to do next.
- "Please enter a valid value." → name the field and the required format.
- "Are you sure? Yes / No" → use an explicit verb ("Delete project").
- "Click here" → descriptive link text.
- Placeholder-only labels → persistent visible labels.
- Vague "Invalid credentials" with no path forward → secure but helpful guidance.
- Marketing tone inside errors/consent → plain, neutral language.
- Cute/jokey errors in high-stakes moments → calm, respectful tone.
- Inconsistent terms (Sign in / Log in / Sign on) → one term everywhere.
- ALL CAPS, multiple exclamation marks, "!!!" → sentence case, restrained punctuation.
- Over-celebrating routine actions (confetti for saving) → proportional feedback.
- Jargon/acronyms without explanation → plain language; expand on first use.
- Double-negative settings ("Don't hide notifications") → positive state labels.
- Relative-only times ("in 2 hours", "today") → include absolute time/date where useful.
- Vague "Continue" for consequential actions → label the actual consequence.
- Unnecessary "Please" in every sentence → polite but direct; "Please" when it adds warmth, not as filler.
- Anthropomorphizing AI ("I missed you!", "I feel…") → transparent, honest assistant voice.

---

## 9. Content QA checklist

- [ ] Copy is specific, human, action-oriented; no lorem ipsum or placeholder strings.
- [ ] Buttons use verb + object; destructive verb repeated in confirmation; no vague Yes/No.
- [ ] Labels persistent; placeholders are examples, not labels.
- [ ] Errors state what/why/fix, blame-free, adjacent and programmatically associated; no raw codes alone.
- [ ] Empty states explain + CTA; no dead ends; no-results state offers recovery.
- [ ] Success/status messages are specific and proportionate; undo offered where relevant.
- [ ] Voice consistent; tone fits context (error/sensitive/success/legal/onboarding).
- [ ] Terminology consistent (termbase); platform capitalization conventions followed.
- [ ] Links descriptive; heading hierarchy logical; no directional wording; alt text/captions/transcripts complete.
- [ ] Global-ready: no idioms/concatenation, ICU plurals, 30–40% expansion room, locale formats, RTL-safe, images localizable.
- [ ] Plain language: short sentences, common words, acronyms expanded, appropriate reading level.
- [ ] Consent/permission copy explains value and data use; equal choices; no dark patterns.
- [ ] AI copy is transparent about capabilities, limits, and data use (see `ai-ux.md`).
