# Haptics, Sound & Voice — Working Reference

Tactile, audio and voice feedback as part of the interaction system. Grounded in Apple HIG (Playing haptics), Android haptics design principles and AOSP Haptics UX design, Microsoft Design haptics guidance + Windows sound docs, Google Conversation Design and Amazon Alexa voice design guidance; cross-modal synthesis marked. Checked **December 2026**. Companion files: `other-platforms.md` §10 (voice quick rules), `visual-design.md` §6 (motion), `accessibility.md`.

---

## 1. Haptics

### Principles
- **Haptics complement, never replace, visual/audio feedback** (Apple HIG; Android). The interface must remain fully usable with haptics off.
- **Short, discrete events** — Apple HIG: prefer short haptics that complement discrete events; long-running haptics can interfere with other experiences and attention. Android: use clear haptics for presses/confirmations; rich haptics for expressive moments on capable actuators; **avoid buzzy** (long, harsh, ringing) vibrations — if buzzy is the alternative, choose none (except attention-grabbing notification/call fallbacks).
- **Android usage categories** (Android Developers › Haptics design principles):
  1. Notify of an event needing attention (call, message, meeting).
  2. Confirm a state change after user action (button press, unlock, fingerprint accept/reject, camera activation).
  3. Delight / physicality (scroll feedback, slider snapping, sync with animation/sound/games).
- **Consistency**: same interaction → same haptic effect everywhere (e.g., form submit, refresh, destructive confirm); use platform-predefined constants/effects first (`HapticFeedbackConstants`, `VibrationEffect` predefined) for consistency + automatic device fallback.
- **Frequency × importance**: very frequent events (scrolling, text handle) → very subtle; important events (form submit, refresh) → stronger; combine progressively along drag/snap.
- **Co-design with visual + sound**: congruent timing/character; out-of-sync haptics feel broken.
- **Respect settings**: system haptics toggle, silent mode, and Reduce Motion where the platform couples it to haptics; provide an app-level toggle for custom haptics where meaningful.
- **Device diversity**: rich/custom haptics require hardware bandwidth; always define fallback (predefined constant or no haptic). Test on real devices, including low-end.
- Timing reference (Android): good key-click signal ~10–20 ms; avoid legacy one-shot vibrations for UI feedback.

### Patterns (synthesis)
- Light tick: selection/snap, slider step, toggling.
- Subtle thud: button press, pull-to-refresh trigger.
- Double pulse / distinct pattern: success vs warning vs error (pair with visual/text, avoid harsh patterns).
- Never: continuous vibration for waiting, vibrating errors repeatedly, haptics that can't be turned off, using haptics as the only confirmation.

---

## 2. Sound

- **Purposeful cues**: Windows sound guidance ties sounds to basic interactions (notification, error, warning, action completion). Use short, congruent, low-annoyance cues; no loops/autoplay; avoid sounds for routine taps unless brand-critical.
- **Respect user context**: silent/DND, volume, focus; sound must never be the only feedback channel (pair with visual/haptic/caption); critical alerts need visual equivalents.
- **Co-design** with motion/haptics; keep timing aligned; avoid startling levels; test on device speakers/headphones.
- **Accessibility**: captions/transcripts for spoken audio; visual alternatives to earcons; don't encode meaning solely in sound; support mono/balance considerations.

---

## 3. Voice & conversational UI

Use with `other-platforms.md` §10 and `ai-ux.md`; primary guides: Google Conversation Design, Amazon Alexa Voice Design Guide, Apple/Google/Microsoft voice assistant guidelines.

- **Multimodal by default**: pair voice with on-screen cards/transcripts/text/touch; never force voice-only for lists, complex choices, or consequential confirmations.
- **Short turns, one question at a time**; skip fluff; confirm what was heard and what happens next.
- **Discoverability**: example prompts, suggested chips, context hints; accept natural phrasing and synonyms; don't require memorized commands.
- **Confirm high-impact actions** (purchases, sending messages, deletions, bookings) via read-back or screen; allow cancel; avoid confirmation fatigue for low-risk tasks.
- **Repair & errors**: handle ASR errors/noise gracefully — targeted clarifying question, alternatives, visual fallback, no blame; never fake understanding.
- **Latency**: acknowledge immediately (earcon/visual listening state), stream where possible, allow barge-in/stop, don't leave silence without status.
- **Privacy**: clear mic indicator, push-to-talk option, explain data retention, allow history view/delete/mute; no recording without clear state.
- **Inclusion**: slow/atypical speech, accents/dialects, noisy environments, hard-of-hearing users (captions/text), multiple languages/code-switching, non-voice alternatives.
- **Personality**: consistent voice/tone, transparent that it's an AI/assistant, no manipulative anthropomorphism.

---

## 4. Checklist

- [ ] Every haptic/sound cue has a visual/accessible equivalent; UI works with all feedback off.
- [ ] Haptics short, consistent, semantic, importance/frequency-scaled; platform constants prioritized; no buzzy one-shots for UI.
- [ ] Fallback defined for devices without rich haptics; tested on real hardware.
- [ ] Sounds purposeful, non-looping, mute-aware; respects DND/silent; no startling audio.
- [ ] Voice: multimodal, short turns, discoverable suggestions, confirm consequential actions, robust repair, barge-in/stop, privacy controls, inclusive speech handling.
- [ ] Captions/transcripts for spoken content; reduced-motion respect where haptic/audio is coupled to motion.
- [ ] Settings honored: haptics, sound, voice, DND, Reduce Motion, silent mode; user can opt out of custom feedback.

---

## 5. Sources (URLs in `sources.md`)

- Apple HIG — *Playing haptics*, *Accessibility*; Android Developers — *Haptics design principles*; AOSP — *Haptics UX design*; Microsoft Design — *Haptics design and implementation* (Jun 2026); Microsoft Learn — *Sound* (Windows apps, 2026).
- Google for Developers — *Conversation Design*; Amazon — *How to Design a Voice User Interface: From Big Idea to Alexa Skill* (Alexa Voice Design Guide).
- W3C — WCAG 2.2 (captions, audio control, sensory characteristics); see `accessibility.md`.
