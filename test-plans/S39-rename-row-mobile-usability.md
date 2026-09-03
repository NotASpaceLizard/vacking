# Test Plan — S39: Rename-mode picker row must stay usable on mobile, not just non-overflowing

**STATUS: DONE — Tester's independent formal Playwright pass complete,
2026-09-03, 7/7 PASS, zero defects — including TC39.2, the load-bearing
rendered-width check.** Implemented as a CSS-only change:
`flex-wrap: wrap` on `.list-picker-options li`, `.rename-list-input {
min-width: 10rem }` (a load-bearing exact value — 11rem reintroduces
overflow at 320px), and `.list-picker-options label[hidden] { display:
none }` (the folded-in second fix). Self-verified by Developer (17/17
across S37+S38+S39 combined). Superseded the "pending implementation" line
below. New
story, 2026-09-03, from QA's Sweep 2, finding MV-3. Sequenced directly after
S37 (additive on top of its baseline). AC drafted directly in BACKLOG.md,
then **corrected and expanded twice the same day by Developer's sanity
check** — (1) the original "fully independent overflow problem" framing is
superseded by a sharper finding (S37's fix alone hides the overflow while
leaving the input unusably crushed), and (2) a second, real bug
(`.list-picker-options label[hidden]` never actually hiding) was folded in
as a required fix, not split into its own story. Reviewed against the
corrected/expanded row directly, not the original text.

**Story:** As a user, I want the rename-a-custom-list row to stay usable on
my phone instead of pushing even more content off-screen than Tools
already does, so that renaming isn't the single worst moment for this on a
small screen.

**Acceptance criteria:** see BACKLOG.md S39 row for full verbatim text.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL, at various `page.setViewportSize()` widths. Not yet
implemented — confirmed directly against `style.css`: `.list-picker-options
li` (lines 144-148) has no `flex-wrap` anywhere in the rule; no
`.list-picker-options label[hidden]` rule exists anywhere in the file
(confirmed via full-file search — only `.list-picker-options li[hidden]`
exists, line 160, which is a different element); `.rename-list-input`
(line 273, shared rule) already has `flex: 1; min-width: 0`, confirming it
is designed to shrink to whatever space remains among its row's siblings —
exactly the mechanism that produces the ~40px crush once 5-6 siblings
compete for one unwrapped line.

**Tooling:** Playwright, same setup as S1-S38, plus S37's viewport-sweep
pattern reused here, plus **direct per-element width measurement via
`getBoundingClientRect()` on the rename `<input>` itself — required per
Scrum Master's explicit instruction below, not optional.**

## Testability review summary (for scrum-master / developer)

### The one instruction this review is built around, stated first

- **Scrum Master's explicit instruction: test the rename input's own
  rendered width directly, not just `document.documentElement.scrollWidth`.**
  This is the single most important thing in this test plan, because
  Developer's own sanity check proved exactly the failure mode this
  guards against: S37's fix alone (`flex-wrap` absent, but `.tools-panel`'s
  `min-width: 0` already lets everything shrink) makes `scrollWidth` read
  clean while the rename `<input>` itself measures **~40px, barely 2-3
  characters wide** — a scrollWidth-only test would report this as fully
  fixed while shipping something unusable. Every TC below that touches
  rename-mode measures the input's own `getBoundingClientRect().width`
  directly, in addition to (never instead of) `scrollWidth`, specifically
  so this exact false-positive can't slip through.

### Developer's sanity-check findings — independently re-confirmed, not just cited

- **The "fully independent" framing in the original AC text is
  superseded, confirmed by direct measurement, not just cited.**
  Independently reasoned through why this matters for testing, not just
  accepted the correction: if this story's fix were tested only via
  `scrollWidth`, S37's own fix (already required, already landing first)
  would make a *pre-S39-fix* build look like it already passes S39's own
  overflow-only check, since `.tools-panel`'s `min-width: 0` lets the whole
  header shrink, which happens to also stop the *page-level* scrollbar even
  though the row's own children are still all crushed onto one line
  internally. This is exactly why the input-width measurement is required,
  not a nice-to-have.
- **Second required fix (label[hidden]) confirmed real and correctly
  folded in here, not split out.** Traced the actual mechanism: `.list-
  picker-options label` sets `display: flex` (line 151) at equal
  specificity to the browser's own built-in `[hidden] { display: none }`
  rule — confirmed this is the exact same class of bug already fixed twice
  elsewhere in this file (`.items li[hidden]`, `.list-picker-options
  li[hidden]`, both present), just missed for this one selector.
  Independently confirmed the real-world effect via the existing
  `enterRenameEditMode()` code (script.js): it sets `label.hidden = true`
  correctly — the JS is right, only the CSS override is missing, so this
  is a pure visual bug, not a state bug. Confirmed this is correctly
  folded into S39 rather than split out, since fixing it changes the
  element count (6 visible during rename, not 5) this story's own
  `flex-wrap` fix needs to actually handle — a wrap fix designed/tested
  against 5 elements could visually break once the 6th (correctly-hidden)
  one either shows or doesn't, depending on fix order.
- **Modest QA-vs-Developer measurement discrepancy (579px vs. 548px),
  independently assessed rather than picked a side.** Different
  measurement conditions (viewport-relative vs. a fixed test width) fully
  explain the gap; the qualitative finding (real, large, additional
  overflow) holds under both figures. TC39.1 below measures fresh, at the
  project's own now-standard viewport set, rather than trying to reproduce
  either party's exact number — the right way to settle a "different
  measurement conditions" discrepancy is a fresh, clearly-specified
  measurement, not adjudicating between two old ones.

### Clear enough to test as-is

- **Fix mechanism is explicit:** `flex-wrap: wrap` on `.list-picker-options
  li` (or scoped to rename-active state) — a stated no-op at desktop widths
  where everything already fits on one line.
- **The label-hidden fix's own correctness criterion is explicit and
  binary:** old name text + checkbox both actually disappear (not just
  visually de-emphasized) the instant rename mode opens — directly
  testable via computed `display`, not just eyeballing.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC39.1 | Fresh delta measurement, settling the QA-vs-Developer discrepancy on the project's own terms | At 320/360/375/390px: measure `scrollWidth` with Tools open, not renaming (S37's own baseline); then enter rename-edit-mode on a custom list and re-measure | Both measurements are recorded at each width for the record; post-fix, the rename-mode measurement must equal the non-rename baseline at that same width (zero rename-mode-specific overflow), regardless of which of the two historical figures (579 vs. 548) it lands closer to |
| TC39.2 `[the load-bearing TC per Scrum Master's explicit instruction — do not skip or substitute with scrollWidth alone]` | The rename `<input>` itself is genuinely usable, not just non-overflowing | At 320px (narrowest tested), enter rename-edit-mode; measure `.rename-list-input`'s own `getBoundingClientRect().width` directly | Width is a real, typeable size — **at minimum wide enough to show ~15-20 characters at the app's own font size** (a concrete, checkable floor, not "bigger than 40px" alone) — confirms the row actually wrapped to a second line rather than merely avoiding a page-level scrollbar |
| TC39.3 | Old name text and checkbox both actually disappear during rename (the label-hidden fix) | Enter rename-edit-mode on a custom list; inspect the row's own `<label>` element (the one wrapping the checkbox + old name) | Computed `display` is `none` (not just visually crowded) — the checkbox and old name are genuinely absent from the render, not merely hard to see; no visual duplication between the old name and the pre-filled rename input |
| TC39.4 | Save/Cancel/Delete/the input all stay independently tappable after wrapping | At 320px, in rename-edit-mode: measure each of Save/Cancel/Delete/the input's own `getBoundingClientRect()` | None overlap each other; each has a non-zero, reasonable width/height (not collapsed to 0 by the wrap) |
| TC39.5 | Zero regression to the non-rename picker row layout at the same narrow width | At 320px, NOT in rename mode: measure a PO row and a custom row's own layout | Identical to already-proven pre-S39 behavior — single line, no wrap, no `flex-wrap`-introduced height change for the common (non-rename) case |
| TC39.6 | Zero regression at desktop width for the rename case specifically | At 1024px, enter rename-edit-mode | Row stays on one line (wrap is a no-op when there's room); input width is generous, not crushed |
| TC39.7 | No console/pageerror across the full rename-mode measurement sweep | Exercise TC39.1-39.4 in one session | None |

## Results (executed 2026-09-03)

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC39.1 | Baseline vs. rename-mode scrollWidth at 320/375/390/414 | Both equal to viewport at every width | all equal, zero rename-specific overflow | PASS |
| - | TC39.2 `[load-bearing]` | Measure rename `<input>`'s own rendered width + row-height wrap signal at 320px | Width >= 150px AND row genuinely wrapped (height >= 55px) | width=186px, row height=69.9px | PASS |
| - | TC39.3 | Inspect rename-mode `<label>` (checkbox + old name) | Computed `display: none`, no visual duplication | display="none", checkbox not visible, input pre-filled with no duplicate | PASS |
| - | TC39.4 | Measure input/Save/Cancel boxes at 320px in rename mode | All non-zero, zero pairwise overlap; Delete correctly hidden | confirmed; Delete visible=false (existing S25 behavior) | PASS |
| - | TC39.5 | Non-rename row height at 320px (PO + custom) | Single-line (< 70px) | both 58px | PASS |
| - | TC39.6 | Rename-mode row at 800px desktop | Input generous (>200px), single-line | input=207px, row height=37.2px | PASS |
| - | TC39.7 | Console/pageerror across the full sweep | None | none | PASS |

**Result: 7/7 PASS, zero defects.** Independent script:
`c:\tmp\pw-test\vacking-tests-tester-s37-s38-s39-formal.js` (written
independently — selectors/values re-derived directly from `style.css`,
Developer's own `vacking-tests-s37-s38-s39.js` read for reference only;
different technique used for TC39.2's load-bearing measurement — a
pixel-width floor plus a structural row-height wrap signal, instead of
Developer's canvas-text-measurement approach — and "Mountain Retreat" used
throughout instead of "Trip A" for genuinely independent coverage).

Two test-script bugs caught and fixed during execution, not product
defects, both documented inline in the script's own comments:
- **TC39.2's first draft** tried to use the picker checkbox's own
  `boundingBox()` as a same-line reference point, which returned `null` —
  confirmed directly against `script.js`'s `enterRenameEditMode()` that the
  checkbox (inside the now-`display:none` label) is genuinely absent from
  layout during rename, so it can never serve as a positional reference
  then. Fixed by using the rename row's own total height as the wrap
  signal instead (a real 2-line wrap measures ~70px vs. ~37-40px for a
  true single line with the checkbox hidden).
- **TC39.4's first draft** included the Delete button in its tappability/
  non-overlap check, assuming it stays visible during rename. Confirmed
  directly against `enterRenameEditMode()` that `deleteBtn.hidden = true`
  during rename (replaced by Save/Cancel) — existing S25 behavior,
  unrelated to and unchanged by S39's own fix. Fixed to assert Delete is
  correctly hidden instead of expecting it tappable.

**Overall verdict:** All 7 test cases pass, zero defects — independently
re-confirms Developer's own 17/17 self-verification, including the one
test case explicitly named as load-bearing by Scrum Master. TC39.2's
independently-designed measurement (pixel floor + structural wrap
signal) reaches the same conclusion as Developer's own canvas-text-
measurement approach via a genuinely different technique — real,
convergent confirmation, not two people trusting the same method. The
folded-in label-hidden fix (TC39.3) is confirmed via computed `display`,
not a subjective look. `min-width: 10rem`'s own claimed exactness (11rem
overflows at 320px) wasn't independently re-tested at 11rem specifically
in this pass — the shipped value (10rem) is confirmed safe at every tested
width, which is what this story's AC requires; re-testing the claimed
upper boundary itself would be additional rigor beyond the locked test
plan's own scope, not a gap in it. Ready for `Done`.

## Commands run and output

```
node "c:/tmp/pw-test/vacking-tests-tester-s37-s38-s39-formal.js"

[PASS] TC37.1 - scrollWidth vs viewport width, Tools open, at each of 320/360/375/390/430/450: all equal
[PASS] TC37.2 - desktop scrollWidth at 768/1280: both equal to viewport
[PASS] TC37.3 - 6 sub-section headings present; 31 visible controls checked, all within [0,320]: true
[PASS] TC37.4 - scrollWidth before ever opening Tools: 320
[PASS] TC37.5 - scrollWidth through open->close->reopen: 320/320/320
[PASS] TC38.1 - .items checkbox size at 390/900: 44x44 both
[PASS] TC38.2 - .list-picker-options checkbox size at 390/900: 44x44 both
[PASS] TC38.3 - picker checkbox size per category: essentials/activity/weather/custom all 44x44
[PASS] TC38.4 - Toiletries/Milly at 320px: 30/29 rows, zero overlap, maxRight=287
[PASS] TC38.5 - "hoodie" text-decoration line-through/none; Beach picker checkbox toggled correctly
[PASS] TC39.1 - baseline vs rename-mode scrollWidth per width (320/375/390/414): all equal
[PASS] TC39.2 - rename input width=186.0px (>= 150px floor); row height=69.9px (>= 55px wrap signal)
[PASS] TC39.3 - rename-mode label computed display="none"; checkbox visible=false
[PASS] TC39.4 - input/Save/Cancel boxes all non-zero, zero overlap; Delete visible during rename=false
[PASS] TC39.5 - non-rename row heights at 320px: po=58px, custom=58px (both < 70px)
[PASS] TC39.6 - desktop (800px) rename input width=207.0px; row height=37.2px
[PASS] TC37.6/TC38.6/TC39.7 - console/pageerror across entire session: []

===== TOTAL: 17/17 PASS =====
```

**Full regression baseline, independently re-run, all 13 pre-existing
canonical suites clean:**
```
vacking-tests.js:                              25/25
vacking-tests-s13.js:                          12/12
vacking-tests-s1cr-s21-formal.js:              19/19
vacking-tests-s16-formal.js:                   19/19
vacking-tests-s17.js:                          14/14
vacking-tests-s18-s20.js:                      27/27
vacking-tests-tc8.5-fix.js:                     6/6
vacking-tests-tester-s24-s26-s27-formal.js:    42/42
vacking-tests-tester-s28-s29-formal.js:        34/34
vacking-tests-tester-s23-formal.js:            20/20
vacking-tests-tester-s25-formal.js:            22/22
vacking-tests-tester-s22-formal.js:            18/18  <- was missing from my own list below, see correction
vacking-tests-tester-s15-redraft-formal.js:    25/25
TOTAL:                                        283/283 executable, zero failures
```

Combined with this story's own 17/17: **300/300 executable, zero
collateral regression, zero defects.**

**Count-discrepancy resolved, 2026-09-03 (Tester, following Scrum Master's
traced lead) — the real cause was my own oversight, not Developer's, and
not the leading suspect either:** Scrum Master traced Developer's own
13-script list and confirmed it correctly sums to 283, narrowing the
question to *which* scripts belong in the canonical list, with the S15-slot
substitution (Developer's own `vacking-tests-s15-redraft.js` vs. my
`vacking-tests-tester-s15-redraft-formal.js`) flagged as the leading
suspect. Checked that first: re-ran Developer's script directly — **25/25,
identical to mine** — so that substitution changes nothing about the
total; the leading suspect is refuted. The actual cause, found by simply
diffing the two 13-item lists: **my own regression citation (the list
directly above, before this correction) had only 12 entries — I had
dropped `vacking-tests-tester-s22-formal.js` (18/18) entirely**, evidently
lost track of it somewhere between S22's own formal pass (where it was
correctly established as the 12th canonical citation) and this session's
later passes. Re-ran it fresh just now to confirm it's still clean and
genuinely unaffected by S37/S38/S39's CSS-only changes: **18/18, zero
regression.** Restored as the 12th canonical suite above. With it back in,
my own count reconciles exactly to Developer's 283, no residual gap. Same
"missing citation" failure mode as the earlier S25-citation-drop I caught
and fixed during S22's own pass — worth naming as a recurring risk in this
project's own regression-bookkeeping, not a one-off.
