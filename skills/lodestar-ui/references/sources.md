# Sources — Canonical Links & Update Guide

All links checked **December 2026** (existence/dates verified; selected key pages read in full). Use this file to verify current details or fetch fresh guidance. When a question touches a specific OS release, component, or standard, check the live source rather than relying only on memory.

**Provenance rule:** sourced rules cite a real primary source; authored heuristics are labeled *Synthesis* and never attributed to a company or study. See §14 for the reference-by-reference evidence map.

**Extensions (v1.3.0):** craft/public-page/domain references and 2025–2026 additions are catalogued in `sources-extensions.md` (links + provenance map §9).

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

- **[GOV.UK Design System](https://design-system.service.gov.uk/)** · [GOV.UK Service Manual](https://www.gov.uk/service-manual) · [Writing to GOV.UK standards](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/) · [Government Design Principles](https://www.gov.uk/guidance/government-design-principles) (updated Apr 2025; includes accessibility, iteration, simplicity, sustainability).
- [U.S. Web Design System (USWDS)](https://designsystem.digital.gov/).
- [Canada.ca Design System](https://design.canada.ca/).
- [ONS Design System](https://service-manual.ons.gov.uk/design-system).

---

## 4. Corporate & open design systems

- **[IBM Carbon](https://www.carbondesignsystem.com/)** · [Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai) · [Carbon Data Visualization](https://www.carbondesignsystem.com/building-blocks/data-visualization/overview) · [IBM Design Language](https://www.ibm.com/design/language/) · [IBM Design Language — Principles](https://www.ibm.com/design/language/philosophy/principles) (updated Dec 2026) · [IBM Design for AI](https://www.ibm.com/design/ai/) · [IBM Accessibility](https://www.ibm.com/able/).
  - Carbon foundations: [2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview/) · [Typography](https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview/) · [Spacing](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview/) · [Color](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview/) · [Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview/) (updated 2026).
- **Google Labs — [DESIGN.md](https://github.com/google-labs-code/design.md)** · [spec](https://stitch.withgoogle.com/docs/design-md/specification) (alpha; open-sourced Apr 2026): YAML tokens + Markdown rationale for coding agents; section order, token refs, component refs, lint rules (`missing-primary`, `missing-typography`, `contrast-ratio`, `broken-ref`), DTCG/Tailwind export.
- **[Adobe Spectrum](https://spectrum.adobe.com/)** · [React Aria](https://react-aria.adobe.com/).
- **[Atlassian Design System](https://atlassian.design/)** · [Foundations](https://atlassian.design/foundations).
- **[GitHub Primer](https://primer.style/)** · [Product primitives](https://primer.style/product/primitives).
- **[Shopify Polaris](https://shopify.dev/docs/api/polaris)** (Shopify's unified UI framework with web components) · [Using web components](https://shopify.dev/docs/api/polaris/using-polaris-web-components) (spacing scale, responsive values, tokens).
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
- **NN/g visual design & AI-generation quality (2020–2026)**:
  - [5 Principles of Visual Design in UX](https://www.nngroup.com/articles/principles-visual-design/) (Mar 2020, reviewed Sep 2026) · [The Anatomy of a Good Design: An Analysis of 4 Sites](https://www.nngroup.com/articles/why-does-a-design-look-good-part2/) (Mar 2023) · [Visual Design: Glossary](https://www.nngroup.com/articles/visual-design-cheat-sheet/) (May 2024) · [Good Visual Design, Explained](https://www.nngroup.com/articles/good-visual-design/) (Nov 2025) · [Testing Visual Design: A Comprehensive Guide](https://www.nngroup.com/articles/testing-visual-design/) (Dec 2024) · [Glassmorphism: Definition and Best Practices](https://www.nngroup.com/articles/glassmorphism/) (Jun 2024).
  - [Design Taste vs. Technical Skills in the Era of AI](https://www.nngroup.com/articles/taste-vs-technical-skills-ai/) (May 2024) · [The Template Trap](https://www.nngroup.com/articles/template-trap/) (May 2025) · [Good from Afar, But Far from Good: AI Prototyping in Real Design Contexts](https://www.nngroup.com/articles/ai-prototyping/) (Oct 2025, reviewed Aug 2026) · [Prompt to Design Interfaces: Why Vague Prompts Fail and How to Fix Them](https://www.nngroup.com/articles/vague-prototyping/) (Dec 2025) · [UX-Context Design: Using UX Knowledge to Inform AI-Generated Design](https://www.nngroup.com/articles/ux-context-design/) (Jul 2026) · [The Custodial Era of UX: Cleaning Up After AI](https://www.nngroup.com/articles/ai-ux-debt/) (Aug 2026) · [AI-Generated Images Can Perform as Well as Stock Photography](https://www.nngroup.com/articles/ai-generated-images/) (Aug 2026) · [AI in UX: Work Is Faster, But Practitioners Have Mixed Feelings](https://www.nngroup.com/articles/ai-in-ux-survey-26/) (Oct 2026) · [Closing the Loop: What to Do After a Design Critique Ends](https://www.nngroup.com/articles/after-design-critique/) (May 2026) · [Crafting Product-Specific Design Principles to Support Better Decision Making](https://www.nngroup.com/articles/design-principles/) (Aug 2020).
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

## 10. Verification, testing & accessibility tooling

- [Deque axe-core](https://www.deque.com/axe/core-documentation/) — open-source accessibility rules engine; [GitHub](https://github.com/dequelabs/axe-core).
- [Playwright — Accessibility testing](https://playwright.dev/docs/accessibility-testing) (incl. `@axe-core/playwright`); [Storybook — Accessibility tests](https://storybook.js.org/docs/writing-tests/accessibility-testing) (`@storybook/addon-a11y`, built on axe-core).
- [Apple Accessibility Inspector](https://developer.apple.com/documentation/accessibility/accessibility-inspector) · [Performing accessibility audits](https://developer.apple.com/documentation/accessibility/performing-accessibility-audits-for-your-app).
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [WebAIM Million 2026](https://webaim.org/projects/million/) (annual accessibility report) · [The A11Y Project Checklist](https://www.a11yproject.com/checklist/).
- AI-UI benchmarks/research: [Design2Code](https://arxiv.org/abs/2403.03163) (Stanford; NAACL 2025) · [UIClip](https://arxiv.org/abs/2404.12500) (CMU; UIST 2024) · [DesignBench](https://arxiv.org/abs/2506.06251) (2025).
- Uncertainty/calibration: [Anthropic — Language Models (Mostly) Know What They Know](https://www.anthropic.com/research/language-models-mostly-know-what-they-know) (2022) · [Semantic entropy, Nature](https://www.nature.com/articles/s41586-024-07421-0) (2024) · [ClarQ-LLM](https://arxiv.org/abs/2409.06097) (2024).
- Clarification UX: [UC Berkeley MIMS 2026 — Ask Before or After?](https://www.ischool.berkeley.edu/programs/mims/projects/2026/ask-or-after-clarification-timing-and-user-experience-generative-ai).

---

## 11. Agentic UX, agent-facing design, protocols & AI research

- **Microsoft**: [Design for agents](https://learn.microsoft.com/en-us/agents/design-guidelines/overview) (updated Jul 2026; preview) · [Responsible AI for agent design](https://learn.microsoft.com/en-us/agents/design-guidelines/responsible-ai) · [UX design for agents](https://microsoft.design/articles/ux-design-for-agents/) (Microsoft Design, Apr 2025) · [HAX Toolkit](https://www.microsoft.com/en-us/haxtoolkit/).
- **Google**: [People + AI Guidebook (PAIR)](https://pair.withgoogle.com/guidebook/) · [Conversation Design](https://developers.google.com/assistant/conversation-design/welcome) · [Agentic AI Responsible Use Guidelines](https://cloud.google.com/terms/agentic-ai-use-guidelines) (Dec 2026) · [Choose a design pattern for agentic AI systems](https://docs.cloud.google.com/architecture/choose-design-pattern-agentic-ai-system) (Nov 2026).
- **NN/g (2025–2026)**: [AI Agents as Users](https://www.nngroup.com/articles/ai-agents-as-users/) (Apr 2026) · [A Concrete Definition of an AI Agent](https://www.nngroup.com/articles/definition-ai-agent/) (Apr 2026) · [AI Design Tools Are Marginally Better: Status Update](https://www.nngroup.com/articles/ai-design-tools-update-2/) (May 2025) · [Can AI Generate Good Designs from Raw User Data?](https://www.nngroup.com/articles/raw-data-vs-synthesized-data/) (Nov 2026) · [The Core Skill of Design in the AI Era: Critique](https://www.nngroup.com/articles/ai-era-critique/) (Jun 2026) · [UX-Context Design](https://www.nngroup.com/articles/ux-context-design/) (Jul 2026) · [Design Critiques](https://www.nngroup.com/articles/design-critiques/) (2016).
- **Other industry**: [Apple HIG › Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai) · [Smashing Magazine — Designing for Agentic AI](https://www.smashingmagazine.com/2026/02/designing-agentic-ai-practical-ux-patterns/) (Feb 2026) · [Designer Fund — AI in Design Report 2026](https://stateofaidesign.com/) · [EU AI Act Art. 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50) + [transparency guidelines](https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations) (Dec 2026).
- **Protocols & agents**: [MCP docs](https://modelcontextprotocol.io/docs/getting-started/intro) (incl. [MCP Apps](https://modelcontextprotocol.io/extensions/apps/overview)) · [A2A](https://a2a-protocol.org/latest/) ([Linux Foundation project](https://www.linuxfoundation.org/press/linux-foundation-launches-the-agent2agent-protocol-project-to-enable-secure-intelligent-communication-between-ai-agents)) · [ACP](https://www.agenticcommerce.dev/) ([Stripe docs](https://docs.stripe.com/agentic-commerce/protocols/acp)) · [AP2](https://ap2-protocol.org/) ([donated to FIDO, Apr 2026](https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/)) · [NLWeb](https://github.com/nlweb-ai/NLWeb) · [llms.txt](https://llmstxt.org/) (proposal, not standard) · [OpenAI Computer-Using Agent](https://openai.com/index/computer-using-agent/) · [WebArena](https://arxiv.org/abs/2307.13854) · [Designing Agent-Ready Websites for AI Web Agents](https://arxiv.org/abs/2607.12056) (preprint, 2026).

---

## 12. Domain references

### Offline & resilience
- [web.dev — Offline UX design guidelines](https://web.dev/articles/offline-ux-design-guidelines) (Mustafa Kurtuldu & Thomas Steiner, Google) · [Learn PWA](https://web.dev/learn/pwa/).
- [Android — Build an offline-first app](https://developer.android.com/topic/architecture/data-layer/offline-first) · [Ink & Switch — Local-first software](https://www.inkandswitch.com/essay/local-first/) (2019) · CRDTs (Shapiro et al., 2011).

### Data-dense UI
- [Carbon — Data table guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines) · [Carbon Data Visualization](https://www.carbondesignsystem.com/building-blocks/data-visualization/overview) · [Material — Data tables](https://m2.material.io/components/data-tables) (M3 components on m3.material.io) · [Apple HIG — Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data) · [FT Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary) · [Datawrapper](https://www.datawrapper.de/docs/category/getting-started).

### Commerce & subscriptions
- [Baymard — Cart & Checkout UX Research](https://baymard.com/research/checkout-usability) (updated 2025) · [Baymard — Dark Patterns in UX](https://baymard.com/blog/dark-deceptive-patterns-ecommerce-ux) (2026).
- [FTC — Bringing Dark Patterns to Light](https://www.ftc.gov/reports/bringing-dark-patterns-light) (Sep 2022) · [BEUC — Dark Patterns and EU Consumer Law](https://www.beuc.eu/sites/default/files/publications/beuc-x-2022-013_dark_patters_paper.pdf) (Feb 2022) · OECD — *Dark Commercial Patterns* (2022).
- [NN/g — Top 10 Design Mistakes in the Unsubscribe Experience](https://www.nngroup.com/articles/unsubscribe-mistakes/) (2018) · [Apple HIG — Apple Pay](https://developer.apple.com/design/human-interface-guidelines/apple-pay) · [Stripe Docs](https://docs.stripe.com/) · ACP/AP2 (see §11).

### Identity, security, privacy & trust & safety
- [NIST SP 800-63B-4](https://csrc.nist.gov/pubs/sp/800/63/b/4/final) (Jul 2025) · [FIDO Passkey UX Guidelines](https://www.passkeycentral.org/design-guidelines) ([PDF, 2023](https://fidoalliance.org/wp-content/uploads/2023/05/FIDO-Alliance-UX-Guidelines-for-Passkey-Creation-and-Sign-ins.pdf)) · [RFC 9700 — OAuth 2.0 Security BCP](https://www.rfc-editor.org/rfc/rfc9700.html) (Jan 2025) · [W3C WebAuthn](https://www.w3.org/TR/webauthn-3/).
- [eSafety Commissioner — Safety by Design](https://www.esafety.gov.au/industry/safety-by-design) · [ICO — Children's Code](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/) · [Ofcom — Age assurance](https://www.ofcom.org.uk/online-safety/protecting-children/age-assurance) + [Use of Age Assurance Report 2026](https://www.ofcom.org.uk/online-safety/protecting-children/use-of-age-assurance-report-2026) + [User empowerment & content control tools](https://www.ofcom.org.uk/online-safety/safety-technology/user-empowerment-and-content-control-tools-testing-how-design-affects-peoples-choices) (Jul 2025).
- [TSPA — Trust & Safety Curriculum](https://www.tspa.org/curriculum/table-of-contents/) (incl. [User Appeals](https://www.tspa.org/curriculum/ts-fundamentals/content-moderation-and-operations/user-appeals/)).

### Notifications & messaging
- [Apple HIG — Notifications](https://developer.apple.com/design/human-interface-guidelines/notifications) · [Managing notifications](https://developer.apple.com/design/human-interface-guidelines/managing-notifications) · [Material 3 — Notifications](https://m3.material.io/foundations/content-design/notifications) · [Android — Notifications](https://developer.android.com/design/ui/mobile/guides/home-screen/notifications).
- [NN/g — Transactional Notifications](https://www.nngroup.com/articles/transactional-notifications/) (2022) · [Top 10 Design Mistakes in the Unsubscribe Experience](https://www.nngroup.com/articles/unsubscribe-mistakes/) (2018) · [3 Design Considerations for Effective Mobile-App Permission Requests](https://www.nngroup.com/articles/permission-requests/) (2019).
- [CHI 2016 — My Phone and Me: Understanding People's Receptivity to Mobile Notifications](https://dl.acm.org/doi/10.1145/2858036.2858566).

### Global design, i18n, input & forms
- [W3C i18n — Structural markup and right-to-left text in HTML](https://www.w3.org/International/questions/qa-html-dir) · [Unicode UAX #9 (Bidi)](https://www.unicode.org/reports/tr9/) · [CLDR](https://cldr.unicode.org/) · [ICU MessageFormat](https://unicode-org.github.io/icu/userguide/format_parse/messages/).
- [Apple HIG — Right to left](https://developer.apple.com/design/human-interface-guidelines/right-to-left) · [GOV.UK Design System — Error message](https://design-system.service.gov.uk/components/error-message/) + [Error summary](https://design-system.service.gov.uk/components/error-summary/) + [Autocomplete](https://design-system.service.gov.uk/components/autocomplete/) · [WHATWG HTML — autofill](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill) · [MDN — HTML `autocomplete`](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete).

### Haptics, sound & voice
- [Apple HIG — Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics) · [Android — Haptics design principles](https://developer.android.com/develop/ui/views/haptics/haptics-principles) · [AOSP — Haptics UX design](https://source.android.com/docs/core/interaction/haptics/haptics-ux-design) · [Microsoft Design — Haptics design and implementation](https://microsoft.design/articles/haptics-design-and-implementation/) (2026) · [Windows — Sound](https://learn.microsoft.com/en-us/windows/apps/develop/ui/sound).
- [Google — Conversation Design](https://developers.google.com/assistant/conversation-design/welcome) · [Amazon — How to Design a Voice User Interface (Alexa guide)](https://m.media-amazon.com/images/G/01/mobile-apps/dex/alexa/alexa-skills-kit/guide/How-to-Design-VUI-Guide.pdf).

### XR, automotive & foldables
- [Apple HIG — Designing for visionOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos/) · [CarPlay](https://developer.apple.com/design/human-interface-guidelines/carplay) · [Android XR design](https://developer.android.com/design/ui/xr) · [Material 3 XR](https://m3.material.io/foundations/xr/design/overview) · [Meta Horizon OS — Design](https://developers.meta.com/horizon/design/) · [Android for Cars](https://developer.android.com/training/cars/apps) · Android adaptive layouts/foldables docs.

---

## 13. Critique, specs, redesign & practitioner research

- [NN/g — Design Critiques](https://www.nngroup.com/articles/design-critiques/) · [Users Hate Change](https://www.nngroup.com/videos/users-hate-change/) · [Radical Redesign or Incremental Change?](https://www.nngroup.com/articles/radical-incremental-redesign/) · [Severity Ratings for Usability Problems](https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/) (Nielsen, 1994).
- [Nathan Curtis — Component Specifications](https://nathanacurtis.substack.com/p/component-specifications-1492ca4c94c) · [Spec-Driven UI Component Development](https://nathanacurtis.substack.com/p/spec-driven-ui-component-development) (2026).
- [W3C Design Tokens Community Group — Format Module 2025.10](https://www.designtokens.org/TR/2025.10/format/) (Oct 2025).
- Google Research — HEART framework (Rodden, Hutchinson & Fu, 2010); [Baymard](https://baymard.com/); [Designer Fund — AI in Design Report 2026](https://stateofaidesign.com/).

---

## 14. Evidence & provenance map

**How to read:** *Sourced* = grounded in linked primary docs/research (dates checked Dec 2026). *Synthesis* = authored recommendations distilled from sources/experience; not a quote or standard.

| Reference | Sourced core | Authored synthesis / caveats |
|---|---|---|
| `apple-hig`, `material-android`, `microsoft-fluent`, `other-platforms`, `web`, `research-methods`, `content-ux-writing`, `design-systems` | Platform docs, WCAG, standards, design systems, research methods, NN/g visual testing; Google Labs DESIGN.md (alpha) + DTCG for design systems | Templates/checklists, some consolidated rules; DESIGN.md workflow steps |
| `visual-design` | NN/g visual design/grid/typography/imagery/glassmorphism/AI-image studies, IBM Carbon foundations, Apple HIG, Material 3, Fluent 2, Polaris, WCAG 2.2 | Consolidated starter scales, checklist wording |
| `production-craft` | NN/g 2020–2026 (taste, AI prototyping, prompts, UX context, AI survey/debt, template trap, visual craft, testing, glassmorphism, AI images), Google Labs DESIGN.md, IBM Design Language principles + Carbon, GOV.UK principles, Apple HIG, Polaris, WCAG | Workflow order and checklist synthesis from cited rules; "minimal DESIGN.md skeleton" is a condensed spec illustration, not a new standard |
| `ai-ux` | HAX, PAIR, Apple HIG, IBM/Carbon for AI, Shape of AI, Ant Design X, Fluent Copilot kits, NN/g, EU AI Act | Some interaction guidance consolidated |
| `agentic-and-agent-facing` | Microsoft Learn/Design, NN/g, Google Cloud/PAIR, protocol docs (MCP/A2A/ACP/AP2/NLWeb), arXiv, WebArena, Smashing, EU AI Act | Agent-ready checklist details; strategic framing partly synthesis |
| `verification-and-ai-evaluation` | Tool docs (axe, Playwright, Storybook, Accessibility Inspector), WCAG, WebAIM, NN/g studies 2024–2026 (AI prototyping, prompts, UX context, survey/debt, AI images, visual testing), Design2Code/DesignBench/UIClip, Berkeley 2026, ClarQ-LLM, Anthropic/Nature, Google DESIGN.md, IBM/Carbon | QA protocol & rubric wording |
| `design-critique-and-redesign` | NN/g critique/redesign studies 2016–2026, taste/AI-generation studies, Nathan Curtis, DTCG 2025.10, DESIGN.md, HEART | "Anti-slop" practical defaults; incremental rollout steps; critique adaptation for agents |
| `offline-and-resilience` | web.dev offline guidelines, Android offline-first, Ink & Switch, WCAG | sync/conflict UI patterns, copy examples |
| `data-dense-ui` | Carbon tables/viz, Material data tables, Apple charting, FT Visual Vocabulary, Datawrapper | Dashboard/bulk-action layout specifics, some interaction rules |
| `commerce-and-subscriptions` | Baymard, FTC, BEUC, OECD, NN/g unsubscribe/notifications, Apple Pay HIG, Stripe, ACP/AP2 | Subscription lifecycle flow details, preference-center rules |
| `identity-security-and-trust` | NIST 800-63B-4, FIDO UX guidelines, RFC 9700, WebAuthn, eSafety SbD, ICO, Ofcom, TSPA | Report/block/appeal flow details, combined checklists |
| `notifications-and-messaging` | Apple/Android/Material docs, NN/g transactional/notifications/permissions/unsubscribe, CHI 2016 | Frequency/digest recommendations, some copy patterns |
| `global-and-input` | W3C i18n, Unicode UAX #9, CLDR/ICU, Apple HIG RTL, GOV.UK, WHATWG, WCAG | Consolidated form/input rules; complex field specifics |
| `haptics-sound-and-voice` | Apple/Android/Microsoft haptics & sound, Google Conversation Design, Alexa VUI guide | Haptic pattern examples, combined checklists |
| `surfaces-xr-auto-foldables` | Apple visionOS/CarPlay HIG, Android XR/Material XR, Meta Horizon, Android Cars/foldables | Combined principles/checklist |
| `checklists`, `SKILL.md` | Derived from the above | Authored workflow, templates, severity mapping, decision shortcuts |
| **v1.3.0 new refs** (`marketing-and-public-pages`, `page-archetypes`, `brand-and-art-direction`, `typography-craft`, `color-and-theming`, `iconography-and-imagery`, `motion-and-states`, `power-user-patterns`, `complex-components`, `design-engineering`, `ecommerce-product-discovery`, `generation-playbook`, `documentation-and-devtools-ux`) | See `sources-extensions.md` §9 for per-reference sources (NN/g 2024–2026, Baymard 2026, Material/Apple/Fluent/Carbon/Polaris/Atlassian/Primer/GOV.UK/USWDS/APG, web.dev/MDN/W3C/Chrome, Diátaxis/Google/Microsoft/VS Code) | Workflow/template assembly, consolidated checklists, anchored rubric, worked examples — labeled *Synthesis* |

- **Gaps acknowledged:** vendor-neutral UX guidance for report/block/appeal flows, sync-conflict UI, and agent-facing design remains thin; those sections lean on synthesis and should be validated with users/safety experts. Anti-slop criteria now have a sourced baseline (NN/g 2024–2026 studies, Google Labs DESIGN.md linter rules, IBM/Carbon craft guidance), but they are still context-sensitive and evolving; AI-image findings come from one small study (n = 77, 6 images) and must not be generalized; dual-mode context formats (DESIGN.md is alpha; NN/g's "UX.md" is a hypothesis) need live re-verification.
- **Marking rule:** when adding guidance without a source, tag it *Synthesis*; when citing, link the primary source and date. Don't present a preprint/community proposal as a standard.

---

## 15. What changed in 2025–2026 (context for staying current)

- **Apple**: Liquid Glass as the functional-layer material (HIG › Materials separates Liquid Glass and standard materials); **Generative AI** guidance; **iPhone Duo** dual-display foldable guidance; continued depth for visionOS, games, writing, accessibility.
- **Google**: **M3 Expressive** — spring physics + motion theming, expressive color/type/shape, new/updated components; device guides for Desktop, Watches, XR; usability and content-design guidance updated through late 2026; Android XR design guides; Google Cloud agentic AI responsible-use guidelines (Dec 2026).
- **Microsoft**: Fluent 2 positioned for Fluent **and Copilot**; Copilot UI kits across Web/iOS/Android; **Design for agents** (Microsoft Learn, Jul 2026, preview) + **UX design for agents** (Microsoft Design, Apr 2025); Windows 11 design hub updated; haptics/sound guidance refreshed 2026.
- **AI & agents**: NN/g publishes *AI Agents as Users* (Apr 2026), *AI design tools* status update (May 2025), *Raw vs synthesized data* study (Nov 2026), *Critique in the AI era* (Jun 2026); Berkeley clarification-timing study (2026); MCP Apps extension; A2A under Linux Foundation with 150+ orgs (Apr 2026); AP2 donated to FIDO (Apr 2026); ACP for agentic commerce (Stripe/OpenAI/Meta); EU AI Act Art. 50 transparency guidelines (Dec 2026); Designer Fund AI in Design Report 2026; Design2Code/DesignBench/UIClip benchmarks.
- **AI design quality, taste & context (2024–2026)**: NN/g *Design Taste vs. Technical Skills* (May 2024); *AI Prototyping in Real Design Contexts* (Oct 2025, reviewed Aug 2026); *Prompt to Design Interfaces* (Dec 2025); *UX-Context Design* + Google Labs DESIGN.md (Jul/Apr 2026); *AI in UX* survey (Oct 2026, n = 521); *Custodial Era of UX* (Aug 2026); *AI-Generated Images* study (Aug 2026); *Visual Design* craft/testing articles (2020–2026). IBM Design Language *Principles* updated Dec 2026; Carbon foundations (2x Grid, Typography, Spacing, Color, Motion) updated 2026; GOV.UK *Government Design Principles* updated Apr 2025 (incl. minimise environmental impact).
- **Standards & access**: WCAG 2.2 current Recommendation (Dec 2024 errata); WCAG 3 draft; NIST SP 800-63B-4 (Jul 2025); RFC 9700 (Jan 2025); DTCG Format Module 2025.10 (Oct 2025); WebAIM Million 2026; Ofcom age-assurance report 2026; DTCG/tokens adoption continues.
- **Craft & AI-generation additions (v1.3.0, see `sources-extensions.md`)**: NN/g public-page/ecommerce/typography/color/icon/motion/email research; NN/g 2026 studies on handmade designs, Liquid Glass usability, dark mode, skeleton screens, button states, icon testing, link visualization, GenUI, PACED AI disclosure, multi-run AI evaluation, realistic mock data, design-system enforcement/maturity; Baymard 2026 product-page benchmark; Material/Apple/Fluent/Carbon/Polaris/Atlassian/Primer/GOV.UK/USWDS patterns; web.dev/MDN/W3C/Chrome design-engineering docs; Diátaxis/Google/Microsoft/VS Code docs.
- **Automotive/XR**: Android XR design and Material XR guidance mature; visionOS HIG continued updates; Meta Horizon OS design guidance; foldables guidance on iPhone Duo/Android.

---

## 16. Update guide

- **Cadence**: review after Apple WWDC (June), Google I/O (May), Microsoft Build (May), and when W3C/WAI publishes WCAG/ARIA updates; re-check fast-moving agent protocols (MCP/A2A/ACP/AP2/NLWeb) quarterly.
- **How**: open this file, fetch the live pages (or JSON/sitemap endpoints above), diff key changes, then update the matching reference file and the "What changed" section. Update §14 provenance when adding new unverified/synthesis content. Don't add unverified claims; mark drafts/uncertain items.
- **Coverage gaps to check when updating**: new platform releases, new design-system AI patterns, agent-facing design standards, protocol governance changes, WCAG 3 progress, regulatory deadlines (AI Act, Online Safety Act, FTC/consumer rules), accessibility guidance changes, AI design-context formats (DESIGN.md alpha / NN/g UX.md hypothesis), AI-image provenance/disclosure guidance, visual-design testing methods.
- **Verification note**: December 2026 pass verified existence/dates via live fetch for the sources cited in `agentic-and-agent-facing.md`, `verification-and-ai-evaluation.md`, `design-critique-and-redesign.md`, `offline-and-resilience.md`, `data-dense-ui.md`, `commerce-and-subscriptions.md`, `identity-security-and-trust.md`, `notifications-and-messaging.md`, `global-and-input.md`, `haptics-sound-and-voice.md`, `surfaces-xr-auto-foldables.md`, `production-craft.md`, and the visual-design/Carbon/GOV.UK/DESIGN.md additions; key pages were read in full during this pass, but re-verify details before exact claims (DESIGN.md is alpha; NN/g articles can be revised).
