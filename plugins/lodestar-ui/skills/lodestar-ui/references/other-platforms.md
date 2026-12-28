# Other Platforms & Cross-Device Contexts — Orientation

Official platform HIGs remain the source of truth (Apple/Google/Microsoft are covered in their own files). This file covers the rest and the cross-device heuristics that apply on TV, wearables, cars, XR, voice, and games.

---

## 1. HarmonyOS NEXT (Huawei)

Source: [HarmonyOS NEXT Design](https://developer.huawei.com/consumer/en/design/) and Huawei Design Guides.

- One design language for phones, foldables, tablets, 2-in-1/PC, watches, TVs, cars, and AR/VR; Huawei's principle is **"one-time development, multi-device deployment"** (ArkUI) — design layouts that adapt across screens.
- Use the official HarmonyOS design kit/components, color, typography, iconography, and motion resources rather than importing iOS/Android skins.
- **Atomic services / cards** and widgets should be glanceable and task-focused; support deep links into the full app.
- Multi-device continuity (handoff across phone/tablet/PC) and foldable/tablet adaptive layouts (split panes, window resizing, hinge avoidance) are core.
- Respect Huawei privacy/permission prompts in context; accessibility (font scaling, screen reader, color contrast), dark mode, and haptics.
- For current specifics (components, tokens, device-specific guidance) always check the live HarmonyOS NEXT Design site — it changes frequently.

---

## 2. Samsung One UI

Source: [Samsung One UI](https://developer.samsung.com/one-ui/).

- One UI is built around **one-handed reachability and focus**: primary content near the top of tall screens, important controls in easy thumb reach, less chrome; aim for calm, focused screens.
- Follow Android/Material 3 foundations (dynamic color, components, accessibility) plus Samsung's own patterns where they differ (e.g., One UI app bars, bottom action areas, Settings structure).
- Support **foldables and Flex Mode** (content/controls split when partially folded), **DeX** desktop mode (pointer, keyboard shortcuts, resizable windows, multi-window), tablets, and Galaxy Watch (Wear OS) / Buds where relevant.
- Dark mode, dynamic color/themes, large text, and accessibility menus (One UI accessibility settings) must work; respect Samsung battery/performance constraints for motion and blur.
- Use Samsung's developer design resources and One UI design guidelines; don't force iPhone-style navigation or bottom bars.

---

## 3. KDE (Plasma) — KDE Human Interface Guidelines

Source: [KDE HIG](https://develop.kde.org/hig/).

- Desktop-first, keyboard-centric, and highly **configurable**: support standard shortcuts, menu bars, toolbars, context menus, and drag & drop; let users configure toolbars/shortcuts where apps typically do.
- Use **Kirigami / Qt Quick Controls / KDE Frameworks** and the Breeze style; don't draw custom window decorations or ignore the system theme.
- Follow Plasma/desktop conventions: title bars/window controls, system tray, notifications, file dialogs, Activities, global menus where appropriate.
- Consistency and discoverability beat novelty; respect the user's chosen theme, fonts, icon sizes, and single-click/double-click preference; support high DPI and color schemes.
- Accessibility: keyboard access everywhere, focus indication, screen readers (Orca), contrast themes, high-contrast icons.

---

## 4. GNOME — GNOME Human Interface Guidelines

Source: [GNOME HIG](https://developer.gnome.org/hig/).

- Build with **GTK 4 / libadwaita** and the **Adwaita** style; use stock widgets, `.ui` layouts, and adaptive widgets (`AdwNavigationView`, `AdwViewStack`, `AdwWindow`, etc.) instead of custom-drawn chrome.
- Conventions: **header bars** with window controls/primary actions, **symbolic icons**, clean top-level windows, keyboard shortcuts (Ctrl+Q, Ctrl+W, Ctrl+?, F1 help, Ctrl+F search), primary menus in the header bar, secondary menu where needed.
- **Adaptive windows**: collapse sidebars, use view switchers/tab bars; design for narrow and wide sizes; avoid fixed sizes unless necessary.
- Follow GNOME's calm, focused, content-first aesthetic; avoid crowding, excessive borders, and platform-mixing (no Windows/macOS-style ribbons or dock icons).
- Accessibility: Orca screen reader, keyboard navigation, high contrast, large text, reduced motion; use semantic labels and accessible roles in GTK.
- Current specifics: check GNOME HIG pages for patterns/components and the libadwaita demo; newer GNOME releases add adaptive widgets — prefer them over bespoke solutions.

---

## 5. Games & console accessibility

Sources: [Xbox Accessibility Guidelines](https://learn.microsoft.com/en-us/xbox/accessibility/guidelines) (XAG), [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/) (GAG), Apple HIG › Designing for games.

Use both: GAG is a practical three-tier checklist (basic/intermediate/advanced) across motor, cognitive, visual, hearing, speech, and general; XAG gives detailed certifiable guidance for Xbox.

### Core rules
- **Controls & input**: remappable controls, adjustable sensitivity/inversion, toggle vs hold options, controller/keyboard/mouse/touch support, no mandatory complex gestures, avoid simultaneous multi-button requirements where possible, adjustable timing/QTE alternatives.
- **Visual**: scalable UI/text, high-contrast modes, colorblind-safe palettes + patterns/icons, adjustable brightness/gamma, camera shake/motion blur/FOV sliders, subtitles with size/background/speaker labels/direction, no essential info by color alone, screen magnification support.
- **Audio**: full subtitles/captions for dialogue, sound effects, and important cues (with direction), visual alternatives to audio cues, mono audio option, adjustable volumes per channel, no audio-only critical info.
- **Motor**: adjustable difficulty, aim assist, auto-complete holds/button mashing alternatives, pause anytime (including cutscenes where possible), adjustable game speed, save anywhere/checkpoints, no rapid repeated inputs required for core progress.
- **Cognitive**: clear objectives/wayfinding, tutorials/practice modes, quest logs/objectives reminders, adjustable puzzle difficulty, avoid time pressure, plain-language menus, consistent UI, memory aids.
- **Hearing/speech**: text chat alternatives, pings/communication wheel, speech-to-text/text-to-speech where relevant, no voice-only requirements; visual indicators for voice activity.
- **Photosensitivity/motion**: flashing warnings, disable flashing effects, reduce motion/camera shake/blood/rain effects, FOV adjustments, motion sickness options (reticle, speed, head bob off).
- **Onboarding & UX**: teach through play, skippable cutscenes, pause/resume, save state restoration, clear HUD hierarchy, readable fonts, scalable HUD, minimal menu depth, confirm destructive (overwrite save) with clear data shown.
- **Platform**: Xbox XAG covers text display, contrast, color reliance, audio/captions, input, difficulty, motion, time limits, narration, UI navigation, communication, cognitive load; follow platform certification requirements; test with players with disabilities.

---

## 6. XR / spatial computing heuristics

Platform references: Apple HIG (visionOS), [Material XR](https://m3.material.io/foundations/xr/design/overview), Android XR design.

- **Comfort first**: keep primary content within a comfortable field of view and at comfortable distances; avoid placing critical UI at extreme angles, too close, or requiring sustained arm/neck strain. Provide recentering/reset.
- **Input modality**: design for the platform's primary input (gaze + pinch on visionOS; hands/eyes/voice/controllers on Android XR; controllers on headsets) and always support alternatives (voice, keyboard, pointer, gamepad). Gaze targets need generous size/dwell time; hover effects reveal interactivity.
- **Scale & depth**: use real-world scale and depth meaningfully (windows for 2D, volumes for 3D objects, immersive spaces for environments); maintain spatial consistency across transitions; avoid fake depth cues that confuse.
- **Motion & locomotion**: limit rapid or peripheral motion, camera acceleration, and unexpected rotation; in immersive experiences use comfort techniques (static reference frame, vignette during movement, teleport/snap turns, seated/standing modes, fade transitions). Never move the user's viewpoint without control.
- **Legibility**: text and textures must be readable at expected distance; avoid thin text on transparent backgrounds; use system materials for legibility; support text scaling and dark/light environments; don't rely on tiny labels.
- **Safety & boundaries**: respect guardian/boundary systems; don't encourage moving into physical obstacles; warn before immersive transitions; provide seated mode; handle passthrough/environment lighting.
- **Accessibility**: VoiceOver/Zoom/Reduce Motion/Reduce Transparency equivalents, captions, alternative input, color contrast, one-handed seated play; announce spatial layout in accessible order.
- **Performance**: stable frame rate is non-negotiable for comfort; avoid overdraw/high-poly clutter; load asynchronously; keep UI responsive.
- **Multitasking**: allow multiple windows/panels in spatial workspaces; preserve state and positions sensibly across sessions.

---

## 7. TV / big screen (quick rules)

Platform references: Apple HIG › Designing for tvOS, Android TV UI Design, Google TV design.

- 10-foot reading distance: large text (avoid small captions), high contrast, simple silhouettes, minimal chrome; keep important content inside safe/overscan margins.
- **Focus-based navigation** with D-pad/remote: one clearly highlighted item, predictable spatial movement, no hidden focus, don't rely on pointer/hover.
- Top/left navigation model (platform-specific), shallow hierarchies, row-based content browsing (hero/featured, continue watching, rows of cards).
- Search via voice/keyboard with suggestions; minimize text entry; on-screen keyboard is slow — use defaults and voice.
- Performance/streaming quality: skeleton/placeholder art, progressive loading, no janky hero video; respect bandwidth and autoplay settings; provide pause.
- Game controllers where games are supported; media transport controls; legal/description text on secondary screens.
- Accessibility: screen reader/TalkBack/VoiceOver for TV, high-contrast focus, captions, audio descriptions, reduced motion.

---

## 8. Wearables (quick rules)

Platform references: Apple HIG › Designing for watchOS, [Wear OS UI Design](https://developer.android.com/design/ui/wear), HarmonyOS wearables.

- Glanceable, short interactions (seconds): one key task or info chunk per screen; vertical scrolling; avoid dense text, grids, and complex forms.
- Touch targets large; Digital Crown/rotating bezel scrolling; swipe-to-dismiss; back gesture/button.
- Dark backgrounds, high contrast, ambient/Always-On states (dim, preserve key info, protect privacy); small round displays with safe insets.
- Complications/tiles/widgets for surface-level info; notifications brief with 1–2 actions; quick replies/voice input instead of typing.
- Haptics and short sounds for feedback; respect Reduce Motion/TalkBack/VoiceOver and large text.

---

## 9. Automotive (quick rules)

Platform references: Apple HIG › CarPlay, Android for Cars app design, car maker HMI guidelines.

- Assume driver attention is on the road: **glanceable, voice-first, minimal text** (short labels, no paragraphs, no reading-heavy lists), large targets, dark low-glare surfaces, limited interaction depth.
- No video, games, or keyboard-heavy flows while driving; disable complex UI when the vehicle is moving; follow local driver-distraction regulations and platform templates.
- Strong predictability: consistent back/exit, clear states, large now-playing/navigation cards; confirmation for calls/messages via voice; no timed interactions.
- Handle connection/disconnection, phone lock, and returning to the car UI gracefully; persist state.
- Accessibility: large text, high contrast, color-safe, captions for media, voice control; support passengers via passenger screens where available.

---

## 10. Voice & conversational UX (cross-platform)

Use alongside `ai-ux.md` for assistants; platform-specific voice guides (Siri, Google Assistant/Gemini, Alexa, Copilot) apply.

- **Multimodal by default**: pair voice with visual display/cards, touch, and text; never force voice-only for complex choices, lists, or confirmation; show what was heard and what the system will do.
- **Short turns & one question at a time**: keep prompts brief, use examples ("Try: 'Set a timer for 10 minutes'"), allow barge-in, keep personality consistent but transparent (it's an AI/assistant).
- **Discoverability**: tell users what they can say in context; suggested chips/prompts; don't require memorizing commands; support natural phrasing and synonyms.
- **Confirmations**: read back and confirm high-impact actions (purchases, messages to others, deletions, bookings); allow cancel; avoid confirmation fatigue for low-risk actions.
- **Errors & repair**: expect ASR errors/noise; ask a focused clarifying question, offer alternatives, don't blame the user, repeat the misunderstood phrase, provide a visual fallback; graceful failure ("I can't do that here, but I can…").
- **Latency**: acknowledge immediately (earcon/visual listening state), stream responses where possible, allow stop/cancel, don't leave users in silence.
- **Privacy**: clear mic indicator, push-to-talk option, explain data retention, support voice history deletion/mute; don't record without clear state.
- **Accessibility & inclusion**: support slow speech, atypical speech, accents/dialects, noisy environments, hard of hearing (visual text of responses, captions), multiple languages/code-switching, and non-voice alternatives.

---

## 11. Platform-selection guide

| Target | Primary rule set | Do not |
|---|---|---|
| iPhone | Apple HIG (iOS, iPhone Duo) + Liquid Glass conventions | Copy Android Material components; hide system back; use bottom nav with 6+ tabs on iPhone |
| iPad | Apple HIG (iPadOS) + adaptive sidebars/split views | Ship a stretched iPhone UI; block multitasking/orientation |
| Mac | Apple HIG (macOS) + menu bar/window conventions | Replace the menu bar; use iOS tab bars as primary nav |
| Android phone/tablet/foldable | Material 3 (+ Expressive where purposeful) + Android Design | Use iOS-style back without system back; ignore insets/hinge |
| Windows / Microsoft 365 | Fluent 2 + Windows 11 design principles + WinUI/Fluent React | Use web-style hover-only UX; ignore keyboard/menu conventions; remove focus rings |
| Web | Web platform semantics + WCAG + product design system | Fake native-only patterns that break browser expectations |
| Linux desktop | KDE HIG (Plasma/Qt) or GNOME HIG (GTK/libadwaita) per stack | Mix GTK/KDE/macOS chrome; hardcode themes/fonts |
| Huawei | HarmonyOS NEXT Design | Assume Android GMS components/patterns are identical |
| Samsung | One UI + Material/Android base | Ignore one-handed/foldable/DeX adaptations |
| TV | tvOS HIG / Android TV / Google TV | Build a touch/pointer-like dense UI |
| Watch | watchOS HIG / Wear OS / HarmonyOS | Put phone-sized flows on a watch |
| Car | CarPlay / Android for Cars / HMI rules | Design for active visual interaction while driving |
| XR | visionOS HIG / Material XR / Android XR | Move the camera without control; tiny far-away text |
| Game | XAG + Game Accessibility Guidelines + platform cert | Audio-/color-only critical info; unremappable controls |
