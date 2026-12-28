# Sources — Canonical Links & Update Guide

All links checked **December 2026**. Use this file to verify current details or fetch fresh guidance. When a question touches a specific OS release, component, or standard, check the live source rather than relying only on memory.

---

## 1. Platform guidelines

### Apple
- **[Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)** — Getting started, Foundations, Patterns, Components, Inputs, Technologies; platforms: iOS, iPadOS, macOS, tvOS, visionOS, watchOS, games, iPhone Duo.
  - Key pages: [Materials (Liquid Glass)](https://developer.apple.com/design/human-interface-guidelines/materials) · [Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai) · [Designing for iPhone Duo](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo) · [Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles) · [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) · [Writing](https://developer.apple.com/design/human-interface-guidelines/writing) · [Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data) · [Designing for games](https://developer.apple.com/design/human-interface-guidelines/designing-for-games) · [Designing for visionOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos)
- [Apple Design Resources](https://developer.apple.com/design/resources/) — UI kits, fonts, templates.
- [SF Symbols](https://developer.apple.com/sf-symbols/) · [Apple Design Videos](https://developer.apple.com/videos/design/) · [Apple Style Guide](https://support.apple.com/guide/applestyleguide/welcome/web).
- **Automation tip**: HIG pages are available as JSON — e.g. `https://developer.apple.com/tutorials/data/design/human-interface-guidelines/materials.json`; swap the final slug for `generative-ai`, `designing-for-iphone-duo`, `writing`, `design-principles`, etc.

### Google Material / Android
- **[Material Design 3](https://m3.material.io/)** — [Get started](https://m3.material.io/get-started) · [Building with M3 Expressive](https://m3.material.io/building-with-m3-expressive) · [Blog: M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive) · [M3 Expressive motion theming](https://m3.material.io/m3-expressive-motion-theming) · [Usability](https://m3.material.io/foundations/usability/overview) · [Accessible design](https://m3.material.io/foundations/accessible-design/overview) · [Content design](https://m3.material.io/foundations/content-design/overview) · [Desktop](https://m3.material.io/foundations/desktop/overview) · [Watches](https://m3.material.io/foundations/watches/overview) · [XR](https://m3.material.io/foundations/xr/design/overview) · [Blog](https://m3.material.io/blog).
- Tools: [Material Theme Builder](https://material-foundation.github.io/material-theme-builder/) · [Material Symbols](https://fonts.google.com/icons).
- **Android Design & Plan**: [Design & Plan](https://developer.android.com/design) · [UI Design](https://developer.android.com/design/ui) · [Wear OS](https://developer.android.com/design/ui/wear) · [Android TV](https://developer.android.com/design/ui/tv) · [Android XR](https://developer.android.com/design/ui/xr) · [Android for Cars](https://developer.android.com/training/cars/apps) · [Build accessible apps](https://developer.android.com/guide/topics/ui/accessibility).
- **Automation tip**: `https://m3.material.io/sitemap.xml` lists ~386 pages with `lastmod` dates.

### Microsoft
- [Fluent 2](https://fluent2.microsoft.design/) · [Fluent 2 — Start designing (Figma kits: design language, Core, Copilot, Labs)](https://fluent2.microsoft.design/get-started/design) · [Fluent 2 — Start developing](https://fluent2.microsoft.design/get-started/develop).
- [Design Windows apps](https://learn.microsoft.com/en-us/windows/apps/design/) · [Design principles (Windows 11)](https://learn.microsoft.com/en-us/windows/apps/design/design-principles).
- [Microsoft Inclusive Design](https://inclusive.microsoft.design/) · [HAX Toolkit](https://www.microsoft.com/en-us/haxtoolkit/) · [Microsoft Writing Style Guide](https://learn.microsoft.com/en-us/style-guide/welcome/).
- Fluent UI React v9 Storybook / docs: https://storybooks.fluentui.dev/react/ (component API, theming, tokens; `react.fluentui.dev` redirects there).

### Other platforms
- [HarmonyOS NEXT Design](https://developer.huawei.com/consumer/en/design/).
- [Samsung One UI](https://developer.samsung.com/one-ui/).
- [KDE Human Interface Guidelines](https://develop.kde.org/hig/) · [GNOME Human Interface Guidelines](https://developer.gnome.org/hig/).
- [Xbox Accessibility Guidelines](https://learn.microsoft.com/en-us/xbox/accessibility/guidelines) · [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/).

---

## 2. Accessibility & standards

- **[WCAG 2.2](https://www.w3.org/TR/WCAG22/)** (W3C Recommendation; republished with errata December 2024) · [How to Meet WCAG 2.2 (Quick Ref)](https://www.w3.org/WAI/WCAG22/quickref/) · [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/) · [What's New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/).
- **[WAI-ARIA Authoring Practices Guide (APG)](https://www.w3.org/WAI/ARIA/apg/)** · [Patterns](https://www.w3.org/WAI/ARIA/apg/patterns/).
- [COGA: Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/).
- [W3C Web Platform Design Principles](https://www.w3.org/TR/design-principles/).
- [WCAG 3.0 Working Draft](https://www.w3.org/TR/wcag-3.0/) — draft, not a compliance target.
- [WAI Tutorials](https://www.w3.org/WAI/tutorials/) · [WAI Easy Checks](https://www.w3.org/WAI/test-evaluate/easy-checks/).
- Practice: [WebAIM WCAG](https://webaim.org/standards/wcag/) · [The A11Y Project Checklist](https://www.a11yproject.com/checklist/) · [Inclusive Components](https://inclusive-components.design/) · [Inclusive Design Principles](https://inclusive-design-principles.org/) · [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility).
- Adjacent standards: [Open UI](https://openui.org/) · [Design Tokens Community Group](https://www.designtokens.org/).

---

## 3. Public-sector design systems

- **[GOV.UK Design System](https://design-system.service.gov.uk/)** · [GOV.UK Service Manual](https://www.gov.uk/service-manual) · [Writing to GOV.UK standards](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/).
- [U.S. Web Design System (USWDS)](https://designsystem.digital.gov/).
- [Canada.ca Design System](https://design.canada.ca/).
- [ONS Design System](https://service-manual.ons.gov.uk/design-system).

---

## 4. Corporate & open design systems

- **[IBM Carbon](https://www.carbondesignsystem.com/)** · [Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai) · [Carbon Data Visualization](https://www.carbondesignsystem.com/building-blocks/data-visualization/overview) · [IBM Design Language](https://www.ibm.com/design/language/) · [IBM Design for AI](https://www.ibm.com/design/ai/) · [IBM Accessibility](https://www.ibm.com/able/).
- **[Adobe Spectrum](https://spectrum.adobe.com/)** · [React Aria](https://react-aria.adobe.com/).
- **[Atlassian Design System](https://atlassian.design/)** · [Foundations](https://atlassian.design/foundations).
- **[GitHub Primer](https://primer.style/)**.
- **[Shopify Polaris](https://shopify.dev/docs/api/polaris)** (Shopify's unified UI framework with web components).
- [Salesforce Lightning Design System](https://www.lightningdesignsystem.com/).
- [eBay Playbook](https://playbook.ebay.com/) · [Foundations](https://playbook.ebay.com/foundations).
- [Wise Design](https://wise.design/).
- [Skyscanner Backpack](https://www.skyscanner.design/).
- [BBC GEL](https://www.bbc.co.uk/gel).
- [SAP Fiori Design System](https://www.sap.com/design-system/fiori-design-web).
- [AWS Cloudscape](https://cloudscape.design/).
- [Red Hat PatternFly](https://www.patternfly.org/).
- [Oracle Redwood](https://redwood.oracle.com/) · [Workday Canvas](https://design.workday.com/) · [VMware Clarity](https://clarity.design/) · [Elastic EUI](https://eui.elastic.co/) · [Segment Evergreen](https://evergreen.segment.com/) · [Seek Braid](https://seek-oss.github.io/braid-design-system/) · [Mozilla Protocol](https://protocol.mozilla.org/) · [Uber Base](https://baseweb.design/) · [Twilio Paste](https://github.com/twilio-labs/paste).
- China ecosystems: [Ant Design (design specs)](https://ant.design/docs/spec/introduce) · [Ant Design X (AI interfaces)](https://x.ant.design/) · [Arco Design](https://arco.design/) · [TDesign](https://tdesign.tencent.com/).

---

## 5. Research, heuristics & patterns

- **[Nielsen Norman Group](https://www.nngroup.com/)** · [10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) · [Usability 101](https://www.nngroup.com/articles/usability-101-introduction-to-usability/) · [When to Use Which UX Research Methods](https://www.nngroup.com/articles/which-ux-research-methods/).
- [Laws of UX](https://lawsofux.com/) · [UI Patterns](https://ui-patterns.com/) · [Checklist Design](https://www.checklist.design/).
- **[The Component Gallery](https://component.gallery/)**.
- [Baymard Institute](https://baymard.com/).
- [Digital.gov Usability](https://digital.gov/topics/usability/) (formerly usability.gov).
- [Double Diamond (Design Council)](https://www.designcouncil.org.uk/resources/the-double-diamond/) · [IDEO Design Thinking](https://designthinking.ideo.com/) · [IDEO Design Kit](https://www.designkit.org/).
- [Google Design](https://design.google/).

---

## 6. Content, UX writing & typography

- [Apple HIG › Writing](https://developer.apple.com/design/human-interface-guidelines/writing) · [Apple Style Guide](https://support.apple.com/guide/applestyleguide/welcome/web).
- [Material 3 › Content design](https://m3.material.io/foundations/content-design/overview).
- [Google developer documentation style guide](https://developers.google.com/style).
- [Microsoft Writing Style Guide](https://learn.microsoft.com/en-us/style-guide/welcome/).
- [Mailchimp Content Style Guide](https://styleguide.mailchimp.com/).
- [Writing to GOV.UK standards](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/).
- [Google Fonts Knowledge](https://fonts.google.com/knowledge) · [Practical Typography](https://practicaltypography.com/).

---

## 7. Data visualization

- [Carbon Data Visualization](https://www.carbondesignsystem.com/building-blocks/data-visualization/overview).
- [Apple HIG › Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data).
- [Financial Times Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary).
- [Datawrapper Docs / Academy](https://www.datawrapper.de/docs/category/getting-started).

---

## 8. AI UX

- [Apple HIG › Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai).
- [Google PAIR Guidebook](https://pair.withgoogle.com/guidebook).
- [Microsoft HAX Toolkit](https://www.microsoft.com/en-us/haxtoolkit/).
- [IBM Design for AI](https://www.ibm.com/design/ai/) · [Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai).
- [Shape of AI](https://www.shapeof.ai/).
- [Ant Design X](https://x.ant.design/).
- [Fluent 2 — Copilot UI kits](https://fluent2.microsoft.design/get-started/design).

---

## 9. Aggregators & inspiration

- [Adele (UXPin)](https://adele.uxpin.com/) — public design systems and pattern libraries.
- [Design Systems Gallery](https://designsystems.surf/).
- [Awesome Design Systems (alexpate)](https://github.com/alexpate/awesome-design-systems) · [Awesome Design Systems (klaufel)](https://github.com/klaufel/awesome-design-systems).
- [The Component Gallery](https://component.gallery/).
- Inspiration (not guidelines): [Mobbin](https://mobbin.com/) · [Page Flows](https://pageflows.com/) · [Pttrns](https://www.pttrns.com/) · [ScreensDesign](https://screensdesign.com/).

---

## 10. What changed in 2025–2026 (context for staying current)

- **Apple**: Liquid Glass as the functional-layer material (HIG › Materials separates Liquid Glass and standard materials); **Generative AI** guidance; **iPhone Duo** dual-display foldable guidance; continued depth for visionOS, games, writing, accessibility.
- **Google**: **M3 Expressive** — spring physics + motion theming, expressive color/type/shape, new/updated components; device guides for Desktop, Watches, XR; usability and content-design guidance updated through late 2026.
- **Microsoft**: Fluent 2 positioned for Fluent **and Copilot**; Copilot UI kits across Web/iOS/Android; Windows 11 design hub updated (design principles, accessibility, materials, motion).
- **AI**: design systems now ship AI-specific guidance/kits (Carbon for AI, Ant Design X, Fluent Copilot kits, Shape of AI, PAIR, HAX, Apple HIG Generative AI).
- **Standards**: WCAG 2.2 is the current Recommendation (Dec 2024 errata); WCAG 3 remains a draft; platform accessibility and EU/US regulations continue to reference WCAG AA.

---

## 11. Update guide

- **Cadence**: review after Apple WWDC (June), Google I/O (May), Microsoft Build (May), and when W3C/WAI publishes WCAG/ARIA updates.
- **How**: open this file, fetch the live pages (or JSON/sitemap endpoints above), diff key changes, then update the matching reference file and the "What changed" section. Don't add unverified claims; mark drafts/uncertain items.
- **Coverage gaps to check when updating**: new platform releases, new design-system AI patterns, WCAG 3 progress, regulatory deadlines, and accessibility guidance changes.
