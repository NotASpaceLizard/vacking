# Test Plan — S38: Every checkbox needs a real tap target

**STATUS: DONE — Tester's independent formal Playwright pass complete,
2026-09-03, 6/6 PASS, zero defects.** Implemented as a CSS-only change: one
shared rule naming both `.items input[type="checkbox"]` and
`.list-picker-options input[type="checkbox"]` at 44x44px (the comfort
target, not just the 24x24 AA floor) plus `flex-shrink: 0` on the picker
half specifically — self-verified by Developer (17/17 across S37+S38+S39
combined). Superseded the "pending implementation" line below. New
story, 2026-09-03, from QA's Sweep 2, finding MV-2. AC drafted directly in
BACKLOG.md, then **corrected the same day by Developer's sanity check** —
the original "one shared cause" framing is wrong in a way that changes the
required fix, not a nitpick. Reviewed against the corrected row directly,
not the original text.

**Story:** As a user, I want every checkbox in the app to be big enough to
tap reliably on my phone, so that I don't have to zoom in or miss-tap while
packing on the go.

**Acceptance criteria:** see BACKLOG.md S38 row for full verbatim text —
note the row's own root-cause section contains a same-day correction
(compression theory refuted by live measurement); reviewed against the
corrected text.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — confirmed directly against
`style.css`: `.items input[type="checkbox"]` (lines 228-232) is exactly
`width: 1.1rem; height: 1.1rem;` (17.6px at a 16px root, matches
Developer's live measurement exactly); **zero rule anywhere targets
`.list-picker-options input[type="checkbox"]`** — confirmed via full-file
search, not inferred — so that checkbox renders at the bare browser
default.

**Tooling:** Playwright, same setup as S1-S37, plus `page.setViewportSize()`
(S37's sweep pattern, reused here) and `getBoundingClientRect()` for direct
per-element size measurement.

## Testability review summary (for scrum-master / developer)

### Developer's sanity-check findings — independently re-confirmed, not just cited

- **This is two independent gaps, confirmed by direct measurement AND
  direct rule-search, not one shared cause treated as symmetric.**
  Re-confirmed both halves myself before accepting the row's correction:
  (a) `.items input[type="checkbox"]`'s explicit `1.1rem` sizing renders
  at exactly 17.6px with zero compression — the "native rendering
  compresses further" theory has nothing to explain, since the CSS value
  itself is simply too small; this one needs its existing rule's *value*
  changed. (b) `.list-picker-options input[type="checkbox"]` has no rule
  at all — confirmed by searching the whole file for that selector and
  finding zero matches — so it renders at the browser's unstyled default
  (~13x13px in the tested engine); this one needs a *new* rule, not a
  changed one. **Required fix must name both selectors in one rule**,
  since widening only the existing `.items` rule would leave the picker's
  checkboxes completely untouched — this distinction is the single most
  important thing this testability check needs to get right, so TC38.1/
  TC38.2 below test each selector as a fully separate assertion, not a
  combined "checkboxes are big enough" average.
- **Confirmed universal across viewport widths, not something the
  narrow-width sweep needs to re-discover.** QA's own measurement (identical
  at 320/360/375/390) is a fixed-CSS-value fact, not a responsive one —
  independently reasoned through why: neither `rem` sizing nor a total
  absence of a rule responds to viewport width at all. Given this, TC38.1/
  TC38.2 test at exactly 2 widths (one mobile, one desktop) rather than the
  full 6-point sweep S37 needed — a `min-width`-style flex/shrink bug would
  need the full sweep to catch; a fixed-value/absent-rule bug does not, and
  testing it 6 times would add no real coverage.

### Clear enough to test as-is

- **The floor is an explicit, cited number:** WCAG 2.5.8 AA's 24x24px,
  independently confirmed as the correct floor to test against (not the
  44x44 AAA/HIG figure, which the row itself frames as "ideally," not
  required) — TC38.1/TC38.2 assert `>= 24` on both width and height, not a
  specific target value, since the row explicitly leaves the exact chosen
  size to Developer's implementation.
- **Cross-story scope is explicit and narrow** — a global CSS change
  touching two selectors, does not reopen/retest any of S1-S29's own
  already-`Done` status, only their shared visual sizing. Given a
  regression TC (TC38.5) confirming checked/unchecked visual state logic
  is unaffected, since it's cheap to confirm and the row explicitly calls
  out "only size" as the intended blast radius.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC38.1 | Main-list item checkbox reaches the tap-target floor | At 375px (mobile) and 1024px (desktop): measure `.items input[type="checkbox"]`'s own `getBoundingClientRect()` for any rendered item | Both width and height `>= 24px` at both viewport widths |
| TC38.2 | List-visibility picker checkbox reaches the tap-target floor — tested as its own fully independent assertion, not inferred from TC38.1 | Same two widths: measure `.list-picker-options input[type="checkbox"]`'s own `getBoundingClientRect()` for any rendered picker row | Both width and height `>= 24px` at both viewport widths — asserted independently, since this selector had zero rule before the fix and a regression here would not show up in TC38.1 at all |
| TC38.3 | Fix reaches every category of list, not just one sample | Measure the picker checkbox for a PO list, an activity list, a weather list, AND a custom list (all 4 of S22's picker categories) | All 4 measure identically — confirms the fix is a single shared rule, not accidentally scoped to only one category's markup |
| TC38.4 | No layout regression on the app's longest lists at the narrowest tested width | At 320px: inspect Toiletries (30 items) and Milly (29 items) fully expanded | Every row renders on its own line, no horizontal overflow introduced by the larger checkboxes, no visual overlap between adjacent rows |
| TC38.5 | Regression: checked/unchecked visual state logic is completely unaffected by the size change | Check and uncheck a main-list item; check and uncheck a picker checkbox | Line-through/muted-text on check (S3), picker-row behavior (S5/S17) — all identical to already-proven behavior, confirms this is a size-only change |
| TC38.6 | No console/pageerror across the measurement sweep above | Exercise TC38.1-38.4 in one session | None |

## Results (executed 2026-09-03)

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC38.1 | `.items` checkbox size at 390/900 | >= 24x24 at both | 44x44 at both | PASS |
| - | TC38.2 | `.list-picker-options` checkbox size at 390/900, independent of TC38.1 | >= 24x24 at both | 44x44 at both | PASS |
| - | TC38.3 | Picker checkbox size across all 4 categories (essentials/activity/weather/custom) | All 4 identical | all 44x44 | PASS |
| - | TC38.4 | Toiletries (30)/Milly (29) at 320px | No overlap, no row past 320px | 30/29 rows, zero overlap, max-right 287px | PASS |
| - | TC38.5 | Check/uncheck a main-list item and a picker checkbox | State logic unaffected (size-only change) | line-through/none confirmed, picker toggle flipped correctly | PASS |
| - | TC38.6 | Console/pageerror across the sweep | None | none | PASS |

**Result: 6/6 PASS, zero defects.** Independent script:
`c:\tmp\pw-test\vacking-tests-tester-s37-s38-s39-formal.js` (written
independently — selectors/values re-derived directly from `style.css`,
Developer's own script read for reference only; different fixtures used —
"hoodie"/Beach instead of Developer's own first-item/first-checkbox
defaults, and "Mountain Retreat" instead of "Trip A" for the custom-list
category check). Full raw output in S39's own Commands section (shared
script/run).

**Overall verdict:** All 6 test cases pass, zero defects. TC38.1 and
TC38.2 independently re-confirmed as genuinely separate, both passing —
the shared rule correctly reaches both previously-independent gaps (one
too-small, one previously unstyled entirely). 44x44 confirmed live at both
a mobile and a desktop width, with zero regression on the app's two
longest lists at the narrowest tested width. Ready for `Done`.

## Commands run and output

See `test-plans/S39-rename-row-mobile-usability.md`'s Commands section for
the full combined raw output (S37/S38/S39 share one script/run) and the
full regression-baseline breakdown.
