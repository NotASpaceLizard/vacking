# Test Plan — S15: Trip-length auto-quantity

**STATUS: Formal pass complete, 2026-09-02 — 26/26 PASS, zero defects,
239/239 full regression clean. Ready for `Done`.** Sprint 15.
The pre-2026-09-02 content this file once had entirely replaced the old
sprint-4/5-era draft (badge-vs-rows still open, default/invalid-input
undecided, developer sanity check not yet run) — per BACKLOG.md's own S15
row, that draft was superseded historical context, not a base to patch.
Developer's sanity check landed clean 2026-09-02 (three confirmations, one
required-shape finding). **Both gaps this review flagged are now resolved
and folded into BACKLOG.md's S15 row directly, confirmed by Scrum Master,
verified landed before this file was updated:** (1) Factory Reset now also
clears `packing-trip-length-v1`, required, same completeness bar every
prior key was held to. (2) A corrupted/missing/non-positive stored value at
load time now falls back to the default (7) in every case, required,
generalized the same way S16's own `defaultVisibleListIds()` covers all
three of its synthesized-default branches. TC15.20/TC15.21 needed no
changes — both were already written to these exact readings.

**Pre-execution sync, 2026-09-02 (before running the formal pass):**
Developer implemented and self-verified S15 (25/25), and while doing so
found and fixed a real bug in already-`Done` S28 code: `restoreList()` only
recomputed a row's `hidden` attribute for items in the delete-time
swept-set, not every current item — harmless for S28 alone (nothing before
S15 could add a brand-new item to a list after it was already list-deleted),
but S15's own trip-length grow is the first mechanism that can, and those
new rows never got un-hidden on restore. Fixed by recomputing `hidden` for
every current item on restore, re-verified against both S28/S29 formal-pass
scripts with zero regression. **Independently re-confirmed directly against
the current `script.js` before adding a TC for it** (not taken on the report
alone) — `restoreList()`'s `sweptIds.forEach` no longer calls
`updateRowHidden` inline; that call moved to its own separate
`list.items.forEach` pass over every current item. Added **TC15.26** to
cover the exact scenario this fix addresses (grow trip length while a list
is list-deleted, then restore, confirm the new row is correctly visible).

**Story:** As a user, I want to specify my trip length in days, so that the
app can auto-calculate quantities for items that scale with trip length
(e.g. underwear, socks).

**Acceptance criteria:** see BACKLOG.md S15 row (2026-09-02, fresh planning
round) for full verbatim text; key clauses quoted inline below.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — independently confirmed directly
against the actual on-disk `script.js` (grepped
`scalesWithTripLength`/`trip-length`/`tripLength`/`TRIP_LENGTH`: exactly one
hit, a comment in S16's own `weatherTriggered` note mentioning it by analogy
— no real code, no `packing-trip-length-v1` key anywhere). Matches
Developer's own "clean-slate" sanity-check finding, not taken on that report
alone.

**Tooling:** Playwright, same setup as S1-S25. No network mocking needed —
pure DOM/storage interaction.

## Testability review summary (for scrum-master / developer)

### Developer's sanity-check findings — independently re-confirmed, not just cited

- **(a) `createItemRow` is the sole main-list item-row builder/registrar.**
  Confirmed directly: every other `document.createElement('li')` in the file
  (inside `refreshIgnoredPanel`/`refreshDeletedPanel`/`buildListPickerOption`)
  is a separate, display-only surface, not a parallel row builder. A
  regenerated scaling row calling `createItemRow` again on regrow is safe by
  construction.
- **(b) Shrink must reuse `deleteItem`'s temp-item-removal shape** (splice
  from `list.items`, remove the `<li>`, delete the `itemRowsByListId` entry).
  Read `deleteItem` directly: **both its branches (temp and non-temp) end
  with an unconditional `updateListControlButton`/`updateGlobalControlButton`/
  `refreshIgnoredPanel`/`refreshDeletedPanel` call** — reusing this exact
  shape for shrink means a shrunk-away row's stale entry in either panel
  gets cleaned up automatically, by construction, not as a separately-stated
  requirement. (This resolves what would otherwise have been a real gap —
  the AC never explicitly says shrink must refresh either panel, the way
  S25's rename AC explicitly did — but the *required* shape it does name
  already implies it.) TC15.13 below proves this behaviorally rather than
  taking the "implied by construction" reasoning on faith.
- **(c) Clean-slate confirmed independently** (see "Deliverable" above) —
  this is a fresh build, nothing to rework, no partial/stale state to worry
  about in any test's setup.

### Clear enough to test as-is

- **Trip-length input, default 7, persists via `packing-trip-length-v1`,
  commits on blur/Enter (reusing S16's Enter-calls-blur pattern), floor of 1
  with silent snap-back on an invalid commit, no hard ceiling.** All
  explicit, all directly testable.
- **Only CLOTHES' `underwear`/`socks` scale, N individual rows not a badge,
  everything else stays fixed-quantity.** Explicit, directly testable as a
  regression check against every other item across all 11 lists.
- **Shrink removes highest-numbered rows; grow appends new unchecked ones at
  the end; recomputes immediately, no reload.** Explicit, directly testable.
- **Generalized state-preservation** (checked/ignored/deleted/purged all
  survive a shrink-then-regrow, keyed by the stable `socks-N`/`underwear-N`
  id, never JS object identity) and **shrink must never prune the underlying
  storage entries for removed rows.** Both explicit, both directly testable
  via storage-key reads, not just visible symptoms.
- **S6/S7 label recompute is a 4th trigger** — CLOTHES' own label always
  recomputes on a trip-length change; the global label only if CLOTHES is
  currently part of the visible scope. Explicit, directly testable.
- **Tools placement: 2nd sub-section, after "Show/hide lists," before
  "Location & weather."** Explicit, directly testable via DOM order.
- **Cross-story points (1)-(3), (6)** — S18/S19 individual delete/restore on
  a scaling row, S28 list-delete sweeping scaling rows like any other item,
  S29 purge behaving identically, S16/S21 zero interaction (no scaling items
  exist on any weather/activity list) — all regression-shaped, directly
  testable now against already-shipped mechanics.

### Deliberately not given a dedicated TC (confirmed non-issue by construction)

- **Cross-story point (4) — S23 has zero interaction** (its bulk controls
  are list-visibility-level, trip-length changes are item-count-level, no
  intersection). Given a light regression TC anyway (TC15.23) since S23 now
  exists to check against, but not treated as a real risk area.
- **Temp-item id collision with `socks-N`/`underwear-N`.** S8's temp-item
  ids are generated independently of any name-based scheme (confirmed at S8's
  own original sanity check) — a user-added temp item literally named
  "socks" can't collide with a scaling row's id. Non-issue by construction,
  no dedicated TC.

### Two real gaps found by this review — both resolved 2026-09-02 (Scrum Master, same day)

1. **Factory Reset never mentioned clearing `packing-trip-length-v1`.**
   Independently confirmed directly against the current `factoryReset()`:
   it clears 9 keys today (the original 5 plus S16's destination, S24's
   custom lists, S28's two keys, S29's purge key) — every one of those five
   *later* keys got an explicit "S_ amendment" comment at the point it was
   added. S15's AC had no equivalent line. This wasn't a stylistic gap:
   S20's own AC frames Factory Reset as "back to exactly the pristine...
   first-load state," and pristine first-load state has trip length unset
   (defaulting to 7 for display purposes) — leaving the key uncleared would
   mean a user who set trip length to, say, 14 still sees 14 rows of
   socks/underwear after a "reset to pristine." **Resolved: Factory Reset
   also clears `packing-trip-length-v1`, required, same completeness bar
   every prior new key has been held to.** Folded into BACKLOG.md's S15 row
   directly; TC15.20 needed no change since it was already written to this
   reading.
2. **Load-time handling of a corrupted/invalid stored value was
   unaddressed** — the AC's clamp rule was stated only for a live *commit*,
   not for what loads on a fresh page load if the raw stored value is
   somehow invalid (e.g. `0`, a negative number, or non-numeric JSON —
   plausible via manual `localStorage` tampering or a future bug elsewhere,
   same category of edge case S16's own three synthesized-default branches
   were generalized to cover for `packing-visible-lists-v1`). **Resolved:
   falls back to the default (7) in every one of those cases, required,
   generalized the same way S16's `defaultVisibleListIds()` handles all
   three of its branches consistently.** Folded into BACKLOG.md's S15 row
   directly; TC15.21 needed no change since it was already written to this
   reading.

### Proactive test-staleness heads-up, not a defect

- **S15's Tools sub-section reorder will make S16/S19/S20's own already-shipped
  formal-pass scripts' sub-section-order assertions stale**, the identical
  shape of fallout S16's own original position-2 insertion already caused
  once before (documented in SPRINT_LOG.md's sprint 9 entry). Not a blocker
  to this story — flagging now so whoever runs S15's own formal pass expects
  it and updates the affected assertions as part of that pass's regression
  sweep, not surprised by it mid-run.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC15.1 | Trip-length input exists, correctly placed (2nd sub-section, flat `<h2>`-only) | Open Tools | A "Trip length" sub-section appears immediately after "Show/hide lists" and before "Location & weather"; contains a plain `<input type="number">`, no inner `<details>` disclosure |
| TC15.2 | Default 7 before ever set | Fresh load, no `packing-trip-length-v1` key | Input shows `7`; CLOTHES renders exactly 7 `socks-N`/7 `underwear-N` rows |
| TC15.3 | Persists via `packing-trip-length-v1` | Set trip length to 5, reload | `packing-trip-length-v1` = `5`; input and row count both restored after reload |
| TC15.4 | Renders as N individual checkable rows, not a badge | Set trip length to 4 | Exactly 4 separate checkable `<li>` rows each for underwear and socks (ids `underwear-1`..`underwear-4`, `socks-1`..`socks-4`), each with its own checkbox — not a single row with a quantity badge |
| TC15.5 | Every other item stays fixed-quantity (regression) | Set trip length to several different values (1, 10, 30) | Every other CLOTHES item (shirts, workout shirts, pants, shorts, workout shorts, hoodie, sunglasses, normal shoes, workout shoes) and every item on every other list stays exactly as currently specified — no scaling, no count change |
| TC15.6 | Commits on blur/Enter, not per-keystroke | Type a new value without blurring, check rows; then blur/press Enter | No row change while mid-typing; rows update only once committed (same S16 Enter-calls-blur pattern, not a separate commit path) |
| TC15.7 | Shrinking removes the highest-numbered rows, recomputes immediately | From 7, shrink to 3 | `socks-4`..`socks-7` and `underwear-4`..`underwear-7` gone from the DOM immediately, no reload; `socks-1`..`socks-3`/`underwear-1`..`underwear-3` untouched |
| TC15.8 | Growing appends new unchecked rows at the end, recomputes immediately | From 3, grow to 6 | `socks-4`..`socks-6`/`underwear-4`..`underwear-6` appended at the end, all unchecked, no reload |
| TC15.9 | Shrink-then-regrow preserves checked-state, keyed by stable id not object identity | Check `socks-2`, shrink to 1 (removing `socks-2`), then grow back to 3+ | `socks-2` reappears still checked — the fresh `createItemRow` call on regrow picks up the persisted flag via the unchanged id string |
| TC15.10 | Generalization: shrink-then-regrow preserves ignored-state (S10) | Ignore `underwear-3`, shrink to 1, regrow to 3+ | `underwear-3` reappears still ignored (hidden in the main list, listed in the Ignored panel) |
| TC15.11 | Generalization: shrink-then-regrow preserves deleted-state (S18) | Delete `socks-3`, shrink to 1, regrow to 3+ | `socks-3` reappears still deleted (hidden in the main list, listed in the Deleted panel with Restore/Delete-permanently available) |
| TC15.12 | Generalization: shrink-then-regrow preserves purged-state (S29) | Delete then purge `underwear-4`, shrink to 2, regrow to 4+ | `underwear-4` reappears still deleted AND still purged (absent from the Deleted panel per S29's "deleted AND NOT purged" filter, but its own `packing-deleted-items-v1`/`packing-purged-items-v1` entries both still `true`) |
| TC15.13 | Shrink reuses `deleteItem`'s exact shape, including its unconditional panel-refresh calls — proves the implied behavior, not just cites the reasoning | Ignore `socks-2` and delete `underwear-2` (each now shown in its respective panel), then shrink trip length below 2 (removing both rows) | Both entries disappear from their panels immediately (no stale entry left over from before the shrink) — confirms the shrink handler actually calls `refreshIgnoredPanel()`/`refreshDeletedPanel()`, not just that it theoretically should |
| TC15.14 | Regrown row built via the shared `isRowHidden` — correctly hidden if CLOTHES is list-deleted (S28) at grow time | List-delete CLOTHES (S28), then (with it still deleted) grow trip length from 3 to 5 | The new `socks-4`/`socks-5`/`underwear-4`/`underwear-5` rows exist with `hidden=true` (list-deleted), not incorrectly visible; restoring CLOTHES afterward reveals them correctly |
| TC15.15 | Shrinking never prunes underlying storage entries for removed rows — direct storage-key check, not a visible symptom | Check `socks-3`, shrink to 1 (removing it from the DOM) | `packing-state-v1.clothes['socks-3']` is still `true` in storage, read directly — untouched despite the row's absence from the DOM |
| TC15.16 | S6 per-list label recompute (4th trigger) | Fully check CLOTHES (all fixed items + all N scaling rows at current length), then grow trip length | CLOTHES' own "Select all"/"Deselect all" label flips from "Deselect all" to "Select all" the instant new unchecked rows appear, no reload |
| TC15.17 | S7 global label recompute — conditional on CLOTHES' own visibility | Repeat TC15.16's setup twice: once with CLOTHES currently visible, once with CLOTHES currently hidden (S5) | Global label recomputes when CLOTHES is visible; stays unaffected when CLOTHES is hidden (out of the currently-displayed scope) |
| TC15.18 | Floor of 1 — invalid commit snaps back to the last valid value | From a value of 5, commit `0`, then a negative number, then an empty value (each separately) | Each invalid commit reverts the input's displayed value back to `5` (the last valid value, not clamped to `1`); no error UI; row count stays at 5 throughout |
| TC15.19 | No hard ceiling enforced | Commit a large value (e.g. 30) | Accepted as-is — 30 rows each for underwear/socks, not silently capped or rejected |
| TC15.20 `[reading confirmed 2026-09-02 — see testability review]` | Factory Reset also clears `packing-trip-length-v1` | Set trip length to 14, run Factory Reset | `packing-trip-length-v1` absent/cleared after the resulting reload; input and row count both reset to the default (7) |
| TC15.21 `[reading confirmed 2026-09-02, secondary — see testability review]` | Corrupted/invalid stored value at load time falls back to the default | Manually set `packing-trip-length-v1` to an invalid raw value (e.g. `"-3"` or `"abc"`) via `localStorage`, then load the page | Input shows `7` (same default a missing key gets); 7 rows each for underwear/socks; no console error |
| TC15.22 | Cross-story: `scalesWithTripLength` never applies via any non-hardcoded path | Add a temp item named "socks" to Electronics (S8); create a custom list (S24) and add an item named "underwear" to it | Neither new item scales with trip-length changes — each stays a single fixed row regardless of trip-length value, confirming the flag is keyed to the two hardcoded CLOTHES items specifically, never a name match |
| TC15.23 | Cross-story: zero interaction with S23's bulk controls (regression) | Change trip length, then exercise S23's picker "Select all"/"Deselect all" | Bulk visibility toggle behaves identically regardless of trip length; no error, no unexpected row-count side effect |
| TC15.24 | Regression: Tools sub-section order is now 5 sub-sections plus Trip length inserted at position 2 | Open Tools, inspect sub-section order | Show/hide lists, Trip length, Location & weather, Ignored items, Deleted items, Reset options — in that exact order |
| TC15.25 | No console/pageerror across all trip-length interactions exercised in one session | Exercise commit/shrink/grow/invalid-input/cross-story paths above in one session | None |
| TC15.26 `[added 2026-09-02, pre-execution sync — real S28 bug Developer found/fixed while implementing S15]` | Growing trip length while CLOTHES is list-deleted (S28) injects a brand-new row that must correctly un-hide on restore, not just the delete-time swept-set | List-delete CLOTHES (S28); with it still deleted, grow trip length from 3 to 5 (creating `socks-4`/`socks-5`/`underwear-4`/`underwear-5`, which never existed at delete time so can't be in the swept-set); restore CLOTHES via "Restore list" | The new rows (`socks-4`/`socks-5`/`underwear-4`/`underwear-5`) are correctly visible (`hidden=false`) after restore, same as every pre-existing row — confirms `restoreList()` recomputes `hidden` for every current item, not just the delete-time swept-set |

## Results (executed 2026-09-02)

Pre-execution sync note (kept for the record): AC and test plan were locked
before this run; implementation had landed and been self-verified by
Developer (25/25); Developer's own implementation separately surfaced and
fixed a real bug in already-`Done` S28 code (`restoreList()` only recomputed
`hidden` for delete-time swept-set items, not every current item), for which
TC15.26 was added below before this execution. Full detail on that fix and
on the regression-script staleness this pass also uncovered/fixed is in the
"Regression-script maintenance" note beneath the results table.

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC15.1 | Open Tools, inspect sub-section order/input | Trip length is 2nd, flat h2-only, `input[type=number]` | order confirmed, no inner `<details>` | PASS |
| - | TC15.2 | Fresh load | Input=7, 7 underwear + 7 socks rows | input="7", both counts=7 | PASS |
| - | TC15.3 | Set 4, reload | Persists via `packing-trip-length-v1` | stored=4, restored after reload | PASS |
| - | TC15.4 | Set 5 | N individual rows, own checkbox each | 10 scaling ids present, 5 distinct checkboxes | PASS |
| - | TC15.5 | Change trip length 2/15/8 | All other items unaffected | 9 fixed Clothes items + Electronics count unchanged throughout | PASS |
| - | TC15.6 | Type without blur, then blur | No change until commit | unchanged mid-typing, updates on blur | PASS |
| - | TC15.7 | Shrink to 2 | Rows 3+ removed immediately | gone=0 remaining above 2, 4 rows kept | PASS |
| - | TC15.8 | Grow 2→5 | New rows appended, unchecked, visible | all present/visible/unchecked | PASS |
| - | TC15.9 | Check row 5, shrink to 2, regrow to 6 | Checked-state survives by id | still checked after round-trip | PASS |
| - | TC15.10 | Ignore row 4, shrink/regrow | Ignored-state survives | hidden + listed in Ignored panel | PASS |
| - | TC15.11 | Delete row 6, shrink/regrow | Deleted-state survives | hidden + listed in Deleted panel w/ Restore+Purge | PASS |
| - | TC15.12 | Delete+purge row 5, shrink/regrow | Purged-state survives | both flags true, absent from panel | PASS |
| - | TC15.13 | Ignore+delete rows, then shrink past them | Panel entries clean up live | both entries gone, no stale rows | PASS |
| - | TC15.14 | List-delete Clothes, grow, restore | New rows hidden then correctly revealed | both confirmed | PASS |
| - | TC15.15 | Check row 4, shrink | Storage entry untouched despite DOM absence | direct read confirms `true` | PASS |
| - | TC15.16 | Fully check Clothes, grow | Per-list label flips live | Deselect all → Select all | PASS |
| - | TC15.17 | Same, with Clothes visible vs. hidden | Global label recomputes only when visible | both cases confirmed | PASS |
| - | TC15.18 | Commit 0 / -5 / empty | Snaps back to last valid value | all reverted to 6, row count stable | PASS |
| - | TC15.19 | Commit 25 | Accepted, no ceiling | input/rows=25 | PASS |
| - | TC15.20 | Set 11, Factory Reset | Key cleared, resets to default 7 | confirmed | PASS |
| - | TC15.21 | Corrupt stored value ("0", "not-a-number") | Falls back to 7 | both cases confirmed | PASS |
| - | TC15.22 | Temp/custom items named "underwear"/"socks" elsewhere | Never scale | stayed single rows through trip-length changes | PASS |
| - | TC15.23 | Change trip length, exercise S23 bulk visibility | No interaction, both work independently | confirmed | PASS |
| - | TC15.24 | Inspect full sub-section order | Exact 6-section order | matches exactly | PASS |
| - | TC15.25 | Exercise multiple paths in one session | 0 console/pageerror | none | PASS |
| - | TC15.26 | List-delete Clothes, grow (new rows outside swept-set), restore | New rows correctly un-hidden, old swept-set rows unaffected | all confirmed | PASS |

**Result: 26/26 PASS, zero defects.** Independent script:
`c:\tmp\pw-test\vacking-tests-tester-s15-formal.js` (written independently —
selectors/behavior re-derived directly from current `script.js`, Developer's
own `vacking-tests-s15.js` read for reference only; several fixtures
deliberately varied — different trip-length values, different scaling-row
indices — for genuinely independent coverage).

**Regression-script maintenance done as part of this pass (not product
defects — all caused by S15's legitimate underwear/socks→N-scaling-rows
conversion, or by S22's since-landed picker-grouping restructure):**
- Fixed 6 scripts Developer's own fallout analysis flagged (`vacking-tests.js`,
  `vacking-tests-s1cr-s21-formal.js`, `vacking-tests-tc8.5-fix.js`,
  `vacking-tests-s17.js`, `vacking-tests-s18-s20.js`,
  `vacking-tests-tester-s28-s29-formal.js`) — all now clean.
- `vacking-tests-s17.js` also had a second, independent staleness hit beyond
  the socks/underwear issue: TC17.13 still asserted "Trip length" as a
  not-yet-built stub (5 sub-sections) — exactly the proactively-flagged
  S16/S19/S20-reorder fallout from this file's own testability review,
  materializing for real. Fixed to assert its presence with real content (6
  sub-sections).
- `vacking-tests-s18-s20.js`'s TC20.6 also had a stale hardcoded total-item
  count (155, pre-S15) — updated to 167 (Clothes grew from 11 to 23 items).
- Two more scripts, not in Developer's original list (both postdate that
  analysis — written during this same session's S23/S24-S26-S27 formal
  passes): `vacking-tests-tester-s23-formal.js` had 9 "socks" references
  needing the same fix, **plus** a structural break from S22 (picker
  grouping, landed independently during this session — confirmed directly
  against `script.js`: `listCategory()`/`getOrCreateCustomListsGroupUl()`/
  `.list-picker-groups` all real) — TC23.1's direct-children DOM scan
  expected the checkbox `<ul>` as an immediate child of `.tools-subsection`,
  which S22 now nests one level deeper inside a grouping container.
  `vacking-tests-tester-s24-s26-s27-formal.js`'s TC24.1 had the identical
  S22-grouping break. Both fixed to check against the new
  `.list-picker-groups` container instead of the flat `<ul>`.
- **Flagged, not fixed (out of this pass's scope — a finding about
  already-`Done` S28/S29 coverage, not S15):** `vacking-tests-tester-s28-s29-formal.js`'s
  TC28.17/TC28.18 are still hardcoded N/A "pending S23," but S23 shipped
  earlier this same session — same shape of staleness Developer already
  caught and fixed for S25's TC25.20. Left as-is rather than expanding this
  pass's scope unilaterally; reported to the team for a deliberate call on
  whether to backfill real coverage there.

**Full regression baseline, independently re-run, all 11 canonical suites
clean:**
```
vacking-tests.js:                              25/25
vacking-tests-s13.js:                           12/12
vacking-tests-s1cr-s21-formal.js:               19/19
vacking-tests-s16-formal.js:                    19/19
vacking-tests-s17.js:                           14/14
vacking-tests-s18-s20.js:                       27/27
vacking-tests-tc8.5-fix.js:                      6/6
vacking-tests-tester-s24-s26-s27-formal.js:     41/41 (1 N/A)
vacking-tests-tester-s28-s29-formal.js:         31/31 (3 N/A)
vacking-tests-tester-s23-formal.js:             20/20
vacking-tests-tester-s15-formal.js:             26/26  <- this pass's own citation
TOTAL:                                         239/239 executable, zero failures
```

**Overall verdict:** All 26 test cases pass, zero defects. Both original
testability-review flagged gaps (Factory Reset amendment, corrupted-value
fallback) independently re-confirmed as correctly implemented. The real S28
`restoreList()` bug Developer found and fixed while implementing this story
is independently re-confirmed fixed via TC15.26, with the pre-existing
swept-set restore path also re-confirmed unaffected (no regression from the
fix itself). Full regression baseline clean across all 11 canonical suites
after fixing 8 stale scripts (6 flagged by Developer, 2 more found
independently) — all staleness traced to legitimate, already-landed product
changes (S15's own item-model change, S22's picker-grouping restructure),
zero unexplained failures. No open defects. Ready for `Done`.
