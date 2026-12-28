# Offline, Flaky Networks & Resilience — Working Reference

Designing for unstable connectivity, offline capability, sync and data cost. Grounded mainly in Google's **web.dev — Offline UX design guidelines** (Mustafa Kurtuldu & Thomas Steiner), Android offline-first architecture docs, and Ink & Switch local-first research; UI sync/conflict patterns beyond architecture are marked as *Synthesis*. Checked **December 2026**. Companion files: `web.md` (PWA), `interaction-patterns.md` (states/errors).

---

## 1. Frame the states first

Connectivity is not binary. Design for:

| State | What the user needs |
|---|---|
| **Online** | Normal experience; fresh data |
| **Slow / flaky** | Feedback that something is happening; non-blocking UI; retry |
| **Offline** | Clear explanation of what still works and what doesn't; cached content; queue actions |
| **Reconnecting** | Visible sync of queued work; honest progress |
| **Stale data** | "Last updated" timestamps / pinned data; refresh affordance |
| **Update available** | Notification; user-controlled refresh when context matters |
| **Sync conflict / failed** | Explain, preserve both versions, let user resolve or retry; never silently lose data |

web.dev's framing questions: How long do you wait to determine success/failure? What can the user do while waiting? What happens if it fails? How do you tell them what's going on?

---

## 2. Core offline UX rules (web.dev, Google)

1. **Inform users of state and capability** — say both what happened and what they can still do. Example: "You seem to have a bad network connection. Messages will be sent when the network is restored." Be explicit whether the problem is on your end ("The network is down") or theirs ("You are disconnected").
2. **Inform users about connection improvements** — when reconnected, sync and tell them; auto-update live-information apps (weather/stocks) and say so; for content where position matters (news article), offer tap-to-refresh instead of disrupting reading.
3. **Give each UI element its own contextual state** — e.g., browse an e-commerce catalog offline but disable pricing/Buy until online; show freshness where data is time-sensitive.
4. **Educate about the offline model** — explain what changes offline, what is stored, where, and give settings to change defaults. Use plain, action-based language: non-technical users often misunderstand "offline" and "service worker".
5. **Offline by default when data is light** — cache what's needed; users get frustrated when their data requires a connection. For heavy data, make **"save for offline"** obvious (not hidden), show an offline library/availability, and clarify storage/access.
6. **Show the actual cost** — file size, data usage, or whether on a metered plan; ask before downloading large files; offer low-bandwidth/low-quality options and respect data saving.
7. **Make experiences transferable across devices** — sync on reconnect so users can continue on another device (e.g., start booking, finish on desktop). Show sync state without overwhelming.
8. **Use multiple cues, not color alone** — labels + icons + color + text; don't let "gray = disabled" collide with "gray = unavailable offline". Use standard icons (download, sync) with text labels; avoid floppy-disk/hamburger ambiguity.
9. **Feedback while loading** — skeleton layouts or labeled progress; avoid resubmission and "is it broken?" states.
10. **Don't block content with network requests** — don't cover the app with modal spinners waiting for sync; let users browse and queue tasks for later.
11. **Design for the next billion / low-resource contexts** — low-end devices, small screens, unreliable networks, expensive data are common globally; keep UI light, performance part of design, simplify tasks.
12. **Inclusive by default** — plain language, meaningful iconography, meaningful imagery, and accessible structure.

---

## 3. Architecture-to-UX mapping

- **Local-first software** (Ink & Switch, 2019): ideal is data owned by users, usable offline, synced across devices, collaborative with conflict-free merges (CRDTs). Android's **offline-first data layer** guidance: reads/writes go to local source of truth; sync in background with WorkManager/queues; network is an optimization, not a requirement.
- **UI implications (Synthesis grounded in above):**
  - Optimistic UI: show the change immediately with a subtle "pending/syncing" indicator; confirm on success; on failure, keep the local change and offer retry/discard — never silently drop it.
  - Drafts/autosave for forms; restore on reopen; warn before leaving with unsynced work if it cannot be preserved.
  - Queue visibility: "3 changes waiting to sync" with manual retry when useful.
  - Conflict resolution: prefer merge over pick-one; if the user must choose, show both versions/diffs, explain which is which, default to the safer non-destructive choice.
  - Multi-device handoff: show where data is synced, timestamp of last sync, and a manual sync action.
  - Permissions/quotas: explain storage use and eviction risk for cached/offline content.
  - Server errors and timeouts: differentiate offline from server error from validation error; each gets recovery.

---

## 4. Content patterns

- **Offline banner/inline status**: short, specific, non-blocking, dismissible where appropriate, reappearing on state change; announce via live region/screen reader (`role="status"`).
- **Action copy**: "Saved on this device — will sync when you're back online" vs "Not sent — check your connection and try again."
- **Timestamps**: "Last updated 14:32 · 2 h ago" with refresh; stale styling consistent, not color-only.
- **Ready-for-offline**: "Available offline" badges on items; "Download for offline" with size.
- **Reconnect toast**: "Back online — synced 3 items."
- Avoid endless spinners: cap waits, show elapsed/retry, allow cancel/background.

---

## 5. Checklist

- [ ] States defined: online, slow/flaky, offline, reconnecting, stale, update available, sync pending, conflict, failed.
- [ ] User informed of state + what they can still do; wording distinguishes device vs service/network issue.
- [ ] Light data works offline by default; heavy data has explicit, findable save-for-offline with size/cost.
- [ ] Storage/offline library visible; settings for offline behavior; quota/eviction explained.
- [ ] Sync visible but unobtrusive; queued changes preserved; conflicts explained with non-destructive resolution.
- [ ] No blocking modal spinners; skeleton/progress feedback; content remains browsable.
- [ ] Reconnect handled: sync, update notice, "tap to refresh" where reading position matters.
- [ ] Multiple cues (label + icon + color); contrast preserved; screen-reader announcements for state changes.
- [ ] Low-bandwidth/low-end paths tested (slow 3G, CPU/network throttling, low storage); performance budget respected.
- [ ] Copy plain-language, no jargon like "service worker"; localization-safe.

---

## 6. Sources (URLs in `sources.md`)

- web.dev — *Offline UX design guidelines* (Mustafa Kurtuldu & Thomas Steiner, Google; published 2016, maintained).
- web.dev — *Learn PWA*; Workbox docs.
- Android Developers — *Build an offline-first app* (data layer).
- Ink & Switch — *Local-first software: You own your data, in spite of the cloud* (2019); CRDT research (Shapiro et al., 2011).
- W3C/WCAG 1.4.1, 4.1.3 (status messages), 1.3.1; see `accessibility.md`.
