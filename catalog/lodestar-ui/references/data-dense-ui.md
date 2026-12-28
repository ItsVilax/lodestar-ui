# Data-Dense UI — Working Reference

Tables, filters, bulk actions, dashboards and charts for information-rich products. Grounded in Carbon Design System (IBM), Material 3, Apple HIG charting guidance, Financial Times Visual Vocabulary and Datawrapper guidance; dashboard/bulk-action layout specifics marked *Synthesis* where no vendor rule exists. Checked **December 2026**. Companion files: `visual-design.md` §8 (data viz basics), `interaction-patterns.md` §8–§9.

---

## 1. Choosing the container

| User task | Best fit | Avoid |
|---|---|---|
| Compare values across rows/columns; sort/filter; act on many items | **Data table/grid** | Cards when comparison is primary |
| Browse heterogeneous items (images, summaries) | Cards/list | Tables with tiny text |
| One item's deep detail/edit | Detail pane/page | Cramming everything into the row |
| Non-visual/AT access to table data | Real `<table>`/native table semantics | `div`-grids without semantics |

- Use density modes: comfortable for consumer/mobile, compact for desktop/data tools (Carbon table sizes; Material density). Let users choose density and remember it.
- Prefer **progressive disclosure** (expandable rows, detail panels) over hidden columns when possible; if you need horizontal scroll, make it obvious and keep identity columns pinned.

---

## 2. Table anatomy & behavior

- **Header**: column names, sort affordance (indicator + accessible announcement), optional select-all, sticky header on long lists, optional column settings.
- **Rows**: identity column first, prioritized columns, alignment by data type (text left; numbers/dates right or decimal-aligned; use tabular numerals), truncation only for non-essential content with tooltip/detail access.
- **Selection & bulk actions**: per-row checkbox + header select-all (with indeterminate state); a contextual **bulk action bar** showing count + clear/close + actions; destructive bulk actions require confirmation with count and scope; allow undo where possible. Don't hide row actions behind hover only on touch devices — use an overflow menu button.
- **Filtering**: filter bar separate from global search; show active filters as chips with individual clear + "Clear all"; show result count; preserve filters/sort/page in URL/state on back/refresh.
- **Pagination vs. virtual scroll vs. load more**: pagination for stable shared views/printing; virtualized infinite scroll for logs/feeds (watch focus, Ctrl+F, screen readers); "Load more" when position matters. Show total count when known.
- **Sorting**: default sort meaningful (not arbitrary DB order); clear sort indicator; stable tie-breaker; multi-sort only if users need it.
- **Row actions & detail**: overflow menu with labels where space allows; row click opens detail only if not conflicting with selection/links; keyboard equivalents.
- **Export/print**: clear scope (filtered vs selected vs all), format options, progress/notification for large exports.

### States
- **Loading**: skeleton rows preserving column widths; avoid layout shift.
- **Empty**: distinguish first-use empty (onboarding + create action), filtered no-results (clear filters), cleared state, error.
- **Error/partial**: row-level error vs whole-table error; keep available data visible; retry.
- **Permission-denied**: explain why and how to request access; hide/mask restricted columns rather than silently showing blanks.
- **Long content**: long names/URLs/emails wrap or truncate with access to full value; RTL/locale number/date formats.
- **Live-updating**: announce changes politely; pause updates while editing; highlight changed cells briefly without relying on color alone.

### Keyboard & screen reader
- Grid interaction per WAI-ARIA APG (roving tabindex/aria-grid or native table semantics when read-only); visible focus on cells/rows.
- Announce sort changes, selection count, pagination, loading, and result counts via live regions.
- Checkboxes and header controls have accessible names ("Select row for Invoice 4821", "Select all 25 rows").
- Target sizes ≥24×24 CSS px (aim 44–48 on touch); compact desktop rows still need usable hit areas.

---

## 3. Filters, query builders & search in dense tools

- Separate **global search** (find anything) from **faceted filters** (narrow the dataset) and **saved views** (repeat a configuration).
- Make filter state visible and reversible; show chips; keep complex filters in a panel/drawer, not a single endless dropdown.
- Query builders: validate syntax, autocomplete fields/operators/values, explain errors inline, allow raw-mode toggle, preserve history.
- Server-side filtering/pagination for large datasets; debounce search; show "searching…" vs "no results for 'x'".
- Active filter summary copy: "Showing 42 of 1,208 invoices · Status: Overdue".

---

## 4. Dashboards & charts

### 4.1 Dashboard archetypes & questions

- **Start from the decision/action** each view supports — not from available data. Name the primary question ("Which invoices are at risk today?") and the action that follows (drill into record, contact customer, rebalance capacity). No decorative charts or data wall (`data-dense-ui.md` intro; `production-craft.md` §5).
- **Archetypes:**
  - **Operational/monitoring** — "Is everything healthy now, what needs action?" Show current state, alerts/exceptions, thresholds, trends vs target, time since update, links to act; strong filtering by scope/owner; refresh/polling status.
  - **Analytical/exploratory** — "Why did this change?" Show trends, breakdowns, comparisons, filters/time range, cross-filtering, drill-down, export; preserve exploration state; support saved views.
  - **Executive/summary** — "Are we on track against goals?" Show a small set of outcome metrics with target/comparison and narrative/annotation; link to detail; avoid raw operational noise.
  (Archetypes are *Synthesis* from NN/g dashboard/metric/chart guidance and Carbon/Apple data-viz practices.)

### 4.2 Metrics that earn their place

- One primary question/metric family per view; default to a small set of metrics plus drill-down. **No vanity metrics, chartjunk, or giant single-number cards** that occupy space without enabling a decision; hierarchy must match content priority (NN/g › *Prompt to Design Interfaces*, 2025; `production-craft.md` §5).
- Every metric shows **definition, unit, timeframe, comparison/target, source and freshness**; totals/derived values are consistent with underlying records; avoid unexplained averages that hide segments (NN/g › *Segments, Cohorts, and Funnels* video, Dec 2026; *Data Tables*).
- Show **context** for a number: change vs previous period/target, trend/sparkline, and breakdown path. Don't imply causality from correlation; annotate anomalies/events where known (`visual-design.md` §8).
- Empty/first-run dashboard: explain what will appear, connect data/import/template CTA, clearly labelled sample data; never fake live-looking metrics (`interaction-patterns.md` §5; `production-craft.md` §5).

### 4.3 Layout & hierarchy

- Overview first: primary metric/trend + exceptions/action list above the fold; secondary breakdowns below; group related metrics in clear sections; one card = one question/takeaway. Consistent card anatomy: title/takeaway, timeframe/comparison, chart/values, source/updated, actions (filter/drill/export/menu) (`visual-design.md` §8; `production-craft.md` §3).
- **Preattentive attributes** (color, size, position, orientation) drive what users notice first on a dashboard — use one or two deliberate emphasis cues (e.g., red alert count, position, bold figure) and avoid rainbow color/size noise everywhere; make the priority order match the decision order (NN/g › *Dashboards: Preattentive Attributes*; *5 Principles of Visual Design*).
- Filters (time range, segment, scope) are global and visibly apply to all affected cards; show active filter state and reset; stale/partial data per card is explicit; preserve filter/saved-view state on back (`interaction-patterns.md` §9; `data-dense-ui.md` §3).
- Responsive: reflow to one column on compact; prioritize summary metrics/action list; charts remain legible (not squeezed); tables scroll in labelled regions; touch targets for chart controls; respect safe areas (`visual-design.md` §2; `web.md` §2).
- **Real-time dashboards:** show connection/last-updated/streaming state, pause while editing/hovering, throttle DOM updates, highlight changed values briefly without color-only cues, announce significant alerts politely, allow manual refresh/backoff (`interaction-patterns.md` §4; `accessibility.md` §4).

### 4.4 Chart selection & craft

- **Chart type by data relationship:** line for change over time; bar (horizontal for long labels/ranking) for comparison; stacked bars for part-to-whole over time (few categories); pie/donut only for 2–3 parts of a whole (or ≤5 when parts clearly sum); scatter for correlation (handle overplotting); histogram/dot/box for distribution; diverging bar for deviation; waterfall/Sankey/funnel only for real sequence/flow; map for geography with appropriate projection/choropleth. Follow FT Visual Vocabulary and NN/g *Choosing Chart Types* (`visual-design.md` §8).
- **Honesty & axes:** bar/area start at zero; line charts may use non-zero baselines only when labelled and not misleading; consistent scales/ticks; no 3D/perspective distortion; truncated axes marked; dual y-axes only with explicit justification and clear labelling; show units, time range, timezone, source, freshness (`visual-design.md` §8; FT Visual Vocabulary; Datawrapper).
- **Titles & annotation:** write titles as the takeaway ("Signups grew 24% after launch"), subtitle for context/units; annotate important points/events; direct-label series where clear; legend only when needed; avoid clutter (remove gridlines/borders/data labels that don't help) (NN/g › *Choosing Chart Types*; *Clutter in Charts*; *Datawrapper*).
- **Color:** accessible categorical palette (~6–8 max, with pattern/label fallback); consistent series→color mapping across charts; sequential ramps for magnitude; diverging ramps centered on meaningful midpoint; highlight one series and mute others; never red/green alone; **contrast ≥3:1** for key graphical elements/labels against the actual surface; test color-blind/grayscale (NN/g › *Contrast in Charts*; `visual-design.md` §8; `color-and-theming.md` §7).
- **Labels & numbers:** direct labels preferred; readable legend; tabular numerals; locale-aware number/currency/percent/date/time formatting (`Intl.*`); show missing/null distinctly from zero; handle negatives/log scales clearly (`global-and-input.md`; `visual-design.md` §8).
- **Interaction:** tooltips reveal exact values + units and work with keyboard/touch (not hover-only); visible focus; brushed/linked highlighting only when it clarifies; preserve context on resize; table view/export available; state survives back/refresh (`visual-design.md` §8; `web.md` §2).
- **Every chart** answers: takeaway title, timeframe/comparison, units, source/updated timestamp, action (filter/drill/export).

### 4.5 Dashboard & chart states

- **Loading:** skeleton matching final chart/card layout (not full-page spinner; `motion-and-states.md` §2.3; NN/g › *Skeleton Screens 101*).
- **Empty (no data yet vs no results vs filtered out):** explain cause + action (connect data, widen time range, clear filters) (`interaction-patterns.md` §5).
- **Partial/error:** "Data unavailable for 2 of 6 regions", per-card retry, keep available data visible, stale timestamp; never silently show zero for failed loads.
- **Permission-limited:** explain restriction and how to request access; mask restricted data rather than showing misleading blanks (`data-dense-ui.md` §2; `identity-security-and-trust.md`).
- **Stale/live:** last updated, staleness warning, refresh/retry, loading overlay that doesn't erase existing data (`offline-and-resilience.md`).

### 4.6 Accessibility & audit

- Provide a **text summary** of the chart's takeaway + key values and a **data table** (or downloadable table) alternative; ensure chart container has a descriptive label/heading.
- Keyboard/touch-readable values (not hover-only tooltips); focus order through chart controls; `role="img"` + summary or equivalent for static charts; live regions for updating values/alerts without spam; patterns/labels + sufficient contrast; don't rely on motion for meaning; respect reduced motion (NN/g › *Contrast in Charts*; WCAG 1.1.1/1.4.1/1.4.11/4.1.3; `accessibility.md`).
- Test dashboards at target viewing distance/device (desk vs TV), 200% zoom/reflow, long labels/locales, RTL, dark/HC, low bandwidth, large datasets, and with screen reader/keyboard users (`visual-design.md` §8; `checklists.md` §13).

**Sources for §4:** NN/g *Dashboards: Preattentive Attributes*; *Choosing Chart Types*; *Clutter in Charts*; *Contrast in Charts*; *Data Tables*; *Segments, Cohorts, and Funnels* (video, Dec 2026); *Skeleton Screens 101*; FT Visual Vocabulary; Datawrapper Docs/Academy; [Carbon Data Visualization](https://www.carbondesignsystem.com/building-blocks/data-visualization/overview); Apple HIG › Charting Data; WCAG 2.2.

---

## 5. Performance & scale

- Virtualize long lists/tables carefully (preserve find-in-page/focus/AT behavior); avoid layout shift from images/fonts.
- Avoid re-rendering entire tables on every keystroke; skeleton rows; server-side sort/filter/page.
- Debounce expensive queries; cancel stale requests; show stale-while-revalidate indicators where data may lag.
- Test with large datasets, long strings, 200% zoom, RTL and mobile.

---

## 6. Checklist

- [ ] Container chosen by task (table vs cards vs detail); density appropriate and optionally adjustable.
- [ ] Sort, selection, bulk actions (count, destructive confirm, undo), pagination/loading explained and keyboard-operable.
- [ ] Filters visible/removable, state preserved in URL/back; result counts accurate; empty/no-results/error distinguished.
- [ ] Long content, 200% text, RTL, locale formats, permission-limited views handled.
- [ ] Grid/table semantics and APG keyboard model; live announcements for sort/selection/loading.
- [ ] Charts answer a decision; correct type; accessible palette + non-color cues; takeaway title/timeframe/units/source/freshness; text summary + table alternative; contrast ≥3:1 tested on actual surface.
- [ ] Dashboard archetype/metrics chosen from decisions; no vanity/single-number cards; comparison/target/context shown; preattentive emphasis deliberate.
- [ ] Dashboard states: first-run/empty vs no-results, loading skeletons, partial/error per card, stale/updated timestamp, permission-limited; live updates pausable/announced.
- [ ] Charts: honest axes, direct labels, clutter removed, missing vs zero distinct, locale/timezone formatting, keyboard/touch tooltips + focus, table view/export.
- [ ] Performance at scale verified (virtualization, server queries, skeletons, no layout shift).
- [ ] Export scope explicit; progress/notification for async jobs.

---

## 7. Sources (URLs in `sources.md` + `sources-extensions.md`)

- IBM Carbon — Data table guidelines (updated 2026); Carbon Data Visualization; Carbon design system foundations.
- Material Design — Data tables (M2/M3); Material layout/density guidance.
- Apple HIG — Charting data; Financial Times Visual Vocabulary; Datawrapper Academy/Docs.
- NN/g — *Dashboards: Preattentive Attributes*; *Choosing Chart Types*; *Clutter in Charts*; *Contrast in Charts*; *Data Tables*; *Segments, Cohorts, and Funnels* (video, Dec 2026); *Skeleton Screens 101*.
- W3C WAI-ARIA APG — Grid/Table patterns; WCAG 2.2 (contrast, non-text contrast, reflow, status messages).
