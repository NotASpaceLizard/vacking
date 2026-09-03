# Test Plan — S37: Tools dropdown must not cause horizontal page overflow

**STATUS: DONE — Tester's independent formal Playwright pass complete,
2026-09-03, 10/10 PASS, zero defects, including 2 more quick fixes'
light confirmatory check (TC37.9/37.10).** History, kept not deleted: the
original single-fix version (6/6) was superseded by a PO real-device
report finding 2 more real issues Playwright emulation had missed;
Developer's investigation grew that to 4 fixes total (`box-sizing:
border-box`, `.tools-panel { min-width: 0 }`, `header h1 { white-space:
nowrap }`, `.list-picker-options label { min-width: 7rem }` +
ellipsis-truncation), re-verified 8/8 (TC37.1-37.8). **Then two more quick
fixes landed** (opening fade animation; genuine full-width Tools panel at
≤480px) — given the light confirmatory look Scrum Master called for
(TC37.9/37.10), not a fresh testability round. The full-width fix turned
out to also eliminate S39's own residual accepted-tolerance gap entirely —
see `test-plans/S39-rename-row-mobile-usability.md`'s own tightened
TC39.1/TC39.5. See BACKLOG.md's S37 row for the complete sequence. New
story, 2026-09-03, from QA's Sweep 2 (mobile-viewport audit, PO-requested),
finding MV-1. High priority per the PO's own explicit call — this is the
PO's own stated primary use case (phone), failing 100% of the time
exercised.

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
| TC37.7 `[added 2026-09-03, reopen — the exact measurement gap this reopen exists because of]` | The destination input never exceeds its own immediate parent container, not just the page overall | At 320/375/390/500/800px, open Tools and expand "Location & weather": measure `.weather-controls input[type="text"]`'s own `getBoundingClientRect().right` against `.weather-controls`'s own `getBoundingClientRect().right` | The input's right edge never exceeds its parent's right edge, at any tested width (the original page-level `scrollWidth` check could and did miss this — a small, contained overflow with enough surrounding slack doesn't necessarily trip the page's own scrollbar) |
| TC37.8 `[added 2026-09-03, reopen — confirms the original fix's own overshoot is corrected]` | `<h1>` stays on a single line with Tools open, at the widths where it previously wrapped | At 320/375/390/450/500px, open Tools | `<h1>`'s own `getBoundingClientRect()` shows a single-line height (not roughly double it); `scrollWidth` still equals the viewport width at each of these widths (confirms the h1-wrap fix and the overflow fix hold together, not traded off against each other) |
| TC37.9 `[added 2026-09-03, light confirmatory check on a routed-directly quick fix]` | Opening fade animation is genuine and functionally safe (no stuck-open content) | Check `.tools-content`'s computed `display` before opening, its `transition`/settled `opacity`/`transform` after opening, and `display` again after closing | Closed: `display: none`; transition property includes `opacity`/`transform`; once settled (~250ms), `opacity: 1` and an identity transform; after closing: `display: none` again (close stays instant/unanimated by design, not a defect) |
| TC37.10 `[added 2026-09-03, light confirmatory check on a routed-directly quick fix]` | Tools panel is genuinely full-width (not just non-overflowing) at ≤480px when open; collapsed state unaffected | At 320/375/390/414/450/480px, open Tools and compare its own rendered width to a `.packing-list` card's own width (the CSS's own stated "matching" target); separately confirm the collapsed summary stays inline with `<h1>` at 320px | Tools' own width equals a card's width at every tested width (genuinely full-width, matching the body's content width, not just failing to overflow it); collapsed summary unaffected, still inline with `<h1>` |

## Results

**First pass (2026-09-03, against the original single-fix version — superseded, kept for history):**
6/6 PASS (TC37.1-37.6). This is exactly the pass the PO's real-device test
found gaps in — TC37.7/37.8 didn't exist yet. Not reproduced here again;
see git history / this file's own prior state if needed.

**Re-verification against the full 4-fix version (executed 2026-09-03):**

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC37.1 | Re-run unmodified against the 4-fix build | scrollWidth == viewport at 320-450 | all equal | PASS |
| - | TC37.2 | Re-run unmodified | scrollWidth == viewport at 768/1280 | both equal | PASS |
| - | TC37.3 | Re-run unmodified | 6 sub-sections, all controls in-viewport at 320 | confirmed | PASS |
| - | TC37.4 | Re-run unmodified | scrollWidth == 320 pre-Tools-open | 320 | PASS |
| - | TC37.5 | Re-run unmodified | scrollWidth == 320 through cycle | 320/320/320 | PASS |
| - | TC37.6 | Re-run unmodified | 0 console/pageerror | none | PASS |
| - | TC37.7 | Destination input vs. its own parent at 320/375/390/500/800 | Never exceeds parent's right edge | 0px overflow at all 5 widths | PASS |
| - | TC37.8 | `<h1>` single-line at 320/375/390/450/500 with Tools open | Single-line height, scrollWidth clean | height unchanged (34px) at all 5, scrollWidth clean at all 5 | PASS |
| - | TC37.9 | Opening fade animation, functionally safe | display:none closed, opacity/transform transition, settles to 1/identity, display:none again on close | all confirmed | PASS |
| - | TC37.10 | Tools genuinely full-width at ≤480px, collapsed state unaffected | Tools width == card width at every tested width; collapsed stays inline | confirmed at 320-480px (after fixing a 32px body-padding test-script bug, see below); collapsed inline=true | PASS |

**Result: 10/10 PASS, zero defects.** Independently confirms all 4 S37
fixes hold together: `box-sizing: border-box` fully eliminates the
destination-input's own container overflow (TC37.7, 0px at every width
320-800, was a constant 26px before); `header h1 { white-space: nowrap }`
keeps `<h1>` single-line at every width that previously wrapped (TC37.8);
the narrowed `.tools-panel { min-width: 0 }` and the original TC37.1-37.6
all still hold. **Plus the light confirmatory check on the 2 later quick
fixes:** the opening animation is genuine and functionally safe, with the
confirmed edge case (close-side animation causing stuck-open content)
correctly NOT attempted (TC37.9); the Tools panel is genuinely full-width
at every tested mobile width, not just non-overflowing (TC37.10). One
test-script bug caught and fixed before landing clean, not a product
defect: TC37.10's first draft compared Tools' width against `<body>`'s own
raw outer width, which is 32px wider than the body's *content* width (its
own `1rem` padding on each side) — the CSS's own stated intent is
"matching every packing-list card below it," so the fix was to compare
against a `.packing-list` card's own width instead, which correctly
matches at every width. See `test-plans/S39-rename-row-mobile-usability.md`'s Commands
section for the full combined raw output and regression-baseline
breakdown (S37/S38/S39 share one script/run, same consolidation as the
original pass).

## Commands run and output

See `test-plans/S39-rename-row-mobile-usability.md`'s Commands section.
