# Marketing & Public Pages — Working Reference

Page-level guidance for homepages, landing pages, product/feature pages, pricing/comparison, about/contact, FAQ, and trust surfaces. Grounded in NN/g research (2003–2026), Baymard e-commerce research, Apple HIG Branding/Images, and WCAG 2.2. Checked **December 2026**. Companion files: `page-archetypes.md` (app pages), `brand-and-art-direction.md`, `content-ux-writing.md`, `ecommerce-product-discovery.md`, `production-craft.md`.

Rules cite their source inline. Workflow/template assembly is *Synthesis*.

---

## 1. What makes a public page credible

- **Design quality signals credibility.** Users judge trustworthiness quickly from visual polish, clear structure, and absence of typos/broken layouts (NN/g › *Trustworthiness in Web Design: 4 Credibility Factors*, 2016).
- **Up-front disclosure beats concealment**: show who you are, what you sell, what it costs (when possible), and how to reach you (NN/g › *Trustworthiness*; *State the Price to Give B2B Sites a Competitive Advantage*; *Show Prices for Common Scenarios*).
- **Content, not chrome.** Homepages should communicate the organization's purpose, reveal content through examples, prompt real actions, and stay simple (NN/g › *Homepage Design: 5 Fundamental Principles*). NN/g's 113 homepage guidelines and repeated audits identify the same failure classes: vague purpose, hidden content, missing search, crowded graphics, unclear links (NN/g › *113 Design Guidelines for Homepage Usability*; *The Ten Most Violated Homepage Guidelines*).
- **Real evidence only.** Use real customers, real reviews, real product screenshots, real metrics with context. No invented logos, testimonials, ratings, or scarcity (see `production-craft.md` §5; `interaction-patterns.md` §15; FTC/BEUC/OECD dark-pattern baseline in `commerce-and-subscriptions.md`).
- **Human craft is a differentiator in the AI era.** NN/g's 2026 article documents AI-fatigued audiences gravitating toward handmade styles — e.g., linocut/naive illustration, risograph, watercolor, hand-lettered type, organic shapes/visible textures with a wabi-sabi acceptance of imperfection — and calls handmade a trust signal (NN/g › *Handmade Designs: The New Trust Signal*, Apr 2026). Use it only if authentic to the product/team, pair with human-sounding copy, test with users, and never use warmth to conceal product weaknesses; accessibility/performance still apply.
- **Trends do not override usability.** NN/g's review of iOS 26 Liquid Glass found crowded/smaller tap targets, lost predictability, changing conventions, and discoverability decline (NN/g › *Liquid Glass Is Cracked, and Usability Suffers in iOS 26*, Oct 2025). Adopt a visual trend only with a contrast/legibility/wayfinding plan and fallbacks (see `visual-design.md` §4).

---

## 2. Homepage / landing page

### 2.1 Page skeleton (adapt, don't paste)

A production public page normally has these *jobs* in some order; omit any section that has no real content (source basis: NN/g homepage/product-page/comparison/FAQ research; *Synthesis* for the consolidated order):

1. **Orientation & navigation** — logo links home, clear top-level nav, visible search where content volume warrants it, skip link, language/region as needed.
2. **Hero / value proposition** — who it is for + what it does + why it matters, in plain language; one primary CTA; supporting product visual or concrete proof. Avoid vague slogans and multiple competing CTAs (NN/g › *Prompt to Design Interfaces*; *Homepage Design: 5 Fundamental Principles*; `content-ux-writing.md`).
3. **Concrete proof / examples** — show the product, outputs, real screenshots, live demo, or customer outcomes instead of describing them abstractly (NN/g › *Homepage Design*: "Reveal content through examples").
4. **How it works / capabilities** — outcome-led feature blocks; each block answers a user question; no decorative filler or repeated cards (NN/g › *Prompt to Design Interfaces*, 2025; *The Custodial Era of UX*, 2026).
5. **Social proof** — named customers, quotes with role/company, case-study metrics with attribution, ratings from a real source. Disclose incentives/editing; never fabricate (NN/g › *Social Proof in the User Experience*; FTC endorsement rules).
6. **Comparison / differentiation** — comparison table when users must weigh a few options across multiple attributes; static for stable facts, dynamic for configurable products; keep it honest and complete (NN/g › *Comparison Tables for Products, Services, and Features*).
7. **Pricing / plans** — show prices whenever possible; if pricing is complex, show representative scenarios and what changes the price; total cost, billing period, renewal/cancellation up front (NN/g › *State the Price*; *Show Prices for Common Scenarios*; `commerce-and-subscriptions.md`).
8. **Objections / FAQ** — answer the real recurring questions from sales/support/search; group and scan; keep current (NN/g › *An FAQ's User Experience Deconstructed*; *FAQs Deliver Value*).
9. **Final CTA + footer** — one clear next action, contact path, legal/privacy/accessibility links, real company identity.

### 2.2 Hero / above the fold

- One primary action per view/region; secondary action visibly subordinate; button label is a specific verb + object (`interaction-patterns.md` §7; `content-ux-writing.md` §3).
- The headline states the outcome; subhead clarifies who/what/how; avoid generic hype and internal jargon.
- **Text over images**: meet 4.5:1 (normal) / 3:1 (large) on the **rendered** background; use scrims, local gradients, solid panels, or repositioning; test at mobile crops and with dynamic content (NN/g › *Ensure High Contrast for Text Over Images*, reviewed Jan 2026; WCAG 2.2 SC 1.4.3).
- **Hero image or carousel**: NN/g recommends considering a static hero image instead of a carousel; carousels add navigation/attention costs and often hide content in later slides. If one is necessary: visible controls, pause/stop, no distracting auto-advance, keyboard/touch accessible, meaningful slide labels, don't put unique essential content only in later slides (NN/g › *Carousel Usability: Effective UI for Content Overload*, reviewed Aug 2026; WCAG 2.2 SC 2.2.2).
- **Photos as content**: images that carry information (real products, real people, places, results) draw attention; purely decorative stock imagery is ignored (NN/g › *Photos as Web Content*, reviewed Aug 2026; `iconography-and-imagery.md`).

### 2.3 Avoid generic AI landing-page patterns

Red flags (derived from NN/g 2025–2026 findings and `production-craft.md` §5):

- Generic neutral sans + bright accent, or purple/blue gradient with glass cards, with no brand rationale.
- "Hero + three feature cards + logo wall + testimonial + pricing + FAQ" pasted as a universal template without domain content.
- Features stated as abstract benefits ("Unlock", "Elevate", "Seamless") instead of concrete tasks/outcomes.
- Fake customer logos, invented ratings/testimonials, fake dashboards or metrics.
- Repeated blocks, oversized low-density cards, single-number vanity cards, decorative illustrations that convey nothing.
- Aggressive pop-ups before value, cookie walls blocking content, dark-pattern pricing or consent (`commerce-and-subscriptions.md` §4; `interaction-patterns.md` §15).

---

## 3. Product / feature pages

- **Anticipate and answer product questions** — what it is, who it is for, what it does, compatibility/requirements, price, delivery, support (NN/g › *UX Guidelines for Ecommerce Product Pages*; *113 homepage guidelines*).
- **Show the actual product**: real UI screenshots/crops at readable size, short task-based video/demo, states relevant to buyers; annotate what they are looking at. If the product is intangible, show outputs/workflows/artifacts instead of abstract shapes.
- **Help users compare**: use a comparison table for a small number of options and multiple attributes; don't use tables for long lists or when attributes don't align (NN/g › *Comparison Tables*). Define units and pricing basis; keep rows scannable; sticky first column on mobile.
- **Start the purchase/start path clearly**: price, plan, primary CTA, total-cost disclosure, guest path, and what happens next.
- **Reviews and Q&A**: show both positive and negative reviews; respond to negative reviews where appropriate — Baymard's 2026 product-page benchmark notes many sites do not respond to negative reviews while shoppers check them (Baymard › *Product Page UX Research*, 2026). Keep moderation/authenticity rules visible.
- **Imagery**: large, consistent, in-scale images; gallery requires multiple image types, zoom and obvious navigation; thumbnail signposting matters (Baymard › product page benchmark, 2026; NN/g › *Product Photos on Listing Pages*).
- **Feature blocks**: tie each capability to a user task/outcome and a real interface excerpt; order by user priority, not org chart. Use progressive disclosure (tabs/accordions/details) for secondary details; don't default-collapse essential info on critical paths (`interaction-patterns.md` §6).

---

## 4. Pricing & plan comparison

- **Show real prices** where commercially possible; B2B buyers rank price as a top information need, and hiding it drives frustration/abandonment (NN/g › *State the Price to Give B2B Sites a Competitive Advantage*; *Show Prices for Common Scenarios*).
- If pricing is complex/custom, give **representative scenarios** with clear assumptions; let users estimate their case (NN/g › *Show Prices for Common Scenarios*).
- State **total cost, billing period, renewal/auto-renewal, trial terms, cancellation/refund terms, usage limits/overage** before purchase (WCAG 3.3.4 context; `commerce-and-subscriptions.md`; FTC/OECD/BEUC dark-pattern baseline).
- Plan tables: 2–4 plans max before overflow/enterprise contact; highlight recommended plan honestly; align feature rows consistently; distinguish included/limited/not included in text + icon/pattern, not color alone; include FAQ below.
- Billing toggle (monthly/annual): current state visible, both prices readable, discount stated factually; don't pre-select a more expensive option or use fake urgency.
- On mobile: single-column plan cards with "compare plans" table as an explicit view; sticky CTA must not obscure content and must respect safe areas.

---

## 5. About, contact & FAQ

- **About**: answer "who are you and why should I trust you?" — organization name, purpose, offering, real team/leadership, location, history/facts, contact path; avoid vague mission prose only (NN/g › *About Us Information on Websites*; *About Us Summaries*).
- **Contact**: provide real channels (email/phone/address/chat) and response-time expectations; minimize required fields; explain data use; handle privacy/consent; test form errors and spam protection without trapping users (`global-and-input.md`; `identity-security-and-trust.md`). NN/g's contact-page research finds contact information hard to find on many sites (NN/g › *Contact Us Pages*).
- **FAQ**: organize by user goal; scannable headings; direct answers first; link to deeper docs; keep answers current and staffed by real support questions; mark last reviewed where useful (NN/g › *An FAQ's User Experience Deconstructed*; *FAQs Deliver Value*). Avoid using FAQ as a dumping ground for legal text or SEO filler.

---

## 6. States, accessibility & localization for public pages

- **States**: loading skeletons for dynamic parts (not full-screen spinner), empty/no-results for search/filters, error with retry, offline/stale content, 404 with search/home/popular links (no stack traces), cookie/consent denied state, JS failure fallback (`interaction-patterns.md` §4–§5; `web.md`).
- **Structure & intent**: one `<h1>`, logical headings, landmarks, descriptive page title, `lang`/`dir`; links look like links (NN/g › *Guidelines for Visualizing Links*, reviewed Mar 2026); buttons vs links (`web.md` §2).
- **Accessibility**: WCAG 2.2 AA as floor — contrast over images, 200% text, 320 px reflow, visible keyboard focus, target size, media captions/transcripts, reduced motion, forms labels/errors (`accessibility.md`).
- **Images**: meaningful alt text; decorative images empty alt; charts have text/table alternative; no essential text baked into images.
- **Localization**: allow 30–40% text expansion; translate real content, prices, dates, legal; use locale APIs; avoid culture-specific imagery/metaphors (`global-and-input.md`; `content-ux-writing.md` §5).
- **Performance**: LCP/INP/CLS targets at p75; preload hero image appropriately, compress/responsive images, defer non-critical scripts, avoid layout shift from banners/web fonts (`web.md` §2; `design-engineering.md`).

---

## 7. Public-page QA checklist

- [ ] Purpose, audience, and one primary task/CTA are clear above the fold on mobile and desktop.
- [ ] Real content/examples/screenshots/data; no lorem ipsum, fake logos, invented metrics/testimonials, or generic AI copy.
- [ ] Trust signals are real and verifiable: identity, pricing/terms, contact channels, reviews, policies.
- [ ] Hero text passes contrast on rendered image/background; no reliance on carousel/auto-play; essential info outside slides.
- [ ] Comparison/pricing tables honest, complete, scannable, mobile-accessible; total costs/renewal/cancellation visible.
- [ ] FAQ/about/contact answer real questions with real channels and response expectations.
- [ ] States covered: loading/empty/error/no-results/404/offline/consent-denied.
- [ ] Accessibility pass (keyboard, screen reader, zoom/reflow, targets, motion, forms, media).
- [ ] Localization/long text/RTL verified; performance budgets met; no dark patterns.
- [ ] Direction is intentional and specific — not a pasted template, copied brand, or generic sans + bright-accent look (`production-craft.md` §5).

---

## 8. Sources

- **NN/g**: *Homepage Design: 5 Fundamental Principles*; *113 Design Guidelines for Homepage Usability*; *The Ten Most Violated Homepage Guidelines*; *UX Guidelines for Ecommerce Product Pages*; *UX Guidelines for Ecommerce Homepages, Category Pages, and Product Listing Pages*; *Comparison Tables for Products, Services, and Features*; *Social Proof in the User Experience*; *Trustworthiness in Web Design: 4 Credibility Factors*; *An FAQ's User Experience Deconstructed*; *FAQs Deliver Value*; *Contact Us Pages*; *About Us Information on Websites*; *About Us Summaries*; *State the Price to Give B2B Sites a Competitive Advantage*; *Show Prices for Common Scenarios*; *Carousel Usability*; *Ensure High Contrast for Text Over Images*; *Photos as Web Content*; *Guidelines for Visualizing Links*; *Handmade Designs: The New Trust Signal* (2026); *Liquid Glass Is Cracked* (2025/2026); *Prompt to Design Interfaces* (2025).
- **Baymard**: Product Page UX Research (2026 benchmark); Homepage & Category; Product Lists; On-site Search; Self-Service.
- **Apple HIG**: Branding, Images, Layout, Writing; **IBM Design Language**: Principles, Illustration, Iconography.
- **WCAG 2.2** (W3C); FTC/BEUC/OECD dark-pattern baseline (see `commerce-and-subscriptions.md`).
- Full URLs: `sources.md` + `sources-extensions.md`.
