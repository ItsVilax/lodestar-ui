# E-commerce Product Discovery — Working Reference

Homepage, category/product listing pages (PLP), on-site search, product detail pages (PDP), product media, reviews, variants, and cross-sell. Extends `commerce-and-subscriptions.md` (which covers cart, checkout, payments, subscriptions) and `data-dense-ui.md` (tables/filters). Grounded in Baymard Institute research (2025–2026 benchmarks), NN/g e-commerce studies, and WCAG 2.2. Checked **December 2026**.

---

## 1. Evidence base (why this matters)

Baymard's 2026 product-page benchmark (155+ leading US/EU sites, desktop/mobile/app; 30,000+ performance scores) reports:
- **52% of desktop sites, 62% of mobile sites, 64% of apps** have "mediocre" or worse product-page UX (Baymard › [Product Page UX Research](https://baymard.com/research/product-page), 2026).
- **57%** of sites don't use buttons for size selection; dropdowns hide sizes until opened.
- **37%** don't provide "in scale" images, though **42%** of users try to judge product size from page images.
- **89%** don't respond to negative user reviews, which shoppers read and interpret as a care signal.
- **44%** don't display/link the return policy from the main product-page content, where **60%** of surveyed shoppers look for it.
- Baymard's accessibility benchmark reports **94%** of top-grossing e-commerce sites benchmarked fail basic WCAG 2.1 AA criteria (Baymard › [Accessibility research](https://baymard.com/research/accessibility)).

NN/g's e-commerce research adds: product pages help users answer questions, compare products, verify customer experiences, and start purchase; product listings need large, consistent, specific, dynamic, inclusive photos; homepages/category pages should streamline paths to products (NN/g › *UX Guidelines for Ecommerce Product Pages*; *UX Guidelines for Ecommerce Homepages, Category Pages, and Product Listing Pages*; *Product Photos on Listing Pages*).

---

## 2. Homepage & category entry

- **Path to products first:** visible category navigation, search, clear shopper-language labels, seasonal/promotional blocks subordinate to product discovery; avoid carousel-only merchandising and generic lifestyle imagery (NN/g › *UX Guidelines for Ecommerce Homepages, Category Pages, and Product Listing Pages*; *Carousel Usability*, reviewed 2026; `marketing-and-public-pages.md` §2).
- **Category/department structure:** match shopper mental models (card sorting/tree testing where uncertain); show subcategories, relevant filters, featured/popular items; don't hide the catalog behind a hamburger on desktop; mega-menus must be keyboard/touch accessible with clear grouping (NN/g › IA/navigation research; `interaction-patterns.md` §1).
- **Promos/trust:** real price/discount terms, shipping/returns links, store/contact info; no fake urgency/scarcity (`commerce-and-subscriptions.md` §4; `interaction-patterns.md` §15).

---

## 3. Product listing pages (PLP / search results)

**Required blocks:** title/category context + result count; search/filter/sort controls; active filter chips + clear all; product cards; pagination/load more; no-results/empty states; help/styling guidance where relevant.

- **Product cards:** consistent image aspect ratio and background; large enough images; product name, price (incl. discounts/currency), rating/review count if real, key variant swatch/size preview, availability/shipping cue where useful; one primary click target (whole card) without competing nested actions; wishlist/quick-add optional and accessible (`interaction-patterns.md` §8; NN/g › *Product Photos on Listing Pages*; Baymard product lists).
- **Images on listings:** large, consistent, specific (show the actual product/color/angle), dynamic/updated (new arrivals/angles), inclusive; avoid generic stock/lifestyle that hides the product (NN/g › *Product Photos on Listing Pages*).
- **Filters & facets:**
  - Facets for real shopper attributes (size, color, brand, price range, rating, availability, features); show counts and disable impossible combos with explanation; multi-select semantics clear; active filters as removable chips; "Clear all"; preserve filters/sort/page in URL/back (`interaction-patterns.md` §9; `data-dense-ui.md` §3; NN/g › *Filters vs. Facets*; *Applying Filters*; *Filter Categories and Values*).
  - Mobile: filter/sort in a modal sheet with explicit "Show N results"/Reset/Apply; keep active summary visible; large touch targets; don't lose filters on close (`interaction-patterns.md` §9; NN/g › *Mobile Faceted Search*).
  - Sort labels in shopper language (Best match, Newest, Price low→high); stable tie-breakers; default sort meaningful.
- **Pagination/scroll:** pagination or "Load more" for catalogs/directories where position/deep-link/back matter; infinite scroll only for exploratory feeds and always with footer/load-more fallback + state restoration; virtualize only if focus/find/AT preserved (`interaction-patterns.md` §8; NN/g › *Infinite Scrolling* tips).
- **Zero/empty states:** no-results restates query, suggests spell corrections/popular categories, offers clear filters; empty category explains and offers alternatives; error/retry; don't show "0 results" with no recovery (`interaction-patterns.md` §5/§9).
- **Loading:** skeleton cards matching layout; keep header/filters stable; avoid layout shift; announce counts (`interaction-patterns.md` §4; `motion-and-states.md` §2.3).

---

## 4. On-site search

- **Entry point:** visible search field in header (not icon-only on desktop; icon with label/accessible name on mobile), persistent on PLP/search pages; search is not a substitute for good navigation (`interaction-patterns.md` §9; Baymard › [Ecommerce Search](https://baymard.com/research/ecommerce-search)).
- **Suggestions/autocomplete:** show query suggestions, categories, products/brands with thumbnails/price, and scoped options; keyboard navigable; debounce; announce counts; allow submit to full results (`interaction-patterns.md` §9; NN/g › *Enriched Site Search Suggestions*).
- **Results:** relevance-ranked with clear sort/filter; show query, count, spelling correction; highlight match context; support synonyms/typos/plurals/diacritics per language; preserve query on back; no-results recovery with alternatives/popular items.
- **Zero results & error:** never dead-end; explain what to try; log zero-result queries for merchandising; error/offline states distinct from zero results (`interaction-patterns.md` §5/§9).
- **Accessibility:** label, combobox/listbox APG behavior, live result count, keyboard reach, focus visible; don't rely on hover previews (`web.md` §3; `accessibility.md`).

---

## 5. Product detail page (PDP)

### 5.1 Layout & hierarchy

- **Layout:** product media + buy box visible early (above the fold on desktop; image gallery + sticky/clear buy action on mobile); product title, price, key variants, availability, shipping/returns cues, primary "Add to cart" button clear; details/reviews/specs below with anchor navigation or well-structured sections. **Avoid horizontal tabs for main product-page sections** — Baymard's 2026 benchmark explicitly covers this pitfall; sticky TOC/collapsed sections/one long page generally serve browsing better (Baymard › product page topics; NN/g › *UX Guidelines for Ecommerce Product Pages*).
- **Buy box:** price + discounts (original/current, currency, unit price if applicable), variant selectors, quantity (direct input + stepper; update price/availability), Add to cart / Buy now hierarchy, availability/stock status (backorder/preorder stated), delivery estimate/location if available, returns/policy link, wishlist/save, secure payment cues; total order cost estimate near buy action (Baymard benchmark notes 67% of sites don't show total order cost estimate near "Buy").
- **Variants:** size/color/material as explicit buttons/swatches where feasible (not only dropdowns); show unavailable combinations with clear styling + text; swatch labels/names accessible; selection reflected in image/title/price/SKU; size guide link near size selector; preserve selection when switching variants where sensible (`products-with-multiple-variants` NN/g; Baymard 2026 variant guidance).

### 5.2 Product media

- **Images:** real product photos covering multiple angles, scale/context shots ("in scale" with familiar object/dimensions), detail/texture, packaging, and use/in-context shots; no misleading renders; consistent style and background; gallery with thumbnails that are clearly signposted/concealed-thumbnail cues, keyboard/swipe nav, zoom (including mobile gesture alternative), image count visible; main image meets LCP constraints (`visual-design.md` §5; Baymard › product images/gallery topics, 2026; NN/g › *Product Photos on Listing Pages*; *Persuasive images*).
- **Video/360:** optional enhancement; controls visible/pauseable/captions; doesn't autoplay with sound; poster frame + fallback image; keyboard accessible (`accessibility.md`; Baymard product video/360 topics).
- **Alt text/accessibility:** descriptive product alt text, not "image1"; gallery controls named; zoom has non-hover path; image text not sole carrier.

### 5.3 Product content, reviews & specs

- **Descriptions:** answer shopper questions in scannable structure — what it is, who it's for, key features/benefits with specifics, dimensions/materials/compatibility, what's in the box, care/warranty; short summary first, details expandable; real product facts, no keyword stuffing (NN/g › *Product Descriptions*; *UX Guidelines for Ecommerce Product Pages*; Baymard description/spec topics).
- **Specifications:** clear table with units, localized measurements, consistent rows; make comparison easy; distinguish missing data explicitly (not blank/zero) (NN/g; Baymard spec sheet topics).
- **Reviews:** rating summary + distribution, filters/sort (recent, rating, verified purchase, with photos), real reviews only, show negative reviews too, respond to negative reviews where brand policy allows (Baymard 2026; NN/g › *UX Guidelines for Ecommerce Product Pages*: show customer experiences even bad ones). Review submission easy, accessible, moderated; no fake/generated reviews (FTC rules; `commerce-and-subscriptions.md` §4).
- **Q&A/FAQ:** real questions, searchable, answer from support/product experts, clear moderation; avoid dead Q&A sections.
- **Shipping/returns/gifting:** link return policy from main product content (Baymard: 60% look there, 44% of sites fail to link); delivery estimates by location, shipping costs/thresholds, gift options/notes; pick-up/store availability if applicable.
- **Cross-sell/related:** relevant complementary/alternative items with clear rationale; recently viewed; don't distract from primary buy action or clutter mobile; limit carousels and make them keyboard/scroll-snap accessible (`visual-design.md` §6; NN/g › *Carousel Usability*; Baymard cross-sell topics).
- **Trust & availability:** real stock status, real-time price/discounts, size/fit help, warranty/returns, contact/support link, payment method icons only if actually supported; no fake countdown timers or invented "only 1 left" (FTC/BEUC/OECD dark-pattern rules).

---

## 6. Cart, quick view, compare, wishlist

- **Add-to-cart feedback:** visible confirmation near button/cart count + optional mini-cart/drawer; don't force navigation to cart on every add; announce changes to AT; preserve PDP state; errors (out of stock/price change) explained before checkout (`interaction-patterns.md` §4; NN/g › *Cart Feedback*; `commerce-and-subscriptions.md` §1).
- **Quick view:** optional for PLP; must be accessible dialog with focus trap/close, all key info (price, variants, stock, shipping) and not hide essential details; avoid for complex/configurable products.
- **Compare:** comparison table for a small number of products/attributes; sticky first column; mobile accessible; avoid when products aren't comparable (NN/g › *Comparison Tables*; `marketing-and-public-pages.md` §4).
- **Wishlist/save:** clear access on listing and PDP; sign-in behavior explained; guest wishlist if supported; no surprise account wall (NN/g wishlist/cart research; `interaction-patterns.md` §11).
- **Cart/checkout** → `commerce-and-subscriptions.md`.

---

## 7. Accessibility, performance & mobile

- **Accessibility:** product grids/cards real headings/links; filters/labels/checkboxes/sliders accessible; gallery controls/zoom/carousel named and keyboard operable; variant swatches have text names/selected state; review stars have text rating; price/discount not color-only; modals focus-managed; 200% zoom/reflow; targets ≥24×24 CSS px (aim 44–48) (`accessibility.md`; Baymard accessibility benchmark shows most e-commerce sites fail WCAG basics).
- **Mobile:** single-column PDP with sticky buy bar that doesn't cover content/safe areas; swipe galleries with buttons/keyboard alternative; filter sheet; thumb-friendly variant buttons; avoid hover-only zoom/actions; test on real phones and slow networks (`interaction-patterns.md` §13–§14; `web.md` §2).
- **Performance:** PLP images responsive/lazy below fold, LCP image prioritized; avoid large carousels/JS; skeletons match grid; INP on filters/search; CLS prevented with image dimensions (`design-engineering.md` §3–§4; `web.md` §2).
- **Localization:** localized prices/currencies/units/sizes/addresses/shipping terms; RTL layout; localized product attributes; don't assume US sizing or address formats (`global-and-input.md`; NN/g › *Sizes & Measurements in Ecommerce*; *Language Switching in Ecommerce*).

---

## 8. Discovery QA checklist

- [ ] Homepage/category gives a clear, accessible path to products; promos don't bury catalog/search.
- [ ] PLP cards consistent/large/informative; price/rating/availability honest; filters/facets show counts, active chips, clear-all, URL state; mobile filter sheet accessible; pagination/load-more preserves position.
- [ ] Search visible, suggestions enriched, keyboard operable, typo/synonym handling, zero-results recovery, errors distinct.
- [ ] PDP puts media + buy box first; no horizontal tabs for main sections; variants as buttons/swatches with unavailable states; size guide; in-scale images; gallery accessible.
- [ ] Description/specs answer real questions with units; no blank-as-zero; reviews real (negative included, responded where policy), no fake social proof.
- [ ] Shipping/returns link from main product content; total cost/delivery cues near buy action; gifting/availability clear.
- [ ] Add-to-cart feedback + mini-cart accessible; quick view/compare/wishlist accessible and optional; no dark patterns.
- [ ] Mobile, 200% zoom, keyboard/screen reader, RTL/locales, slow network/CLS/INP verified; WCAG 2.2 AA pass.
- [ ] Real content/data; nothing invented (prices, stock, reviews, timers).

---

## 9. Sources

- **Baymard Institute**: [Product Page UX Research](https://baymard.com/research/product-page) (2026 benchmark; layout, images/gallery, video/360, buy section, shipping/returns, variations, descriptions, specs, reviews, cross-sell); [Homepage & Category](https://baymard.com/research/homepage-and-category-usability); [Product Lists](https://baymard.com/research/ecommerce-product-lists); [E-commerce Search](https://baymard.com/research/ecommerce-search); [Self-Service](https://baymard.com/research/self-service); [M-commerce](https://baymard.com/research/mcommerce-usability); [Mobile Apps](https://baymard.com/research/mobile-app); [Accessibility](https://baymard.com/research/accessibility); [Checkout](https://baymard.com/research/checkout-usability).
- **NN/g**: *UX Guidelines for Ecommerce Product Pages*; *UX Guidelines for Ecommerce Homepages, Category Pages, and Product Listing Pages*; *Product Photos on Listing Pages*; *Product Descriptions*; *Comparison Tables*; *Enriched Site Search Suggestions*; *Filters vs. Facets*; *Applying Filters*; *Filter Categories and Values*; *Mobile Faceted Search*; *Infinite Scrolling*; *Carousel Usability*; *Cart Feedback*; *Wishlist or Cart?*; *Product Page UX*; *Sizes & Measurements in Ecommerce*; *Language Switching in Ecommerce*.
- **WCAG 2.2** (W3C); FTC/BEUC/OECD dark-pattern baseline (see `commerce-and-subscriptions.md` §4).
- Full URLs: `sources.md` + `sources-extensions.md`.
