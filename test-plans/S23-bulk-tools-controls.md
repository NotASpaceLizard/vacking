# Test Plan — S23: Bulk controls for the Tools sub-sections without one yet

**STATUS: DONE — Tester's independent formal pass complete, 20/20 PASS, zero
defects, 193/193 regression clean at the time (BACKLOG.md shows `Done`).**
[Doc-sync correction, 2026-09-03, QA finding R9: frozen at "Tester's formal
pass in progress" despite this file's own Results table already showing a
completed, passing run — fixed to match the real state.] Sprint
10, implemented after S28/S29/S25 per the PO's confirmed order. Two earlier
open questions were resolved directly by main on 2026-08-26 (implementation/
UX-detail authority, no PO escalation) — see "Resolved by main's direct
decision" below and QUESTIONS.md. **Pre-execution sync, 2026-09-02:** before
running the formal pass, added **TC23.20** — both Scrum Master and Developer
independently flagged the same real gap: `restoreAll()`'s exclusion of
purged items (S29's own cross-story narrowing on this story, added after
S23's original test-plan draft) had zero test coverage. Confirmed directly
against `script.js` that `restoreAll()` does use the exact `isDeleted && !
isPurged` filter `refreshDeletedPanel()` itself renders with, and that this
is already documented in BACKLOG.md's S23 row (not just the implementation)
before writing the TC.

**Story:** As a user, I want bulk controls in the Tools sub-sections that
don't have one yet, so that I don't have to toggle every list/ignored
item/deleted item one at a time.

**Acceptance criteria:** see BACKLOG.md S23 row (2026-08-26) for full verbatim
text; key clauses quoted inline below.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — confirmed directly against the actual
on-disk `script.js` (no "Unignore all"/"Restore all"/picker bulk-visibility
control exists anywhere yet).

**Tooling:** Playwright, same setup as S1-S20. No network mocking needed
(unlike S16) — this story is pure DOM/storage interaction.

## Testability review summary (for scrum-master / developer)

### Clear enough to test as-is

- **Three controls, one per sub-section, exact placement.** "Show/hide
  lists"' bulk button before its checkbox list; "Ignored items"'/"Deleted
  items"' bulk buttons before their grouped per-list entries, rendered
  unconditionally even when the panel's own empty-state message is showing.
  All explicit, directly testable via DOM-order assertions.
- **"Show/hide lists" bulk control mirrors S6/S7's exact dynamic-label
  pattern.** Same label/click semantics already proven twice in this
  codebase — direct analog, no new mechanic to design a test for.
- **"Show/hide lists" bulk control does NOT special-case `weatherTriggered`
  lists for its own *select-all/deselect-all effect*.** Explicit, and
  explicitly contrasted against S16's default-visibility fallback (which
  does exclude them) — testable as a straight "all 11 lists toggle
  uniformly" assertion.
- **"Unignore all" — scope includes temp items.** Explicit and precisely
  worded: "all sources shown in that panel today (po/permanent via
  `ignoredState`, AND temp via `item.ignored`)". Testable directly — ignore
  one item of each source, click "Unignore all," confirm all three clear.
- **"Restore all" — po/permanent only, temp never applicable.** Explicit,
  and explains why (temp items are never tracked in
  `packing-deleted-items-v1` at all, per S18) — no source-branching nuance
  to test for since there's nothing to branch on.
- **"Restore all" is strictly broader than S20's existing "Restore original
  items."** Explicit contrast already spelled out in the AC itself
  (`source==='po'`-only vs. every source) — directly testable by pairing
  against S20's own existing TC20.2 setup (a promoted-then-deleted item):
  S20's action should leave it deleted; S23's should restore it.
- **No `window.confirm()` on any of the three.** Explicit, consistent with
  the AC's own stated reasoning (non-destructive/reversible, same class as
  their individual per-row equivalents). Testable as a clean absence check.
- **All three buttons always-visible/enabled regardless of current state.**
  Explicit, same precedent as S7/S20. Testable directly.

### Resolved by main's direct decision (2026-08-26)

Both came from cross-checking this story's text against S16's own,
already-shipped implementation directly (read `dismissedWeatherLists`'s
actual mechanics in `script.js` rather than reasoning from the AC alone) —
same kind of check that caught S17's double-disclosure and S20's
live-update gaps by reading one story's wording against a sibling story's
real, already-built behavior instead of in isolation.

1. **Bulk visibility control's interaction with dismissal-tracking —
   resolved asymmetrically, not symmetrically as originally guessed.**
   Bulk **deselect** must extend `dismissedWeatherLists` tracking exactly
   like the individual checkbox's own `change` handler does — every
   `weatherTriggered` list the bulk action forces off gets registered as
   dismissed, so a later auto-trigger doesn't silently re-add it. Rationale
   (main): the AC's own "unambiguous manual intent" language argues for
   extending the protection to a deliberate "clear everything" gesture, not
   skipping it. Bulk **select**, however, does **not** need the same
   treatment — checking a weather list via the bulk button is consistent
   with what an auto-trigger would do anyway, so there's no "fighting the
   user" conflict on that side to guard against; a stale dismissal flag left
   behind on an already-checked box is behaviorally inert regardless (the
   flag only ever matters when deciding whether to *auto-check* something
   currently unchecked). TC23.6 (deselect-side) needed no change — it was
   already written to the confirmed reading. TC23.7 (select-side) rewritten
   below to test the resolved asymmetric behavior rather than the originally
   -guessed symmetric one.
2. **"Unignore all"/"Restore all" global-label recompute — confirmed yes to
   both, a documentation oversight in the AC, not a real open question.**
   Every other bulk-state-change in this app already recomputes both the
   affected list's own label and the global one; there was never a reason
   to think these two would be the exception. TC23.9/TC23.13 already written
   to this reading — no change needed.

### Light confirmatory pass against Developer's sanity-check findings (2026-09-02)

Requested at the same tier as S27's earlier light-touch review (Sprint 10's
own log entry) — a quick check of this already-locked test plan against
Developer's four real pre-implementation findings (now folded into
BACKLOG.md's S23 row as required AC), not a full re-review. Checked each of
the four against all 16 existing TCs individually rather than assuming
coverage:

1. **Data-first "is everything visible" check** (`LISTS.every(isVisible)`,
   never a DOM/checkbox snapshot) — **real gap, no existing TC exercises
   this.** TC23.1-TC23.4 only ever check the label against lists that already
   existed when Tools first rendered; none cover a list added *after* the
   picker/bulk button already exist (the same shape of case TC24.13 named for
   S24, just from the other direction — this story is what TC24.13 itself was
   waiting on). Added **TC23.17** below.
2. **"Unignore all"/"Restore all" built once as siblings of the panel content
   div, never placed inside it** — **real gap.** TC23.10 only checks the
   refresh count *during the bulk action's own click*, not whether the button
   survives an unrelated *later* refresh of the same panel (exactly the
   failure mode a wrongly-nested button would hit — it'd work once, then
   vanish the next time anything else changes that panel). Added **TC23.18**
   below.
3. **"Unignore all" must use the exact `isIgnored && !isDeleted` filter, not a
   raw `isIgnored` check** — **real gap.** TC23.9's setup (one po/one
   permanent/one temp ignored item, none also deleted) can't distinguish the
   two filters — a raw-check implementation would pass TC23.9 exactly as
   written today. Added **TC23.19** below, using a dual-state (ignored AND
   deleted) item as the discriminating case.
4. **Both bulk handlers must call `updateRowHidden()` per item, not just flip
   the flag** — **under-specified, not a full gap.** TC23.9 already asserts
   "rows un-hide" and TC23.12 already implies restoration is visible, but
   neither says *how* that's checked; a flag-only implementation (flag
   cleared, `hidden` attribute never touched) could plausibly pass an
   Actual-column reading that only confirms the item disappeared from its
   panel rather than reappearing in its list. Tightened TC23.9's and
   TC23.12's Expected columns in place to require asserting the row's own
   `hidden` attribute directly (same discipline S17's self-verification used
   for its own exact-position check) rather than a looser "restored"/"un-hide"
   reading — no new TC needed for this one.

No AC-level ambiguity found — all four findings are already correctly
reflected in BACKLOG.md's S23 row; this pass is purely about closing gaps in
what the *test cases themselves* exercise. **Result: 3 new TCs (TC23.17-19),
2 existing TCs tightened (TC23.9, TC23.12), 0 rewritten, 0 removed.** Still
not executed — implementation hasn't started (S23 remains queued behind
S24/S28-S29/S25 in the PO's priority order).

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC23.1 | "Show/hide lists" bulk control exists, correctly placed, dynamic label | Open Tools | A button appears before the checkbox list in the "Show/hide lists" sub-section; label reads "Select all" or "Deselect all" depending on current picker state |
| TC23.2 | Clicking forces all 11 lists to the resulting end state, uniformly (no weatherTriggered special-casing) | From a mixed picker state, click the bulk button | All 11 checkboxes (incl. Rain/Cold/Snow) end up in the same state; `packing-visible-lists-v1` reflects it with one save call, not eleven |
| TC23.3 | Label recomputes from all 3 named event sources | (1) toggle one picker checkbox individually; (2) click the bulk button itself; (3) trigger a weather auto-show (route-mock a RAINY fixture, per S16's existing pattern) | Label correctly reflects the picker's current state after each of the 3 triggers, without a reload |
| TC23.4 | Label recompute after the bulk click also correctly re-derives `setListVisible`'s existing empty-state/global-label side effects | Bulk-deselect all 11 lists | `.empty-state` becomes visible; S7's global control label updates to "Select all" (vacuous empty-scope default, same as today) |
| TC23.5 | No confirmation dialog | Click the bulk button in either direction | Zero `dialog` events |
| TC23.6 | Bulk-deselect routes through the same dismissal-tracking logic as an individual uncheck (resolved 2026-08-26: required) | Route-mock RAINY, enter a destination (Rain auto-checks); click the picker's bulk "Deselect all" (forces Rain off along with everything else); route-mock RAINY again for a second destination | Rain stays unchecked after the second fetch — the bulk action gave Rain the same "don't re-force this" protection an individual uncheck already has |
| TC23.7 | Bulk-select does NOT need to clear a prior dismissal — resolved 2026-08-26 as an intentional asymmetry, not a gap (checking a weather list via bulk-select is consistent with what an auto-trigger would do anyway, so there's no "fighting the user" conflict on this side) | Dismiss Rain (uncheck it individually after an auto-trigger); click the picker's bulk "Select all" (re-checks Rain along with everything else) | Rain ends up checked, same as any other list forced on by the bulk action — whether or not a stale `dismissedWeatherLists.rain` flag is left behind internally is not asserted, since main confirmed it's behaviorally inert either way (only matters when deciding whether to auto-check something currently *unchecked*) |
| TC23.8 | "Ignored items" bulk control exists, correctly placed, renders even when empty | Open Tools with zero ignored items | "Unignore all" button present before the (empty) grouped entries, coexisting with the "No ignored items." message |
| TC23.9 | "Unignore all" clears every ignored item across every list/source in one action, recomputes both per-list and global labels (resolved 2026-08-26: both required, documentation oversight in the AC); per-item `updateRowHidden()` call, not just a flag flip (tightened 2026-09-02 per Developer's finding 4) | Ignore one po item, one permanent item, one temp item, across 2 different lists (each list otherwise fully checked); click "Unignore all" | All 3 items' rows un-hide — asserted directly via each `<li>`'s own `hidden` attribute (not just Playwright's `.isHidden()`, which would also reflect S5's separate list-visibility hidden state), confirming `updateRowHidden()` actually ran per item, not just a flag flip; `packing-ignored-items-v1` entries cleared for the po/permanent ones (temp's `item.ignored` also false, never touches storage); both affected lists' labels recompute AND the global label recomputes |
| TC23.10 | "Unignore all" is a single combined UI update, not a refresh-per-item | Ignore 3 items, click "Unignore all" | `refreshIgnoredPanel()` effectively runs once for the whole action (panel ends in the correct final state; no intermediate flicker required for correctness, though this is an implementation efficiency detail more than a strictly test-observable one) |
| TC23.11 | "Deleted items" bulk control exists, correctly placed, renders even when empty | Open Tools with zero deleted items | "Restore all" button present before the (empty) grouped entries, coexisting with the "No deleted items." message |
| TC23.12 | "Restore all" restores every deleted item regardless of source (po AND permanent) — contrast with S20's po-only "Restore original items"; per-item `updateRowHidden()` call, not just a flag flip (tightened 2026-09-02 per Developer's finding 4) | Delete a genuine po item AND a promoted-then-deleted permanent item; click "Restore all" | Both restored: `packing-deleted-items-v1` cleared for both AND each item's own `<li>` `hidden` attribute is directly confirmed `false` in the main list (not inferred from panel disappearance alone) — unlike S20's TC20.2, which leaves the promoted one deleted |
| TC23.13 | "Restore all" recomputes both per-list and global labels (resolved 2026-08-26: both required, same as TC23.9) | Delete the one unchecked item in an otherwise-fully-checked list, click "Restore all" | List's label flips correctly; global label also recomputes if that list is currently displayed |
| TC23.14 | No confirmation dialog on "Unignore all"/"Restore all" | Click each | Zero `dialog` events |
| TC23.15 | All three buttons always-visible/enabled regardless of state | Empty picker scope (all lists deselected); zero ignored items; zero deleted items | All three buttons still present, visible, enabled — no conditional hide/disable layer |
| TC23.16 | No console/pageerror during any bulk action | Exercise all three bulk controls in both directions | None |
| TC23.17 | Bulk visibility control's "is everything visible" computation is data-first (`LISTS.every(isVisible)`), not a stale DOM/checkbox snapshot — added 2026-09-02 per Developer's finding 1 | With Tools already open and the bulk button already rendered once, create a new custom list (S24) that defaults visible via `setListVisible(newId, true)`; without closing/reopening Tools, check the bulk button's current label | Label still correctly reads "Deselect all" only if the new list (plus every pre-existing one) is visible — i.e. it reflects live `LISTS` membership, not whatever set of checkboxes existed at the moment Tools/the button were first built |
| TC23.18 | "Unignore all"/"Restore all" are built once as siblings of their panel's content div, never placed inside it — survive an unrelated later refresh of the same panel, not just their own bulk click — added 2026-09-02 per Developer's finding 2 | Ignore one item; open Tools, confirm "Unignore all" is present; ignore a second, different item (triggers another `refreshIgnoredPanel()` unrelated to the bulk button itself); re-check the panel. Same setup mirrored for "Restore all"/`refreshDeletedPanel()` with two separate deletes | "Unignore all"/"Restore all" are still present and functional after the second, unrelated refresh — a button wrongly nested inside the content div (wiped+rebuilt every refresh) would have vanished at this point |
| TC23.19 | "Unignore all" iterates using the exact `isIgnored(...) && !isDeleted(...)` filter, not a raw `isIgnored` check — added 2026-09-02 per Developer's finding 3 | Ignore item A (po source) normally; ignore item B (po source, different list), then also delete item B (dual-state — per S18, B now shows only in the Deleted panel, not the Ignored panel); open the Ignored panel (confirm only A is listed, not B, per existing S18 behavior) and click "Unignore all" | A's ignored flag clears (unignored, row un-hides in its list). B's ignored flag is untouched (stays `true` underneath, per S18's dual-state guarantee) — a raw `isIgnored` check would have incorrectly cleared B's flag too, even though B was never visible in the panel the button was clicked from |
| TC23.20 `[added 2026-09-02, pre-execution sync — flagged independently by both Scrum Master and Developer]` | "Restore all" excludes purged items, using the exact `isDeleted(...) && !isPurged(...)` filter `refreshDeletedPanel()` itself renders with (S29's cross-story narrowing on S23, postdates this story's original AC/test-plan draft — confirmed already folded into BACKLOG.md's S23 row directly, not just the implementation) | Delete a permanent item, purge it via "Delete permanently" (S29, confirm Yes), then click "Restore all" | Item stays purged/absent from the Deleted panel, NOT restored — `packing-deleted-items-v1` entry for it stays `true` (untouched, same as before the click); `packing-purged-items-v1` entry stays `true`; item does not reappear in the main list (row stays hidden) |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC23.1 | Open Tools, inspect "Show/hide lists" | Bulk button before checkbox `<ul>`, dynamic label | count=1, order confirmed before UL | PASS |
| - | TC23.2 | Mixed picker state, click bulk button | All 11 lists forced uniform, one save | allChecked=true, 11 in storage | PASS |
| - | TC23.3 | Toggle checkbox / bulk click / weather auto-show | Label recomputes from all 3 sources | all 3 transitions confirmed | PASS |
| - | TC23.4 | Bulk-deselect all 11 | Empty-state shows; global label "Select all" | both confirmed | PASS |
| - | TC23.5 | Click bulk button both directions | 0 dialogs | 0 | PASS |
| - | TC23.6 | Auto-show Rain, bulk-deselect, re-fetch still-rainy | Rain stays unchecked (dismissal extended) | false | PASS |
| - | TC23.7 | Dismiss Rain individually, bulk-select | Rain re-checked (asymmetric, no dismissal-clear needed) | true | PASS |
| - | TC23.8 | Open Ignored panel, empty | "Unignore all" present, coexists with empty-state | both confirmed | PASS |
| - | TC23.9 | Ignore po+permanent+temp across lists, click "Unignore all" | All 3 rows un-hidden (direct attr), storage cleared, both labels recompute | all confirmed | PASS |
| - | TC23.10 | Ignore 3, click once | Single combined update, correct final state | 3→0, empty-state shown | PASS |
| - | TC23.11 | Open Deleted panel, empty | "Restore all" present, coexists with empty-state | both confirmed | PASS |
| - | TC23.12 | Delete po + promoted-then-deleted permanent, click "Restore all" | Both restored (direct attr), unlike S20's po-only | both confirmed true | PASS |
| - | TC23.13 | Delete last unchecked item in a list, click "Restore all" | Per-list label flips, global recomputes | Select→Deselect→Select | PASS |
| - | TC23.14 | Click "Unignore all"/"Restore all" | 0 dialogs | 0 | PASS |
| - | TC23.15 | Zero visible/ignored/deleted | All 3 buttons visible+enabled | all true | PASS |
| - | TC23.16 | Exercise all 3 bulk controls | 0 console/pageerror | none | PASS |
| - | TC23.17 | Create a list after Tools/button already rendered | Label stays data-first correct, no stale snapshot | confirmed | PASS |
| - | TC23.18 | Trigger an unrelated panel refresh after opening each panel | Both bulk buttons survive (siblings, not rebuilt) | both survive | PASS |
| - | TC23.19 | Dual-state (ignored+deleted) item excluded from "Unignore all" | Only non-dual-state item cleared; dual-state item's flag untouched | confirmed | PASS |
| - | TC23.20 `[added pre-execution]` | Purge a deleted permanent item, click "Restore all" | Stays purged/deleted, not restored | deletedFlag/purgedFlag both stay true | PASS |

**Result: 20/20 PASS, zero defects.** Independent script:
`c:\tmp\pw-test\vacking-tests-tester-s23-formal.js` (written independently —
selectors/behavior re-derived directly from current `script.js` before
writing, not copied from Developer's own `vacking-tests-s23.js`, though that
script was read for reference; several fixtures deliberately varied —
Toiletries/Skiing/Running/Hiking alongside Clothes/Electronics — for
genuinely independent coverage). One tester-script bug caught and fixed
during execution, not a product defect: TC23.16's first draft bulk-toggled
visibility twice (select-all then deselect-all) and left every list hidden,
including the ones the rest of the TC needed to click into — fixed by
adding a third bulk click to restore visibility before interacting with any
item row. Full raw output below.

**Overall verdict:** All 20 test cases pass, zero defects. All four of
Developer's original sanity-check findings (TC23.17-19, plus TC23.9/23.12's
tightened `hidden`-attribute assertions) independently re-proven, not taken
on Developer's self-verification word. TC23.20 (the purged-items exclusion
both Scrum Master and Developer flagged as a real, previously-uncovered
interaction) also confirmed clean. Full regression baseline independently
re-run: all 9 canonical suites clean — `vacking-tests.js` 25/25,
`vacking-tests-s13.js` 12/12, `vacking-tests-s1cr-s21-formal.js` 19/19,
`vacking-tests-s16-formal.js` 19/19, `vacking-tests-s17.js` 14/14,
`vacking-tests-s18-s20.js` 27/27, `vacking-tests-tc8.5-fix.js` 6/6,
`vacking-tests-tester-s24-s26-s27-formal.js` 40/40 (1 N/A) [corrected 2026-09-03 from a mislabeled "41/41" - QA finding R10; the sum here already used 40, only the label text was wrong - see test-plans/S24-custom-lists.md for the full reconciliation, incl. the since-landed TC24.13 fix that makes the script's CURRENT total 42/42],
`vacking-tests-tester-s28-s29-formal.js` 31/31 (3 N/A) — **193/193 total,
zero collateral regression.** No open defects. Ready for `Done`.

## Commands run and output

```
node "c:/tmp/pw-test/vacking-tests-tester-s23-formal.js"

[PASS] TC23.1 - bulkButtonCount=1 label="Select all" subsectionOrder=["H2.","BUTTON.bulk-action-btn","UL.list-picker-options","FORM.create-list-form"]
[PASS] TC23.2 - allChecked=true boxCount=11; packing-visible-lists-v1.length=11
[PASS] TC23.3 - fullyVisible="Deselect all"; afterUncheck="Select all"; afterRecheck="Deselect all"; afterBulkClick="Select all"; beforeAuto="Select all"; rainChecked=true; afterAuto="Deselect all"
[PASS] TC23.4 - emptyStateVisible=true; globalLabel="Select all"
[PASS] TC23.5 - dialogs across two bulk clicks=0
[PASS] TC23.6 - Rain checked after bulk-deselect + a second still-relevant fetch=false
[PASS] TC23.7 - Rain checked after individual dismiss + bulk select-all=true
[PASS] TC23.8 - "Unignore all" count=1, coexists with empty-state=true
[PASS] TC23.9 - rowsUnhidden: soap=true perm=true temp=true; storageCleared: soap=true perm=true; skiingLabel="Select all" globalLabel="Select all"
[PASS] TC23.10 - entriesBefore=3 afterSingleClick=0 emptyStateNow=true
[PASS] TC23.11 - "Restore all" count=1, coexists with empty-state=true
[PASS] TC23.12 - directHiddenAttr: soap=true promotedPerm=true; storageCleared for both
[PASS] TC23.13 - hikingLabel before="Select all" afterDelete="Deselect all" afterRestoreAll="Select all"
[PASS] TC23.14 - dialogs across Unignore-all+Restore-all=0
[PASS] TC23.15 - lists(v=true,e=true) unignore(v=true,e=true) restore(v=true,e=true)
[PASS] TC23.16 - consoleErrors=[] pageErrors=[]
[PASS] TC23.17 - label before="Deselect all"; after creating a new self-visible list="Deselect all"
[PASS] TC23.18 - Unignore-all: before=1 afterUnrelatedRefresh=1 enabled=true; Restore-all: before=1 afterUnrelatedRefresh=1
[PASS] TC23.19 - only A listed=["soap..."]; A cleared+unhidden=true/true; B's flag untouched underneath=true
[PASS] TC23.20 - before: deletedFlag=true purgedFlag=true; after "Restore all": deletedFlag=true purgedFlag=true (untouched); rowStillHidden=true; goneFromPanel=true

===== TOTAL: 20/20 PASS =====

--- Regression baseline (9 canonical suites, independently re-run) ---
vacking-tests.js:                              25/25
vacking-tests-s13.js:                           12/12
vacking-tests-s1cr-s21-formal.js:               19/19
vacking-tests-s16-formal.js:                    19/19
vacking-tests-s17.js:                           14/14
vacking-tests-s18-s20.js:                       27/27
vacking-tests-tc8.5-fix.js:                      6/6
vacking-tests-tester-s24-s26-s27-formal.js:     40/40 (1 N/A) [corrected 2026-09-03 from a mislabeled "41/41" - QA finding R10; the sum here already used 40, only the label text was wrong - see test-plans/S24-custom-lists.md for the full reconciliation, incl. the since-landed TC24.13 fix that makes the script's CURRENT total 42/42]
vacking-tests-tester-s28-s29-formal.js:         31/31 (3 N/A)
TOTAL:                                         193/193, zero failures
```

**Overall verdict:** Not yet executed — testability review complete, all 19
test cases now have firm, unambiguous expected values. Both original AC-level
clarifications this review surfaced (bulk visibility control's interaction
with `dismissedWeatherLists`; global-label recompute scope for "Unignore
all"/"Restore all") were resolved directly by main on 2026-08-26 — see
"Resolved by main's direct decision" above and QUESTIONS.md. Item 1 resolved
*asymmetrically*, not as originally guessed: bulk-deselect must extend
dismissal-tracking, but bulk-select does not need to (TC23.7 rewritten to
match; TC23.6 needed no change). Item 2 resolved as a straight yes to both
(TC23.9/TC23.13 needed no change). A separate, later **light confirmatory
pass (2026-09-02)** checked this plan against Developer's four real
sanity-check findings (now locked into BACKLOG.md's S23 row as required AC)
and added TC23.17-19 plus tightened TC23.9/TC23.12 to close three real
test-coverage gaps and one under-specification — see "Light confirmatory
pass" above for the full per-finding breakdown. Everything else in the AC is
concrete and directly testable, largely because it's modeled tightly on
S6/S7's already-proven dynamic-label pattern and S10/S12/S18/S19/S20's
already-proven ignore/delete/restore mechanics. **AC and test plan both now
fully locked — no blockers remain, ready for implementation whenever S23's
turn comes up in the priority queue.**

## Commands run and output

(To be filled in at execution time — no build exists yet.)
