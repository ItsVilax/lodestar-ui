# Global Design, i18n, Input & Forms — Working Reference

Internationalization, RTL/bidi, text expansion, locale formats, and deep input/form behavior. Grounded in W3C Internationalization guidance, Unicode UAX #9/UAX #29, CLDR/ICU, Apple HIG Right to left, GOV.UK Design System patterns and WHATWG HTML autofill/input specs; synthesis marked where noted. Checked **December 2026**. Companion files: `web.md` §2, `content-ux-writing.md`, `accessibility.md` §5, `interaction-patterns.md` §3.

---

## 1. Internationalization foundations

- **Text expansion**: translated UI text commonly grows or shrinks by ~30–40% (see `visual-design.md` §3). Don't fix widths/heights around English; let buttons/cards/chips grow or wrap; test with a pseudo-locale and the longest real locales (e.g., German, Finnish, Russian, Vietnamese).
- **Locale formats via platform APIs**: use `Intl.*` (web/Intl), CLDR data, Android `LocaleList`/`NumberFormat`/`DateFormat`, Apple `Locale`/`FormatStyle`. Never hand-format dates, numbers, currency, measurement units, or lists.
- **Pluralization & gender**: use ICU MessageFormat / plural categories (zero/one/two/few/many/other); never build grammar by concatenating fragments; allow word order differences; handle gendered/declined languages in copy templates.
- **Names & addresses**: don't assume given/family split or Latin letters; allow single name fields; use locale-specific address formats (address libraries), phone formatting via libphonenumber, flexible postal validation; preserve unicode and long names.
- **Fonts & scripts**: choose fonts with full coverage (Latin/Cyrillic/Greek/CJK/Arabic/Devanagari etc.); robust fallback stacks; line-height comfortable for CJK; avoid all-caps for scripts where it doesn't apply; test font loading + missing glyphs (tofu).
- **Icons, colors, gestures, imagery**: avoid culture-specific metaphors; colors carry different meanings; reading direction changes "forward/back"; test gestures that conflict with system navigation.
- **Content**: translate real copy, not just strings; localize tone, humor, legal terms, examples, formats; keep glossary/termbase; allow translators context and length constraints; don't concatenate UI labels and data.
- **Testing**: pseudo-localization (expansion + accented chars + RTL simulation), real-locale QA, screenshots per locale, automated checks for hard-coded strings and missing format APIs.

---

## 2. RTL & bidirectional text

- **Set direction explicitly**: HTML `dir="rtl"` on root/document and `dir="auto"` for user-generated content; use CSS logical properties (`margin-inline-start`, `inset-inline-start`, `padding-inline`) instead of left/right.
- **Mirror the layout**: navigation, progress, back arrows, icons of direction (arrows, chevrons), checkmarks placement? — mirror directional icons and layout flow; **do not mirror**: logos, clocks, media play/forward controls, numbers, maps, brand marks; SF Symbols/Apple system components mirror automatically where appropriate (Apple HIG › Right to left).
- **Bidi text**: mixed-direction strings (Latin brand inside Arabic sentence, phone numbers, URLs) need isolation: HTML `<bdi>`, `unicode-bidi: isolate`, or directional isolates (Unicode UAX #9); avoid plain concatenation; test bidirectional punctuation and numbers.
- **Numbers, dates, currencies**: keep locale formats; in RTL, digits usually stay LTR within RTL text; check tables/forms alignment.
- **Inputs**: text fields inherit direction; user-generated content should follow first strong character (`dir="auto"`); placeholders/examples may need locale-specific hints.
- **Platform docs**: Apple HIG › Right to left (auto-flipping, custom views, images, glyph mirroring); Material/Android RTL support; W3C *Structural markup and right-to-left text in HTML*.
- **Checklist**: mirrored directional assets; logical CSS; `dir`/`lang` set; bidi isolation; charts/tables/forms; icons; keyboard shortcuts unaffected; QA in Arabic/Hebrew with mixed Latin content.

---

## 3. Forms & input — deeper rules

### Field design
- **Persistent labels above fields** (never placeholder-only); optional/required indicated in text; instructions/format examples before input; field width matches expected content.
- **Correct input hints**: `type`, `inputmode`, `autocomplete` (WHATWG autofill tokens: `given-name`, `family-name`, `email`, `tel`, `street-address`, `postal-code`, `cc-number`, `cc-exp`, `cc-csc`, `one-time-code`, `new-password`, `current-password`, `username`, etc.), `enterkeyhint`, `spellcheck`, `autocapitalize`. This drives mobile keyboards, autofill, password managers, and helps agents/AT.
- **Autofill & paste**: never block paste; test password managers/passkeys/OTP autofill; support scanning cards where useful; OTP single input with `one-time-code` autofill.
- **IME composition** (CJK, etc.): don't re-render/replace input value on every keystroke while composition is active (`compositionstart`/`compositionend`); don't format/digit-group as users type in a way that breaks cursor.
- **Input masking**: keep characters, allow editing/paste, show format example; don't auto-insert spaces that corrupt autofill.

### Validation & errors
- Validate on **blur/submit** (reward early, punish late); never validate on first keystroke; revalidate inline after first error while typing as appropriate.
- **GOV.UK pattern**: error summary at top (links to fields, receives focus) + inline error message next to field, programmatically associated (`aria-describedby`, `aria-invalid`), focus first invalid field; explain what's wrong and how to fix in plain language.
- **Preserve input** on error, back, navigation, timeouts (WCAG 3.3.4 applies to legal/financial/data transactions); warn before losing drafts; autosave where long.
- Don't use red border/color alone; add icon/text; don't blame user.
- **Single column on mobile**; group related fields (fieldset/legend); multi-step forms show progress + allow back without data loss.

### Complex inputs
- **Dates**: prefer text inputs with format hint + calendar picker; support keyboard entry and locale formats; don't default to today for birthdates; validate ranges; remember screen-reader-friendly date pickers.
- **Phone**: country selector with searchable names/dial codes; `tel` inputmode; accept formats with spaces/dashes; don't force a format.
- **Address**: autocomplete via address APIs where legal/allowed; fallback manual fields; locale-specific order; don't require state/postal where not applicable; allow international addresses.
- **Passwords**: requirements visible, show/hide toggle, paste allowed, strength feedback without blocking, no arbitrary composition rules (NIST 800-63B); passkeys recommended.
- **CAPTCHA**: avoid; if unavoidable, accessible alternatives, no traps, privacy-respecting; don't rely on it for security alone.
- **Drag/hover interactions**: always provide click/tap/keyboard alternatives (WCAG 2.5.7, 2.5.1).

### Keyboard & assistive behavior
- Enter submits where expected (except multiline textarea); Tab order matches visual order; focus first invalid on submit; announce error summary/status (`role="alert"` sparingly or live region); labels, instructions, errors referenced via `aria-describedby`; autocomplete attributes present; target sizes ≥24×24 CSS px (aim 44–48).
- **IME/AT**: announce field purpose and constraints, not just placeholder; support voice dictation and switch-control.

---

## 4. Checklist

- [ ] No fixed-size text containers; 30–40% expansion + pseudo-locale tested; longest locales verified.
- [ ] Locale APIs for dates/numbers/currency/lists/plurals; ICU messages; no string concatenation for sentences.
- [ ] Names/addresses/phones flexible across locales; unicode preserved; fonts cover scripts with fallbacks.
- [ ] RTL: `dir`/logical properties, mirrored directional assets, non-mirrored logos/media, bidi isolation for mixed text; QA in Arabic/Hebrew.
- [ ] All fields have persistent labels, correct `type`/`inputmode`/`autocomplete`; paste/password managers/OTP autofill work; IME composition not broken.
- [ ] Validation on blur/submit; error summary + inline errors, focus first invalid, input preserved; plain-language errors.
- [ ] Complex inputs (date/phone/address/password/CAPTCHA) accessible, locale-aware, keyboard-friendly; drag has alternatives.
- [ ] Keyboard/AT pass; targets adequate; no color-only errors; drafts preserved; entry not requested twice (WCAG 3.3.7).

---

## 5. Sources (URLs in `sources.md`)

- W3C Internationalization — *Structural markup and right-to-left text in HTML* (qa-html-dir), W3C i18n guidance; Unicode UAX #9 (Bidi), UAX #29; CLDR; ICU MessageFormat.
- Apple HIG — *Right to left*, *Text fields*; Material 3 — text fields/bidirectionality; Windows globalization docs.
- GOV.UK Design System — *Error message*, *Error summary*, *Text input*, *Autocomplete*, *Names* pattern; Baymard form/checkout research; NN/g form design; WHATWG HTML autofill + `inputmode`/`enterkeyhint`; W3C WCAG 2.2 (1.3.5, 3.3.x, 3.3.7, 3.3.8, 2.5.x).
