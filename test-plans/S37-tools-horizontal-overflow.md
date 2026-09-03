# Test Plan — S37: Tools dropdown must not cause horizontal page overflow

**STATUS: DONE — Tester's independent formal Playwright pass complete,
2026-09-03, 6/6 PASS, zero defects.** Implemented as a CSS-only change
(`header > * { min-width: 0; }`), self-verified by Developer (17/17 across
S37+S38+S39 combined). Superseded the "pending implementation" line below. New
story, 2026-09-03, from QA's Sweep 2 (mobile-viewport audit, PO-requested),
finding MV-1. High priority per the PO's own explicit call — this is the
PO's own stated primary use case (phone), failing 100% of the time
exercised. AC drafted directly in BACKLOG.md; Developer's sanity check
landed clean the same day, live-measured against the real page, fix
candidate already applied and re-measured clean. Reviewed against that
locked row directly.

**Story:** As a user, I want the Tools dropdown to open without causing the
page to scroll horizontally, so that opening Tools on my phone (my primary
way of using this app) doesn't push content off-screen every single time.

**Acceptance criteria:** see BACKLOG.md S37 row for full verbatim text.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL, at various `page.setViewportSize()` widths. Not yet
implemented — confirmed directly against the on-disk `style.css`: no
`min-width: 0` rule exists anywhere touching `.tools-panel` or `header`'s
children generally (`header .tools-panel` at line 59 only sets
`margin-bottom: 0`); `header` itself (lines 27-33) is unchanged from the
row's own citation.

**Tooling:** Playwright, same setup as S1-S36, plus `page.setViewportSize()`
for the mobile-width sweep — genuinely new territory for this project's own
test suite (every prior test ran at Playwright's default desktop
viewport), so the sweep pattern itself is worth getting right once, for
S38/S39 to reuse.

## Testability review summary (for scrum-master / developer)

### Developer's sanity-check findings — independently re-confirmed, not just cited

- **Root cause confirmed directly against `style.css`, not just the row's
  prose.** Re-read `header` (lines 27-33, flex row, `justify-content:
  space-between`) and confirmed no rule anywhere sets `min-width` on
  `.tools-panel` or any `header` child — the browser's flex default
  (`min-width: auto`, i.e. "don't shrink below your content's own intrinsic
  minimum") is what's actually driving the overflow, not a bug in any
  existing rule. Independently confirmed `.list-picker-options label`'s own
  `min-width: 0` (line 157) is a *different*, already-fixed layer one level
  deeper — this story's gap is specifically one level up, on `.tools-panel`
  itself.
- **QA's own breakpoint figures are exact, not estimated — worth testing
  against precisely, not just "small vs. not small."** 450px `scrollWidth`
  pegged at every width from 320-440px, clean at 450+. This gives a sharp,
  reproducible pass/fail line rather than a fuzzy "seems better" check.
- **Fix candidate already applied and re-measured by Developer, confirmed
  a clean no-op at desktop (600px unchanged before/after)** — this
  testability check independently re-verifies both the fixed-narrow-width
  case AND the desktop no-op case, not just one or the other.

### Clear enough to test as-is

- **Exact repro is mechanical:** open Tools, read
  `document.documentElement.scrollWidth`, at each of the widths QA already
  measured (320/360/375/390/430/450/600).
- **The row's own testability ask is explicit and complete:** zero overflow
  at 375px and up at minimum, Tools' own content stays usable (not just
  non-overflowing) at the narrowest tested width, zero desktop regression.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC37.1 | Zero horizontal overflow with Tools open at every mobile width tested | At each of 320/360/375/390/430/450px: set viewport, open Tools, read `document.documentElement.scrollWidth` | `scrollWidth` equals the viewport width at every one of these 6 widths (zero overflow) — a real regression-catching floor, not just "375 and up" |
| TC37.2 | Zero overflow at desktop width (no-op confirmation) | At 600px (and 1024px for a second, wider desktop data point): open Tools, read `scrollWidth` | `scrollWidth` equals the viewport width at both — confirms the fix is a genuine no-op where nothing was broken before |
| TC37.3 | Tools' own content stays usable at the narrowest width, not just non-overflowing | At 320px, with Tools open: inspect each of the 6 sub-sections | All 6 sub-section headings and their interactive controls (checkboxes, buttons, inputs) are present, not clipped by `overflow: hidden`, and each control's own bounding box is fully within the 320px viewport width |
| TC37.4 | Overflow is absent even before Tools is ever opened (regression floor) | At 320px, fresh load, Tools never opened | `scrollWidth` equals 320 — confirms this story doesn't paper over the open-Tools case while leaving some other pre-existing overflow untouched |
| TC37.5 | Fix holds across a full open/close/reopen cycle, not just the first open | At 320px: open Tools, confirm clean; close Tools; reopen Tools; confirm still clean | `scrollWidth` returns to/stays at 320 through the full cycle — no cumulative layout drift from repeated toggling |
| TC37.6 | No console/pageerror across the viewport sweep | Exercise TC37.1-37.2's full sweep in one session | None |

## Results (executed 2026-09-03)

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC37.1 | scrollWidth at 320/360/375/390/430/450, Tools open | Equal to viewport at every width | all 6 equal | PASS |
| - | TC37.2 | scrollWidth at 768/1280, Tools open | Equal to viewport (no-op) | both equal | PASS |
| - | TC37.3 | Inspect Tools' content at 320px | 6 sub-sections, all controls within viewport | 6 present, 31 controls all within [0,320] | PASS |
| - | TC37.4 | scrollWidth at 320px, Tools never opened | Equal to 320 | 320 | PASS |
| - | TC37.5 | Open/close/reopen Tools at 320px | scrollWidth stays 320 throughout | 320/320/320 | PASS |
| - | TC37.6 | Console/pageerror across the sweep | None | none | PASS |

**Result: 6/6 PASS, zero defects.** Independent script:
`c:\tmp\pw-test\vacking-tests-tester-s37-s38-s39-formal.js` (written
independently — selectors/values re-derived directly from `style.css`,
Developer's own `vacking-tests-s37-s38-s39.js` read for reference only;
different desktop-width data points used for genuinely independent
coverage). Full raw output below.

**Overall verdict:** All 6 test cases pass, zero defects. Independently
re-confirms Developer's own 17/17 self-verification for this story's own
6 TCs specifically. `header > * { min-width: 0; }` eliminates overflow at
every tested mobile width (320-450px) with zero desktop regression (768px,
1280px). Ready for `Done`.

## Commands run and output

See `test-plans/S39-rename-row-mobile-usability.md`'s Commands section for
the full combined raw output (S37/S38/S39 share one script/run) and the
full regression-baseline breakdown.
