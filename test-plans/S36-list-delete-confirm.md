# Test Plan — S36: Whole-list delete needs a confirmation gate

**STATUS: DONE — Tester's independent formal Playwright pass complete,
2026-09-03, 6/6 PASS, zero defects.** PO signed off on the proposed
wording as-is; implemented as a `window.confirm()` gate wrapping the
picker Delete button's existing `deleteList(list)` call. This file also
consolidates the full raw output + regression baseline for the whole
S30-S36 batch (all 7 stories share one script/run) — see Commands section
below. New story, 2026-09-03, from QA's first sweep (finding R7 — "the
most 'product decision' of the seven," sequenced last in the batch for
that reason). AC drafted directly in BACKLOG.md; Developer's sanity check
landed clean the same day (single call site, correct gate location
confirmed).

**Story:** As a user, I want a confirmation before an entire list gets
deleted, so that one misclick next to the visibility checkbox I'm actively
using doesn't wipe out a whole list's worth of items without warning.

**Acceptance criteria:** see BACKLOG.md S36 row for full verbatim text.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — confirmed directly:
`buildListPickerOption`'s whole-list Delete button (lines 2042-2045) still
calls `deleteList(list)` directly on click with no `window.confirm()` gate;
contrast confirmed against S20's/S29's own already-gated buttons, which are
unaffected by this story.

**Tooling:** Playwright, same setup as S1-S35.

## Testability review summary (for scrum-master / developer)

### Developer's sanity-check findings — independently re-confirmed, not just cited

- **Exactly one call site, confirmed directly, not assumed.** Re-grepped
  `deleteList(` across the whole file: exactly one call, the picker's
  Delete button (line 2044) — no second path needs the gate. This matters
  for test coverage: a single TC exercising the picker button is sufficient
  to cover 100% of this story's own trigger surface, not just the common
  case.
- **Gate location confirmed as the button's own `click` handler, wrapping
  the call — not inside `deleteList()` itself.** Same structure S20's/
  S29's own confirm gates already use (confirmed by reading both
  directly). This matters for testability because it means Cancel must be
  a true no-op at the point of the click, before `deleteList()` ever runs
  — not a rollback after the fact — so TC36.1 below asserts on
  `packing-deleted-lists-v1` staying completely absent/unwritten after
  Cancel, not just "the list still looks visible."

### Deliberately left open — not guessed at

- **Exact dialog wording is proposed, not final.** Row proposes *"Delete
  the entire '&lt;list name&gt;' list and all its items? You can restore it
  later from the Deleted Items panel."* but flags it for override/PO
  sign-off, same tier as S18/S20/S29/S32's own wording calls. TC36.2 below
  asserts on the properties the final text must have (names the specific
  list, names the recovery path) rather than an exact-match string, so this
  test plan doesn't need a rewrite once the PO answers.

### Clear enough to test as-is

- **Cancel is a true no-op** — explicit in the row's own testability ask,
  directly testable via a full before/after storage snapshot, not just a
  visual check.
- **This does NOT reopen S18's individual-item no-confirm decision or
  S23's three bulk-controls' no-confirm decisions** — explicit cross-story
  scoping statement in the row; given a light regression TC (TC36.5)
  confirming both stay unchanged, since it's cheap to confirm now that the
  distinction is stated.

### A real, required regression-suite consequence this review surfaces — flagged for whoever runs the eventual formal pass, not a defect

- **Every already-passing S28 test case that deletes a list as SETUP for
  an unrelated assertion will need a dialog-accept step added**, or it will
  hang on the new `window.confirm()` the moment this story ships — the row
  itself names this explicitly. Concretely, this affects
  `vacking-tests-tester-s28-s29-formal.js`'s TC28.1/28.2/28.3/28.4/28.5/
  28.6 and others that call the picker's Delete button as a setup step, not
  as the TC's own subject. Not this story's own defect to fix — flagging
  now, before the formal pass, exactly the same "proactive test-staleness
  heads-up" pattern S15's and S22's own testability reviews already used,
  so whoever runs S36's formal pass expects it and updates those call
  sites (wrap each with `autoDialog(page, 'accept', ...)`) rather than
  being surprised by a wall of timeouts mid-run.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC36.1 | Cancel is a true no-op, confirmed via storage, not just visuals | Click a list's Delete button, dismiss/cancel the resulting dialog | `packing-deleted-lists-v1` completely unwritten (still null/absent, not just "doesn't include this list"); the list's section and picker row both stay exactly as before, zero `hidden` change; zero other storage key touched |
| TC36.2 `[wording confirmed 2026-09-03, PO signed off]` | Confirming deletes the list, dialog names the correct list and the recovery path | Click "Skiing"'s Delete button, accept the dialog | Dialog text is exactly *"Delete the entire 'Skiing' list and all its items? You can restore it later from the Deleted Items panel."*; after accepting, Skiing is list-deleted exactly per S28's already-proven mechanics |
| TC36.3 | Dialog names the correct list when multiple lists exist (not a hardcoded/stale name) | With several lists present, delete "Beach" specifically (not the first or last list in DOM order) | Dialog text names "Beach," not any other list — confirms the gate reads the clicked row's own list, not a stale/cached reference |
| TC36.4 | Regression: exactly one call site means exactly one place needs testing for the gate itself | Grep-equivalent structural check: confirm no OTHER control (e.g. any bulk action, any panel button) triggers `deleteList()` without going through this same gate | Only the picker's own per-list Delete button prompts; S23's bulk visibility controls and S19's individual-item Restore/Delete-permanently controls remain fully unconfirmed (unrelated call paths, untouched by this story) |
| TC36.5 | Regression: S18's individual-item delete and S23's three bulk controls stay confirmation-free | Delete a single item (S18); exercise S23's "Select all"/"Deselect all," "Unignore all," "Restore all" | Zero `window.confirm()` dialogs for any of these four — confirms this story's scope is genuinely narrow, not an accidental broadening |
| TC36.6 | No console/pageerror across confirm/cancel scenarios above in one session | Exercise TC36.1-36.3 in one session | None |

## Results (executed 2026-09-03)

| AC # | Test Case | Expected | Actual | Pass/Fail |
|------|-----------|----------|--------|-----------|
| - | TC36.1 | Cancel is a true no-op (full storage snapshot) | byte-identical storage before/after, list stays visible | PASS |
| - | TC36.2 | Confirming deletes the list; dialog names it + recovery path | exact PO-signed-off text, Skiing correctly list-deleted | PASS |
| - | TC36.3 | Dialog names the correct list among several | names "Beach" only | PASS |
| - | TC36.4 | Only the picker's own Delete button prompts | 0 dialogs for Ignore + lists-bulk-toggle | PASS |
| - | TC36.5 | S18 individual-delete + S23's 3 bulk controls stay confirm-free | 0 dialogs across all 4 | PASS |
| - | TC36.6 | 0 console/pageerror | none | PASS |

**Result: 6/6 PASS, zero defects.** Independent script (same file as
S30-S35): `c:\tmp\pw-test\vacking-tests-tester-s30-s36-formal.js`.
Byte-exact confirmation-text assertion against the PO-signed-off string
read directly from `script.js`. Cancel confirmed as a true no-op via a
full before/after storage snapshot, not just a visual check. Confirmed the
gate is scoped to exactly this one call site — S18's individual-item
delete and all three of S23's bulk controls (visibility toggle x2,
"Restore all") remain completely confirm-free. Ready for `Done`.

**Real, required regression-suite fallout found and fixed, exactly as this
story's own testability review predicted in advance — not a surprise, not
a defect in this story:** 4 of Tester's own canonical scripts use the
picker's whole-list Delete button as a SETUP step for unrelated assertions
and had no dialog handler wrapped around it, so Playwright's default
(unhandled dialog = auto-dismiss) silently cancelled every one of them the
moment this story shipped: `vacking-tests-tester-s28-s29-formal.js` (named
in advance by this row's own testability review), plus 2 more found
independently at the same time Developer's own implementation note
independently found them — `vacking-tests-tester-s25-formal.js`
(TC25.16/17/19's own list-delete setup) and
`vacking-tests-tester-s22-formal.js` (TC22.10/22.11/22.14's own list-delete
setup) — plus a 4th, `vacking-tests-tester-s15-redraft-formal.js`
(TC15.14's own list-delete setup), which crashed with a Playwright timeout
rather than a silent wrong-answer, since that TC chains directly into a
`.click()` wait for a "Restore list" button that never appears. **All 4
fixed** by adding a default accept-listener to each script's own
`freshPage()` helper (any TC needing a different mode still calls
`autoDialog()`, which replaces it) — plus 2 genuinely new required
expected-value corrections, not just plumbing: `vacking-tests-tester-
s22-formal.js`'s TC22.14 and `vacking-tests-tester-s28-s29-formal.js`'s
TC28.14 each originally asserted "0 dialogs" for an action that legitimately,
correctly fires exactly 1 dialog now (S36's own confirm) — both updated to
expect 1, with TC28.14 explicitly noting it asserts a deliberate,
correct cross-story supersession of S28's original "no confirm" clause,
not a regression in S28's own already-`Done` scope.

## Commands run and output

```
node "c:/tmp/pw-test/vacking-tests-tester-s30-s36-formal.js"

[PASS] TC30.1 - key=packing-state-v1="null": sections rendered=11; zero new console/pageerror on reload=true
[PASS] TC30.2 - key=packing-ignored-items-v1="null": sections rendered=11; zero new errors=true
[PASS] TC30.3 - key=packing-deleted-items-v1="null": sections rendered=11; zero new errors=true
[PASS] TC30.4 - packing-state-v1="[1,2,3]" (wrong-shape, JSON-valid): sections=11; zero new errors=true
[PASS] TC30.5 - bare-number/bare-string corrupted values: both sections=11, zero new errors
[PASS] TC30.6 - valid checked/ignored/deleted state survives reload unaffected
[PASS] TC30.7 - all 5 already-safe loaders seeded with "null": sections=11, zero new errors
[PASS] TC30.8 - console/pageerror across all S30 scenarios: []
[PASS] TC31.1 - packing-purged-items-v1="null" on load: sections=11; zero errors on load itself
[PASS] TC31.2 - with corrupted purge key, Delete on "soap": zero new errors; own deleted flag set; row hidden
[PASS] TC31.3 - with corrupted purge key, Ignore on "book": zero new errors; own ignored flag set; row hidden
[PASS] TC31.4 - 3 sequential mutating actions with corrupted purge key: zero new errors across all 3
[PASS] TC31.5 - valid purge key round-trip unaffected: purgedFlag=true, gone from panel=true
[PASS] TC31.6 - after recovering from "null" then genuinely purging "soap": real object with soap:true, not null
[PASS] TC31.7 - console/pageerror across all S31 scenarios: none
[PASS] TC32.1 - PO item purge dialog text: "This will permanently delete the item. This can only be undone using one of the reset options below."
[PASS] TC32.2 - promoted item purge dialog text: "This will permanently delete the item, with no way to get it back — not even Factory Reset."
[PASS] TC32.3 - custom-list item purge dialog text: identical to TC32.2's
[PASS] TC32.4 - purge mechanics after PO-item purge: deletedFlag=true, purgedFlag=true, gone from panel=true
[PASS] TC32.5 - S29's own "Restore original items" round-trip: purge flag cleared, row visible again
[PASS] TC32.6 - console/pageerror across all S32 scenarios: []
[PASS] TC33.1 - forecast link href after slow-then-fast race: Fastville's coords (NOT Slowville's)
[PASS] TC33.2 - Rain checkbox after slow-RAINY-then-fast-CLEAR race: false (correct, fresher result applies)
[PASS] TC33.3 - removal-prompt dialogs after slow-still-rainy-then-fast-clear race: exactly 1, reflecting the fresher result
[PASS] TC33.4 - single slow (1200ms) fetch, no race: link + Rain auto-check both correct
[PASS] TC33.5 - informational: link mid-flight=null, link once settled=correct coords
[PASS] TC33.6 - Cold/Snow suppression through the new generation-gated path: Snow=true, Cold=false (suppressed)
[PASS] TC33.7 - console/pageerror across all S33 scenarios: []
[PASS] TC34.1 - seeded collision with built-in "clothes": real Clothes sections=1, "Evil Clothes" rendered=0
[PASS] TC34.2 - non-colliding "Road Trip" entry alongside the colliding one: section=1, picker row=1
[PASS] TC34.3 - collision against weatherTriggered "rain": real Rain sections=1, "Fake Rain" rendered=0
[PASS] TC34.4 - two custom entries sharing an id in one array: first rendered=1, second rendered=0
[PASS] TC34.5 - stored packing-custom-lists-v1 after a skipped collision: byte-identical to seeded value
[PASS] TC34.6 - packing-custom-lists-v1 after Factory Reset, collision present beforehand: null
[PASS] TC34.7 - console/pageerror across all S34 scenarios: []
[PASS] TC35.1 - first all-emoji create attempt: toast visible=true, stored=null, sections=11
[PASS] TC35.2 - second, different all-emoji attempt: toast visible=true, stored=null
[PASS] TC35.3 - rename to all-emoji name, nothing to collide against: toast visible=true
[PASS] TC35.4 - ordinary Latin-character create+rename: both succeed, zero toast
[PASS] TC35.5 - emoji-only temp item name: rendered unchanged, zero toast
[PASS] TC35.6 - console/pageerror across all S35 scenarios: []
[PASS] TC36.1 - Cancel: packing-deleted-lists-v1 and packing-state-v1 both byte-identical before/after; Beach still visible
[PASS] TC36.2 - dialog text: "Delete the entire 'Skiing' list and all its items? You can restore it later from the Deleted Items panel."; packing-deleted-lists-v1 after accept includes "skiing"
[PASS] TC36.3 - dialog text when deleting "Beach" specifically: names Beach only
[PASS] TC36.4 - dialogs fired across Ignore + lists bulk-visibility control: 0
[PASS] TC36.5 - dialogs fired across S18 delete + S23 bulk toggle (x2) + Restore all: 0
[PASS] TC36.6 - console/pageerror across all S36 scenarios: []

===== TOTAL: 47/47 PASS =====
```

**Full regression baseline, independently re-run, all 14 pre-existing
canonical suites clean (including this session's own fixes to the 4
S36-fallout scripts named above):**
```
vacking-tests.js:                              25/25
vacking-tests-s13.js:                          12/12
vacking-tests-s1cr-s21-formal.js:              19/19
vacking-tests-s16-formal.js:                   19/19
vacking-tests-s17.js:                          14/14
vacking-tests-s18-s20.js:                      27/27
vacking-tests-tc8.5-fix.js:                     6/6
vacking-tests-tester-s24-s26-s27-formal.js:    42/42
vacking-tests-tester-s23-formal.js:            20/20
vacking-tests-tester-s37-s38-s39-formal.js:    19/19
vacking-tests-tester-s15-redraft-formal.js:    25/25
vacking-tests-tester-s25-formal.js:            22/22
vacking-tests-tester-s22-formal.js:            18/18
vacking-tests-tester-s28-s29-formal.js:        34/34
TOTAL:                                        302/302 executable, zero failures
```

Combined with this batch's own 47/47: **349/349 executable, zero
collateral regression, zero defects.** `vacking-tests-tester-s37-s38-s39-
formal.js` is folded in here as the newest canonical citation (added after
S37/S38/S39 closed, same convention as every prior story).

**Correction, 2026-09-03 (Tester, same day, not a separate discrepancy to
chase later):** `vacking-tests-tester-s37-s38-s39-formal.js`'s own count
above (19/19) went stale within the same session — 2 more quick Tools-panel
fixes landed right after this pass, got their own light confirmatory check
(TC37.9/TC37.10) folded into that same script, and TC39.1/TC39.5 were
tightened per Scrum Master's direct instruction. That script's real count
is now 21/21, not 19/19 — see
`test-plans/S39-rename-row-mobile-usability.md`'s own "Final tightening
pass" section for the full detail and the correspondingly updated grand
total (**351/351**, not 349). Left the number above as originally written
rather than silently edited, per this project's transparency precedent —
this note is the correction, not a rewrite of the row itself.
