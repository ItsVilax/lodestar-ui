# Interaction Patterns — Working Reference

Reusable flow-level and state-level patterns. **Platform references govern the native look and behavior** (tab bar vs navigation bar vs NavigationView); this file governs problem-solving, state coverage, and flow logic. When in doubt, use the least complex pattern that solves the user's problem.

---

## 0. Pattern chooser

| Need | Use | Avoid |
|---|---|---|
| Orient / start | Home, dashboard, feed, or the core task directly | Forced onboarding carousel, splash screens with no value |
| Move between top-level areas | Platform navigation: tab bar, navigation bar, rail, drawer, sidebar, NavigationView | Hamburger-only on desktop; more than 5 mobile tabs |
| Drill into details | Push/pop navigation stack, list-detail, master-detail | Modal for deep hierarchies |
| Focused short task | Sheet, modal dialog, popover (platform-appropriate) | Full page navigation for one field |
| Blocking decision / critical info | Alert / dialog | Toast, banner that disappears |
| Quick contextual actions | Menu, popover, context menu, overflow | Cluttering the main surface with every action |
| Multi-step process | Full-screen flow / wizard with progress, back preserving data | Long single-page form with 30 fields |
| Choose from a long list | Searchable picker, combobox, autocomplete, dedicated search | Massive dropdown with no search |
| Confirm destructive action | **Undo first**; otherwise confirmation with explicit verb + consequences + safe default | "Are you sure? Yes/No"; confirmation for reversible actions |
| Empty screen | Explain + primary next step (variant depends on cause) | Blank screen, "No data" with no action |
| Waiting | Skeleton / inline spinner / determinate progress; background + notify for long tasks | Blocking modal spinner, frozen UI |
| Something went wrong | Inline error near cause + recovery action; preserve input | Raw error codes; clearing the form |
| Permission needed | Pre-explanation in context → system prompt → graceful denial | Permission wall at launch |
| AI-powered task | Least-interactive model that fits: inline suggestion → structured UI/form → chat → agent (see `ai-ux.md`) | Chatbot for everything; hidden AI |

---

## 1. Information architecture & navigation

- Structure by **users' mental models and goals**, not internal org charts; label things in users' language (nouns/verbs they'd search for).
- Keep hierarchies shallow — usually **≤3 levels on mobile**, more only when content truly demands it. Prefer broad navigation + search for large content spaces.
- **Top-level destinations**: 2–5 tabs on iPhone/bottom nav; navigation rail 3–7 on medium/tablet; standard drawer/sidebar for many or rarely used; desktop sidebar/top nav. Don't put secondary/rare destinations in the primary bar.
- **Show current location**: selected nav state (`aria-current`, filled tab icon), page titles, breadcrumbs for hierarchy on web/desktop; never rely only on color for selection.
- **Back behavior is sacred**: returns to the previous state with scroll position, filters, tab, and selection preserved; platform back (swipe/gesture/predictive/system) must not be hijacked; web back/forward must work; confirm leaving only when unsaved work would be lost (and make it rare).
- **Deep links** must open the right content with a sensible back stack — notifications, widgets, emails, shared links.
- **Tabs vs segmented controls**: tabs switch between peer content views/pages; segmented controls pick one option compactly. Neither is for sequential steps (use a stepper/wizard).
- **Navigation adaptation**: bottom bar (compact) → rail (medium) → expanded drawer/sidebar (expanded); mobile drawer is modal; keep labels visible; don't hide the only navigation behind a hamburger on large screens.
- Search complements navigation; it doesn't fix bad IA. Settings: frequent controls stay near context; account/rare/system options live in Settings/Profile.
- Onboarding is not navigation: never block core content behind slides; make tours skippable/replayable in Help.

---

## 2. Onboarding & first-run

- Optimize **time-to-first-value**: get users to their first meaningful success quickly; show value before asking for account, payment, or permissions.
- **Just-in-time** learning: teach the feature where it's used (contextual hint, inline tip, empty-state guidance) rather than front-loading a tour. Tours are skippable, interactive, and replayable.
- Ask only for information that changes the experience (role, goals, preferences), always with "Skip"/sensible defaults and an explanation of why it's asked.
- **Account creation**: allow guest/browse mode where possible; offer passkeys/SSO/Sign in with Apple/Google; minimal fields; explain benefits before the wall; don't force account creation just to view content.
- **Permissions** belong in context, not on launch: explain the benefit and data use, then trigger the system prompt; handle denial with a working fallback and a path to Settings.
- First-run empty state: describe what will appear, offer a **primary CTA**, optionally templates/examples/import; avoid blank screens.
- Measure **activation** (first key action completed) and time-to-value, not just tour completion; A/B test onboarding length; don't gate features behind tutorials.
- Avoid: feature-slide carousels as the only onboarding, fake progress, forced personalization surveys, dark-pattern sign-ups.

---

## 3. Forms & data entry

- **Layout**: single column on mobile; group related fields under clear section headings (one topic per group); for long forms use a multi-step flow (3–7 steps, progress indicator, save & exit) or progressive disclosure. Labels **above** fields, persistent (never placeholder-only); mark required vs optional consistently; helper text under the label/field.
- **Field design**: width reflects expected content; correct keyboard type and autocomplete tokens; input masks only where truly needed (allow flexible formats); smart defaults and prefilled known data; clear affordances for pickers/date/time (with text-input fallback); show password toggle; clear buttons.
- **Choice controls**: radio/segmented for 2–5 options; select/combobox for longer lists (searchable when >~10); checkboxes for multi-select; switches for immediate on/off settings (not inside a Save form unless clearly committed together).
- **Validation**: validate on **blur** (field) and **submit** — not on every keystroke (except availability/strength/character count feedback); specific, constructive, adjacent error text; link errors programmatically; on submit, focus the first invalid field and/or show an error summary; never clear input on error; re-validate as fixed; disable submit only to prevent duplicate submissions, not to hide why a form is invalid.
- **Saving**: autosave drafts for long forms with a visible "Saved" state; warn before leaving dirty forms; preserve input across errors, timeouts, and navigation; restore after accidental back/refresh.
- **Review & commit**: for payments, legal agreements, and irreversible actions show a review step with total cost, recurrence, and consequences; make the commit action explicit; ensure submissions are idempotent (double-click safe).
- **Authentication**: allow paste and password managers/passkeys (WCAG 3.3.8); OTP autofill (`one-time-code`), single OTP field or paste-friendly boxes; show/hide password; state password rules up front; no CAPTCHA if possible and always an accessible alternative; limit login attempts with helpful recovery.
- **Multi-step**: back never loses data; allow skipping optional steps; summary with edit links before final submit; clear cancel/exit.
- **Accessibility**: labels, fieldset/legend for groups, errors, instructions, focus management, target sizes, autocomplete (WCAG 1.3.5, 3.3.x, 3.3.7, 3.3.8).
- **Avoid**: clearing forms, vague "Invalid input", redundant re-entry, timeouts without warning, hidden costs, sneaky opt-ins.

---

## 4. Feedback, loading & progress

- **Response-time thresholds** (NN/g): **0.1 s** feels instant; **1 s** keeps flow (no extra feedback needed beyond a press state); **10 s** is the limit of attention; beyond ~10 s users switch tasks — show progress, allow backgrounding, and notify on completion.
- **Feedback ladder**: immediate pressed/hover/focus state → optimistic UI for cheap reversible actions (reconcile on failure) → inline status text → toast/snackbar → progress/skeleton → notification.
- **Choose by duration**:
  - <1 s: subtle press/loading state; avoid flashing spinners.
  - 1–10 s: skeleton matching final layout or inline spinner/progress with context; keep UI interactive; disable only the triggering control.
  - >10 s: determinate progress with percentage/step, cancel/background option, and a notification/deep link when done.
- **Skeletons vs spinners**: skeletons for content areas with known layout (reduce perceived wait + prevent layout shift); spinners for short action waits or unknown layout; don't show both in the same region; don't show a full-screen blocking spinner unless nothing else can be done. NN/g's *Skeleton Screens 101* distinguishes static/animated/frame-display skeletons, notes reduced perceived load, and cautions they are not automatically better than progress bars/spinners (NN/g, reviewed Sep 2026); see `motion-and-states.md` §2.3.
- **Progress**: show real progress when measurable; avoid jumpy/fake progress; communicate steps for multi-step work; allow cancel; explain what's happening in plain language ("Exporting 128 photos…").
- **Success**: immediate, specific, appropriately quiet ("Invite sent to anna@…"), with next step or undo; reserve celebration for meaningful milestones and respect reduced motion; don't use blocking modals for routine success.
- **Background tasks**: continue when navigating away, show persistent status (badge/progress indicator), restore on return, notify via in-app center or notification only if important.
- **Avoid**: silent taps, frozen UI, fake delays, progress that never finishes, hiding errors behind spinners.

---

## 5. Errors, empty states & recovery

### Errors
- **Prevent > detect > explain > recover.** Reduce errors with constraints, smart defaults, forgiving formats, previews, and confirmations for destructive actions.
- **Message anatomy**: what happened (plain language) + why (if useful) + how to fix/next step + optional details/support code. Blameless, specific, no raw codes alone, no jargon. Announce to assistive tech. See NN/g error-message research (*Error Message Guidelines*, *Errors in Forms*, *Hostile Error Messages*, 2024–2026).
- **Placement**: field-level errors next to the field (linked programmatically); form-level summary at top (links to fields); page/section errors in place with retry/back; full-page errors only when nothing can render.
- **Always preserve user work**; never clear input; let users copy error details; offer support/contact if recovery is impossible.
- **Common types**:
  - Validation → inline error + suggestion.
  - Network/offline → clear offline state, retry, saved drafts, queue if appropriate.
  - Permission → explain + link to Settings + fallback.
  - Not found (404) → search, home, popular links, recovery path.
  - Session expired → re-authenticate and return to the same place/work.
  - Payment declined → reason + retry/alternate method/support.
  - Rate limit → say when to retry, preserve work.
  - Crash/system → apology + retry/reload + auto-recovery of drafts.
  - AI/model failure → see `ai-ux.md` (retry, rephrase, fallback, sources).
- **404/500 pages**: human tone, no stack traces/secrets, clear navigation/search/home, contact path; keep brand consistent.

### Empty states (choose the right one)
| Cause | What to show |
|---|---|
| **First use / zero data** | Explain what this space is for, why it's valuable + primary CTA (+ templates/examples/import). |
| **User cleared/completed** | Acknowledge completion + logical next step; lightweight illustration optional. |
| **No search results** | Restate the query, suggest spelling/alternatives, clear filters, popular items. |
| **Filters exclude all** | Show active filters as removable chips + "Clear filters". |
| **Error loading** | Explain failure + Retry (and offline hint if relevant). |
| **Locked/upgrade/permission** | Explain the restriction and the way to unlock/request access without coercion. |

- Keep empty-state illustrations lightweight and secondary to the action; never let the CTA be ambiguous.

---

## 6. Modality: dialogs, sheets, popovers, alerts

Choose the **least disruptive container** that fits the task:

| Container | Use for | Key rules |
|---|---|---|
| **Alert** | Urgent, important information or decision requiring acknowledgment | Rare; title + short message + descriptive buttons (explicit verb for destructive); no "OK" for consequential actions. |
| **Modal dialog** | Short focused task or decision that must complete before continuing | Accessible name + description; initial focus on safe element; focus trap; Esc/cancel; return focus to trigger; background inert/scrim; no stacking; 1 primary action. |
| **Action sheet / bottom sheet** | Contextual choices or compact task on mobile | Choices incl. destructive (explicit, separated), Cancel; detents/grabber; swipe dismiss only when no data loss; confirm discard. |
| **Popover / flyout** | Light-dismiss quick options/info anchored to a trigger (pointer/large screen) | Anchored, arrow/caret; keyboard accessible; adapts to sheet/dialog on compact mobile. |
| **Full-screen modal / page** | Complex creation/editing/purchase on mobile | Clear Save/Cancel; progress for steps; confirm discard; keep primary action reachable. |
| **Inline reveal / accordion** | Secondary content, low risk, progressive disclosure | Trigger `aria-expanded`; no essential info only inside a collapsed section by default on critical paths. |

- Dialog rules: title identifies the task; copy is concise and action-oriented; buttons labeled with specific verbs; destructive action styled as destructive and **never the default focus**; clicking the scrim only dismisses when no data is lost; return focus to the invoking control.
- Avoid: modals for everything, confirmations for reversible actions (use undo), modal marketing/newsletter popups before value, nested modals, dismiss-only-on-tiny-X, closing with data loss without warning.

---

## 7. Actions, menus, toolbars & buttons

- **Action hierarchy**: one **primary** action per view/region (filled/prominent); **secondary** actions next (tonal/outline/default); **tertiary** actions low emphasis (text/subtle/icon); **destructive** actions styled with error color and separated from safe actions. Not every action needs a button — use overflow/context menus.
- **Button labels**: specific verb + object ("Save draft", "Send invoice", "Delete 3 files"); avoid generic "Submit/OK/Yes" except simple acknowledgments; sentence case per platform style; equal visual weight for Cancel unless destructive; loading state swaps label/icon to spinner and prevents double submit while preserving width.
- **Button states**: enabled, disabled, hover, focus, pressed must be visibly distinct; also define loading and selected where applicable (NN/g › *Button States: Communicate Interaction*, 2025/2026; `motion-and-states.md` §3).
- **Links look like links**: textual links should be colored and underlined (or otherwise unmistakably affordant); don't style plain text as a button; links vs buttons use correct element (`web.md` §2; NN/g › *Guidelines for Visualizing Links*, reviewed 2026).
- **Disabled buttons**: use sparingly; if disabled, explain why (helper text, tooltip, or enable and validate on click so users learn the requirement); don't rely on low contrast alone.
- **Icon buttons**: only universal icons or with tooltip + accessible name; toggle state must be visible (pressed/selected) and programmatic; never icon-only for destructive or ambiguous actions.
- **Menus**: group related items, separators between groups; icons + text; checkmarks for current option; destructive last in red; submenus only one level where avoidable; keyboard navigable; don't hide the only access to a core feature in an overflow menu.
- **Toolbars / command bars**: frequent contextual actions; group logically; overflow for narrow widths; show active states; allow customization for power users; avoid icon-only toolbars without labels/tooltips.
- **Context menus**: secondary click/long press; show only relevant actions for the item; include common actions; destructive separated; keyboard accessible; never the *only* way to perform a core action.
- **FAB**: single, frequent, constructive primary action on a screen; not navigation, not destructive; extended when clarity needs a label.
- **Swipe actions**: secondary to the row (e.g., flag/archive/delete); destructive red trailing; reveal full action on full swipe only with confirmation/undo; provide an alternative (edit mode/context menu) for accessibility and discoverability.
- **Shortcuts**: provide for power users; show in menus/tooltips; don't override OS/browser/AT shortcuts; allow remapping where feasible.

---

## 8. Lists, tables, cards & collections

- **Choose the format**: list (textual, scannable, sequential), grid/cards (visual items like products/media), table (dense comparison of attributes), feed (heterogeneous continuous content), board (tasks by status).
- **Lists**: 1–3 lines per row, strong primary text + muted secondary metadata, optional leading visual, trailing chevron/meta; whole row tappable; selection mode with contextual actions; swipe actions with alternatives; virtualization for large data; preserve scroll position; pull-to-refresh only where the platform expects it.
- **Tables**: meaningful column headers, sort indicators (`aria-sort`), sticky header for long tables, row hover, selection checkboxes + bulk action bar, pagination or virtualized load-more, right-aligned numbers, tabular figures, density options (comfortable/compact for desktop), clear empty/loading/error states. **Responsive**: prioritize columns, hide low-priority columns, allow labelled horizontal scroll with a visible scroll region, or transform rows into cards on small screens.
- **Cards**: one subject per card; consistent internal hierarchy; image aspect ratio consistent; a single clear interactive target (whole card or explicit action, not nested competing click targets); limit actions per card (1 primary + overflow); skeleton loading; avoid cards inside cards. Cards group related info; they are not a default for every piece of content (NN/g › *Cards: UI-Component Definition*; use tables/lists when comparison/scanning is primary).
- **Selection & bulk actions**: clear selected styling + count; "Select all" scope must be explicit (this page vs all results); contextual action bar appears on selection; Cancel selection exits; bulk destructive actions confirmed and ideally undoable.
- **Pagination vs infinite scroll**: pagination for search results/directories where position, back, and deep links matter; "Load more" for moderate lists; infinite scroll only for exploratory feeds — preserve position on return, provide a footer, don't trap keyboard/AT users, show a "back to top" or count.
- **Loading lists**: skeleton rows for initial load, inline loader at the end for pagination, error state with retry per section.
- **Carousels**: prefer a static hero/content block unless multiple slides are truly needed; if used: visible controls, pause/stop, no distracting auto-advance, keyboard/touch accessible, meaningful slide labels, and never put essential content only in later slides (NN/g › *Carousel Usability: Effective UI for Content Overload*, reviewed Aug 2026; WCAG 2.2.2).

---

## 9. Search & filtering

- **Entry point**: visible search field on content-heavy surfaces; place where the platform expects (nav bar/tab, sidebar/top bar); on desktop an optional `/` or `⌘K` shortcut complements the visible field (never replaces it).
- **Behavior**: autofocus only when the user explicitly opens search; recent queries + suggested/popular queries; scope chips/filters; debounce search-as-you-type (~200–400 ms) and announce result counts politely; clear/cancel easily; preserve query/filters when returning from a result.
- **Results**: scannable rows/cards with matched context; show result count, sort, and filter controls; highlight matches; keep result actions consistent; infinite scroll/pagination rules from §8.
- **No results**: restate query, suggest corrections, offer to remove filters, show alternatives/popular items — never a dead end.
- **Filters**: show active filters as removable chips; update result count live; "Clear all"; preserve filter state in URL/state; on mobile use a filter drawer/sheet with explicit "Show N results"/Reset; collapsed filter summary shows what's active.
- **Sorting**: label the active sort clearly; use user-meaningful options (Newest, Price low→high, Best match); stable tie-breakers.
- **Accessibility**: combobox/listbox behavior per `accessibility.md`; label the search input; announce result counts; keyboard shortcuts.

---

## 10. Settings, preferences & notifications

- **Settings IA**: group by user intent (Account, Notifications, Privacy & security, Appearance, Billing, Help/About); searchable if long; most important settings first; advanced options in a clearly labelled section.
- **Apply behavior**: toggles/radios typically apply immediately with visible feedback; forms with multiple fields use an explicit Save/Apply — **don't mix** patterns ambiguously on the same page. Confirm or undo destructive resets; offer "Reset to default".
- **Explanation**: plain-language descriptions of what each option does and its consequences; link to system settings when the OS controls the permission; show current state and sync status.
- **Appearance**: System / Light / Dark; text size/density options where supported; previews; persist preferences; respect OS-level settings by default.
- **Notifications**: group by category/channel; per-type delivery controls (push/email/in-app), frequency/digest, quiet hours; request OS permission in context and handle denial with a Settings shortcut; make unsubscribe easy; separate transactional from marketing.
- **Account & security**: profile, passkeys/2FA, active sessions/devices, connected accounts, data export/delete, sign out; destructive account actions need explicit confirmation and recovery options.
- **Privacy**: human-readable summary, granular consent, data download/delete, link to full policy; no preselected optional consents.

---

## 11. Permissions, privacy, auth & accounts

- **Permission priming**: explain the benefit and what data is used **before** the system prompt; ask at the moment of need; one prompt at a time; never request all permissions at launch.
- **Denial handling**: explain the limitation, keep the rest of the app working, offer a "Open settings" path when the user explicitly wants to enable it; re-ask only after a user action/increased value, never in a loop.
- **Common permissions**: notifications (value first, category controls), location (while using vs always; approximate when enough), camera/mic (in-context, visible indicator), photos (limited selection/Photo Picker), contacts, Bluetooth, tracking (opt-in; equal reject).
- **Privacy**: collect the minimum; purpose limitation; just-in-time disclosure; plain-language policy; data deletion/export; consent equal-weight and reversible; no pre-ticked optional consents.
- **Auth**: offer passkeys, SSO, Sign in with Apple/Google, and email as appropriate; allow password managers/paste; OTP autofill; show/hide password; explain benefits before account creation; guest mode when feasible.
- **Sessions**: warn before timeout and allow extend; preserve work; re-authenticate for sensitive changes; sign out all devices; clear error messages on failed sign-in; account deletion accessible (and linked on the web where store rules require).

---

## 12. Destructive actions, undo & confirmation

- **Prefer undo over confirmation** for reversible actions: delete to Trash with a visible "Undo" toast (typically 5–10 s), archive, version history, grace period before permanent deletion.
- **Confirm only when irreversible or high-impact**: explicit verb in the title ("Delete project?"), name/count of affected items, consequences ("This removes 14 files and sharing links"), destructive button repeats the verb ("Delete project"), Cancel as the safe default focus; never "Yes/No" or vague "Are you sure?".
- **Proportional friction** for high-risk account/commerce actions (re-auth, type-to-confirm) — but no dark patterns: keep Cancel easy, never shame the user, never hide the cancellation path.
- **Undo design**: visible, time-bound, keyboard accessible, doesn't auto-close before a screen reader can reach it; for long operations allow cancel and restore.
- **Bulk destructive actions**: state count/scope, require confirmation, offer undo if feasible; never auto-delete on selection.

---

## 13. Touch, pointer & keyboard interactions

- **Touch**: targets ≥24×24 CSS px (WCAG AA) and aim for 44–48 px (Apple 44 pt, Android 48 dp); spacing between targets; place frequent actions in easy thumb reach; standard gestures (tap, long-press, swipe) with visible affordances and alternatives; haptics for confirmation on supported platforms; avoid conflicts with system edge gestures; pull-to-refresh only in lists/feeds where expected.
- **Pointer/desktop**: hover states, cursor changes, tooltips, context menus, double-click to open/edit, drag & drop, multi-select; hover-only reveals must not hide essential controls; hover content is hoverable/persistent/dismissible.
- **Keyboard**: full operability, visible focus, logical tab order, arrows within composite widgets, Enter/Space, Esc to cancel/close, F6/pane cycling on Windows/macOS, skip links on web; don't steal OS/browser/AT shortcuts; manage focus on route/dialog/error/removal. Power-user patterns (command palette, shortcuts, inline edit, panes): `power-user-patterns.md`; NN/g › *Keyboard Accessibility* (2025).
- **Drag & drop**: grab affordance/cursor, drag preview, valid drop-target highlighting, auto-scroll, Esc cancels, **non-drag alternative** (buttons/move up-down/menus/keyboard) for accessibility (WCAG 2.5.7), announce changes; deep spec in `power-user-patterns.md` §5 and `complex-components.md` §3.
- **Selection**: click + Shift-click range and Ctrl/Cmd-click toggle where expected; selected state + count; bulk action bar; clear exit from selection mode.

---

## 14. Responsive, adaptive & multi-device

- **Adapt, don't shrink**: navigation changes (tabs → rail → sidebar), panes appear (single → list-detail → supporting), columns multiply, density changes for pointer vs touch, not just smaller cards.
- **Prioritize on small screens**: keep core content and primary action; defer secondary features behind progressive disclosure; never hide essential functions on mobile.
- **Orientation/resizing**: preserve state; flexible layouts; test split-screen, foldable postures/hinge, multi-window, very large text, and external keyboards.
- **Continuity**: start on phone, finish on desktop; deep-link so "continue" lands on the exact item; sync drafts; don't force users to restart.
- **Offline/flaky networks**: cache content, show offline/retry state, queue actions or explain failure, preserve drafts, resolve sync conflicts transparently.
- **Cross-platform consistency**: shared brand, voice, concepts, and terminology; native patterns and look per platform — never clone another OS's controls.

---

## 15. Trust, ethics & dark patterns

- **Honesty & transparency**: show total prices, renewal/cancellation terms, and fees up front; explain what data is collected and why; real reviews/social proof only; no fake urgency, countdowns, or scarcity.
- **Freedom**: cancelling/unsubscribing must be as easy as signing up (no forced calls, no retention maze); close/dismiss buttons must work; equal visual weight for "Decline"/"Accept"; no pre-selected paid options; no confirmshaming ("No thanks, I hate saving money").
- **No**: obstruction, misdirection, trick questions, sneak-into-basket, forced continuity, hidden subscriptions, bait-and-switch, disguised ads, nagging, privacy zuckering, fake progress.
- **Persuasion is legitimate** when aligned with user interest and truthful (helpful defaults, real social proof, timely reminders, loss framing that's accurate); respect vulnerable users; avoid exploiting fear or confusion.
- **Dark patterns are legal risk** (consumer-protection enforcement in US/EU); design for informed decisions.
- **AI**: disclose nature/limits, preserve agency, confirm consequential actions, allow correction/reporting — see `ai-ux.md`.

---

## 16. Pattern QA checklist

- [ ] Right container chosen (navigation vs dialog vs sheet vs popover vs inline) and platform-native pattern respected.
- [ ] Every state designed: default, loading, empty (first-use/cleared/no-results/filtered/error), error, offline, permission-denied, long content, 200% text.
- [ ] Back/cancel/exit routes work; state (scroll, filters, input) preserved; unsaved-work confirmation only when needed.
- [ ] One primary action per view/region; button labels specific verbs; button states (hover/focus/pressed/disabled/loading/selected) distinct; links look like links; destructive actions explicit, separated, undoable or confirmed.
- [ ] Forms: persistent labels, single column, validation on blur/submit, error association + focus, autosave/preservation, no redundant entry.
- [ ] Feedback within 0.1–1 s; skeleton/progress rules followed; long tasks cancelable/backgrounded; success confirmed specifically.
- [ ] Empty states explain + CTA; errors explain what/why/fix and preserve data.
- [ ] Permissions primed in context; denial handled; no dark patterns.
- [ ] Search/filters: suggestions, clear, no-results recovery, active filter chips, state preserved.
- [ ] Lists/tables: selection, bulk actions, sort, pagination/load-more, responsive strategy, accessible semantics; carousels (if used) have controls/pause/no essential-only-late-slide content.
- [ ] Settings: grouped, explained, consistent apply behavior, notifications granular, unsubscribe easy.
- [ ] Destructive actions: undo-first, explicit confirmation, safe default, recovery path.
- [ ] Touch targets, keyboard path, focus management, non-drag alternatives, reduced motion verified.
- [ ] Multi-device adaptation tested; no hidden essential features on small screens.
