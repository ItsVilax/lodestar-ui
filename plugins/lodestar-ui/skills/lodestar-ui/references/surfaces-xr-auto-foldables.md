# XR, Automotive & Foldables — Working Reference

Deeper guidance for spatial computing (visionOS, Android XR, Meta Horizon OS), in-car interfaces (CarPlay, Android Auto/cars), and foldable/dual-screen devices. Grounded in platform design docs checked **December 2026**; cross-platform synthesis marked. Companion files: `other-platforms.md` §8–§11, `apple-hig.md`, `material-android.md`, `haptics-sound-and-voice.md`.

---

## 1. Spatial computing / XR

### Shared principles
- **Comfort first**: minimize head/eye strain and motion sickness; keep primary content in a comfortable field of view; avoid unexpected camera/object motion; use a stable frame of reference; keep frame rates stable; never force long head/body movement for routine tasks.
- **Scale & distance**: readable text size at viewing distance, sufficient contrast on transparent/see-through surfaces, generous targets, respect safe/comfort zones; support seated, standing, and reclined users and adjustable height/placement.
- **Multimodal input**: hands, gaze/eyes, voice, controllers, keyboard/mouse where supported; always show visual hover/focus feedback before activation; provide alternatives (not all users can use hands/gaze equally).
- **Immersion is a spectrum**: default to the least immersion that serves the task; offer passthrough/real-world visibility where possible; reserve full immersion for experiences that benefit from it; respect environment (no dangerous jumps/scares).
- **Accessibility**: platform screen readers (visionOS VoiceOver, Android TalkBack), captions, color contrast, magnification, dwell control, reduce motion/transparency; avoid relying on depth/color alone; dynamic type/scaling; limit choices and reveal progressively.
- **Safety & privacy**: avoid content that disorients; explain spatial/eye/hand data use; support private viewing; handle boundaries and guardian systems appropriately.

### Apple visionOS (HIG › Designing for visionOS)
- Design around depth, materials, and shared space; windows, volumes, and immersive spaces chosen deliberately; keep interface legible and balanced; use standard ornaments/glass materials appropriately; prioritize content over chrome; ensure comfortable indirect input, eye/hand hover states, and voice/dictation alternatives; respect accessibility (VoiceOver, Switch Control, captions, reduce motion/transparency).

### Android XR (developer.android.com/design/ui/xr)
- **Design from where you are**: adapt existing mobile/large-screen apps with spatial components or build with Jetpack XR/Unity/OpenXR/WebXR; follow Material patterns for consistency.
- **Comfort**: center interactive elements in field of view; keep content within clear boundaries; avoid sensory overload; support seated/standing/reclined postures; use predictable motion + stable frame rates for movement to prevent motion sickness; offer passthrough where full immersion isn't required.
- **Display types differ**:
  - **XR headsets**: opaque displays (can render true black, full color), wide FOV (~110°+), hand/eye tracking + 6DoF controllers.
  - **Wired XR glasses**: transparent additive lenses — **pure black renders as transparent**, narrower focused FOV (~50–70°), automatic UI scaling to FOV, often electrochromatic dimming, natural hand/peripheral input. Design color and contrast for additive transparency; don't rely on dark backgrounds.
- **Accessibility**: TalkBack, voice-to-text, live captions, color correction/inversion, magnification, dwell control; sufficient contrast on transparent surfaces; avoid abrupt brightness/color shifts; larger UI/targets; reduce cognitive load (few choices, progressive disclosure, feedback for actions).
- **Input**: support direct (near) and distance interactions; visual cues for interactions; hand tracking + controller + keyboard/mouse.

### Meta Horizon OS (developers.meta.com/horizon/design)
- Platform design guidance covers immersive VR/MR comfort, safety, and mixed-reality setup: use platform SDK patterns, respect comfort/safety best practices, test with diverse users, provide recentering/orientation controls, mind motion sickness and personal space. Check the live design site for current MR-specific guidance (Meta Ray-Ban / Horizon OS evolves quickly).

---

## 2. Automotive (CarPlay, Android Auto / cars)

- **Driver attention is on the road**: glanceable, voice-first, minimal text (short labels, no paragraphs or reading-heavy lists), large targets, dark low-glare surfaces, shallow interaction depth.
- **Platform templates**: Apple CarPlay apps must use system-provided templates; Android Auto uses the Car App Library templates/design guidance. Don't invent custom dense UIs; follow category rules (navigation, audio, communication, EV charging, parking, quick food ordering, etc.).
- **No complex interaction while driving**: no video/games/keyboard-heavy flows; disable complex UI when vehicle is moving; follow local driver-distraction regulations and platform policies. Confirm calls/messages via voice; no timed interactions.
- **State & connectivity**: handle phone lock, connection/disconnection, returning-to-car UI gracefully; persist state; passenger screens where available.
- **Voice & audio**: high-quality voice control, clear prompts, barge-in, captions/text where safe; audio ducking/pausing for navigation prompts; day/night appearance; RTL/localization.
- **Accessibility**: high contrast, large text, color-safe, captions, voice control, no reliance on fine motor input.

*Note:* Apple HIG › CarPlay requires CarPlay-enabled app categories and templates; Android Auto design is documented under Android for Cars. Check live docs before specifying screens.

---

## 3. Foldables, dual-screen & multi-window

- **Postures & posture changes**: design for folded (cover display), unfolded (large tablet-like), tabletop, book, tent where applicable (iPhone Duo HIG; Android Material window size classes/foldables). Handle fold/unfold transitions without losing state or resetting scroll.
- **Hinge / seam**: avoid placing critical content or controls directly on a hinge/crease; use dual-pane layouts that respect the fold; test continuity when the app spans displays.
- **Adaptive layouts**: window size classes (compact/medium/expanded), panes, navigation rail vs bottom bar, list-detail; support resizable/multi-window and split-screen; avoid stretched phone UIs.
- **Insets & safe areas**: cutouts, hinges, system bars, display corners, camera under display; update insets on posture/window changes.
- **State preservation**: survive rotation, resize, fold/unfold, process death (SavedState/restoration); draft/scroll/form state restored.
- **Continuity**: allow handoff between cover and main display; drag-and-drop across windows where supported; keyboard/mouse/stylus support on large screens.
- **Testing matrix**: cover/folded/unfolded, landscape/portrait, book/tablet postures, multi-window, large text, RTL, dark mode, hinge occlusion.

---

## 4. Checklist

- [ ] XR: comfort/ergonomics checked (FOV, distance, posture, motion sickness, stable frame rate, recentering).
- [ ] XR: multimodal input + visible hover/focus; accessibility (screen reader, captions, contrast, dwell, reduction settings).
- [ ] XR: least immersion that serves task; passthrough/dimming considered; display technology (opaque vs additive) reflected in colors/contrast.
- [ ] Car: template-compliant, glanceable, voice-first, minimal text, no distracting interactions while moving, night mode, connection loss handled.
- [ ] Foldables: postures, hinge/seam, resize/multi-window, state restoration, adaptive panes, insets; tested across fold/unfold transitions.
- [ ] Platform docs checked live (visionOS HIG, Android XR, Meta Horizon, CarPlay/Android Auto, iPhone Duo/foldables) since these platforms update frequently.

---

## 5. Sources (URLs in `sources.md`)

- Apple HIG — *Designing for visionOS*, *CarPlay*, *Designing for iPhone Duo*; Apple accessibility docs.
- Android Developers — *Android XR design* (get started, motion, visual design, accessibility guides); Material 3 XR design/accessibility; Android large screens/foldables/adaptive layouts; Android for Cars.
- Meta — *Meta Horizon OS Developers: Design* (immersive/MR guidance); visionOS/Android XR accessibility docs.
