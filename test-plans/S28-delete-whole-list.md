# Test Plan — S28: Delete an entire list (any list), with whole-list restore

**STATUS: DONE — Tester's independent formal pass complete, 22/22 PASS (0
N/A remaining after the 2026-09-03 addendum below), zero defects (BACKLOG.md
shows `Done`).** [Doc-sync correction, 2026-09-03, QA finding R9: frozen at
"testability review only, pending implementation" despite a completed,
passing Results table below — fixed to match the real state.] Sprint
13. AC locked 2026-09-02 after Developer's sanity check landed four real
pre-implementation findings (zero code changed yet, all folded into
BACKLOG.md's S28 row as required AC). Reviewed against that locked row
directly, not against any earlier draft.

**Story:** As a user, I want to delete an entire list (any list — PO,
activity, weather-triggered, or custom), so that I can remove one I no
longer need, with a way to get the whole thing back if I change my mind.

**Acceptance criteria:** see BACKLOG.md S28 row (2026-08-31, locked
2026-09-02) for full verbatim text; key clauses quoted inline below.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — confirmed directly against the actual
on-disk `script.js` (no `packing-deleted-lists-v1`/
`packing-list-delete-swept-items-v1` key, no list-level "Delete"/"Restore
list" control, no `isRowHidden`/`listPickerRowsByListId` anywhere yet).

**Tooling:** Playwright, same setup as S1-S27. Weather-interaction TCs
(TC28.15/TC28.16) reuse S16/S26's `page.route()` network-mocking approach.

## Testability review summary (for scrum-master / developer)

### Clear enough to test as-is

- **`packing-deleted-lists-v1` mechanics (array of list ids), mutate-in-place
  hide of the `<section>` and picker row, temp-item-splice vs.
  PO/permanent-item-via-`setDeleted`.** All explicit, all direct extensions
  of S18's own already-proven per-item mechanics to the list level — same
  testing pattern as S18's own test plan, just scoped one level up.
- **Swept-set restore semantics** (`packing-list-delete-swept-items-v1`,
  narrow-restore-only-what-this-delete-swept-in, ratified directly by main
  2026-08-31 with real reasoning, not just internal consistency). Explicit,
  unambiguous, directly testable by pre-seeding an independently-deleted
  item before the list-delete and confirming it stays deleted after
  restore.
- **All three of Developer's sanity-check findings are now concrete,
  checkable AC, not narrative** — directly testable:
  1. `isListFullyChecked`/`isScopeFullyChecked`/`setAllChecked` gain a third
     skip condition (deleted list). TC28.7.
  2. `isRowHidden(listId, item)` shared-helper extraction, used by
     `createItemRow` AND every ignore/delete/restore site. TC28.8 exercises
     this indirectly (through observable hidden-state across a
     ignore→list-delete→list-restore sequence) since the helper itself
     isn't exposed to a black-box test — the AC's own point is that ONE
     computation feeds every site, so a black-box test can only prove "the
     right hidden state comes out everywhere," not literally that only one
     function exists internally. Flagged so nobody expects this TC to
     literally verify the refactor's shape, only its externally-observable
     consequence.
  3. `listPickerRowsByListId` (whole `<li>`, not just the checkbox) +
     `setListVisible`'s early no-op guard on a deleted list. TC28.9/TC28.10.
- **Deleted Items panel grouping trigger becomes "≥1 deleted item OR the
  list itself is deleted."** Explicit, and the AC names the exact edge case
  (a list deleted with zero individually-deleted items) that would break
  without this — directly testable (TC28.13).
- **No `window.confirm()` on list delete.** Explicit, consistent with S18's
  own no-confirm-on-individual-delete precedent.
- **Cross-story points (3) and (4) — S23's "Restore all" and S20's "Restore
  original items" both deliberately NOT extended to whole-list restore.**
  Explicit, directly testable as "stays deleted after running the other
  action" checks (TC28.18/TC28.19 for S20; TC28.18-equivalent for S23 is
  N/A for now, see below).
- **Factory Reset addendum** (clears `packing-deleted-lists-v1` +
  `packing-list-delete-swept-items-v1`). Explicit, same additive pattern
  already proven for S16/S24's own addenda.

### Previously deferred, now confirmed directly against real code (2026-09-02, pre-execution sync)

- **Cross-story point (2) — "restoring a deleted weather list clears any
  stale provenance the same way a manual re-check already does."** Previously
  flagged as pending Developer's confirmation of the call site. **Confirmed
  directly by reading the actual, current `script.js` before writing the
  formal-pass script** (not taken on Developer's report alone): `restoreList()`
  does call `clearWeatherListProvenance(list.id)` when `list.weatherTriggered`
  — the 5th AC item's shared-logic requirement holds for this call site too,
  not just the picker checkbox's own `change` handler. TC28.16 below is no
  longer a "pending confirmation" placeholder — it's a live, executable
  assertion against confirmed-real code, same as every other TC in this file.

- **TC28.6's own expected values, corrected 2026-09-02 (Developer caught a
  real self-contradiction in this story's own AC text during implementation;
  main confirmed the resolution, no override; BACKLOG.md's S28 row already
  updated in place).** The AC's row-hidden clause originally read as if a
  list-delete's sweep avoids touching a swept item's own `isDeleted` flag —
  it doesn't: every PO/permanent item swept in by a list-delete DOES get its
  own `packing-deleted-items-v1` entry set `true` (required so
  `refreshIgnoredPanel`'s existing `isIgnored && !isDeleted` filter, with no
  `isListDeleted` awareness, correctly stops showing an ignored+list-deleted
  item in the Ignored panel). The third `isListDeleted` OR-clause exists for
  a *different* case — an item individually restored via S19 while its list
  stays deleted (already covered by TC28.12), not for avoiding the flag-set
  on initial sweep. TC28.6 rewritten above to test the corrected (and
  actually-implemented) behavior instead of the superseded reading, so it
  doesn't misread as a defect against correct code.

### Two items depend on S23, confirmed not yet implemented, marked N/A rather than guessed

S23 (bulk "Select all"/"Deselect all" for the lists picker, "Restore all"
for the Deleted Items panel) is confirmed not yet implemented anywhere in
`script.js` (same check already run for S24's TC24.13). Two of this story's
own cross-story clauses are specifically about S23's behavior:

- Cross-story point (1): S23's picker bulk control excludes deleted lists
  from its effect and label computation.
- Cross-story point (3): S23's "Restore all" (item-level) is NOT extended
  to restore whole deleted lists.

Both get a TC each, both marked N/A for this pass (not fail) — re-run once
S23 ships, same handling as TC24.13.

### Additional scrutiny beyond the AC's own text (found by tracing this story's mechanics against S16/S26's real, already-shipped code, same technique that's caught real gaps in prior batches)

None rise to a product-level ambiguity — each has a clear expected answer,
just worth naming so it isn't silently assumed:

1. **Deleting a list that's currently already hidden via S5 (manually
   unchecked, not deleted) must work identically to deleting a currently-
   visible list** — `hidden = true` is idempotent regardless of the reason
   it was already true, so no special-casing should be needed. Folded into
   TC28.5's own steps (exercises both a visible and an already-hidden list)
   rather than a separate TC.
2. **Purge (S29) and list-delete (this story) are designed as orthogonal
   layers** — an item purged before its list later gets list-deleted should
   compose cleanly with no special-casing needed (the swept-set records
   deleted-status only, never purge-status). Confirmed as a non-issue by
   construction, not given a dedicated TC — if S29 ships first, its own
   test plan's regression coverage plus this story's TC28.11 (swept-set
   restore) together already exercise the composition indirectly.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC28.1 | "Delete" button exists next to each list's checkbox row in "Show/hide lists," visually matches S18's per-item Delete button | Open Tools, expand "Show/hide lists" | Each picker row has its own "Delete" button, same `.item-action`-style treatment as S18's item-level button |
| TC28.2 | `packing-deleted-lists-v1` persists the list id, survives reload | Delete a list, reload | Key contains the list's id; list stays deleted/hidden after reload |
| TC28.3 | Deleting a list individually deletes every PO/permanent item in it via S18's existing `setDeleted` | Delete a list with 2+ PO items | `packing-deleted-items-v1` gains an entry for every one of that list's PO/permanent items, same shape S18 already produces one at a time |
| TC28.4 | Deleting a list removes every temp item in it outright, no deleted-state entry ever | Add a temp item to a list, then delete the whole list | Temp item's `<li>` gone from the DOM, spliced from `list.items`; zero `packing-deleted-items-v1` entry for it, before or after |
| TC28.5 | Section and picker row hidden in place, same DOM node, never rebuilt — exercised against both a currently-visible list and an already-manually-hidden (S5) list | Delete a visible list; separately, manually uncheck a different list first (S5), then delete it | In both cases, the exact same `<section>`/`<li>` DOM node reference persists with `hidden=true` afterward — no removal/rebuild either way |
| TC28.6 `[corrected 2026-09-02 — see note below]` | List-delete sweep: an item NOT individually deleted before the list-delete gets its own `packing-deleted-items-v1` entry set `true` by the sweep (via `setDeleted`, same call S18 already makes one item at a time) AND is recorded in `packing-list-delete-swept-items-v1[listId]` as newly-swept | Delete a list containing an item that was never individually deleted | That item's row `hidden=true`; its own `packing-deleted-items-v1` entry is now `true` (set by the sweep, not left absent); `packing-list-delete-swept-items-v1[listId]` contains that item's id, confirming it was recorded as newly-swept (distinguishing it from an item that was already independently deleted before the list-delete ran, per TC28.11's own setup) |
| TC28.7 `[developer finding 1]` | `isListFullyChecked`/`isScopeFullyChecked`/`setAllChecked` skip items whose list is deleted | Delete a list with unchecked items, then run the global "Select all" | That list's items remain unchecked in storage after the bulk action; the global control's label computation doesn't count them toward "fully checked" |
| TC28.8 `[developer finding 2, black-box proof of the shared-helper's external effect]` | `isRowHidden` composes correctly across ignore + list-delete + list-restore | Ignore an item, then delete its list, then restore the list | After list-delete: item stays hidden (both ignored AND list-deleted). After list-restore: item reappears in the Ignored panel, not the main list — ignored flag never touched by either delete or restore |
| TC28.9 `[developer finding 3b]` | `setListVisible`'s early no-op guard: a deleted list can't be resurrected by an unrelated auto-show path | Delete a currently-visible, currently-auto-shown weather list (e.g. Rain), then mock a fixture where Rain's trigger fires again | Rain stays deleted/hidden — the weather auto-show path does not un-hide it; only "Restore list" can |
| TC28.10 `[developer finding 3a]` | `listPickerRowsByListId`: deleting a list hides the ENTIRE picker `<li>` row, not just its checkbox | Delete a list, inspect its picker `<li>` | The whole `<li>` (label, checkbox, and name text together) is hidden — no half-hidden row with a visible label/name next to a hidden checkbox |
| TC28.11 | Restoring a list clears the list-level flag, un-hides section+picker row, restores only the swept-set's items | Independently delete one item in a list first (S18); then delete the whole list; then restore the list via "Restore list" | The independently-pre-deleted item stays deleted after restore; every other (swept-in) item comes back; list section/picker row un-hidden |
| TC28.12 | Individually restoring one item inside a still-list-deleted list (S19's per-item Restore) clears its own flag + removes it from the swept-set, but stays hidden until the list itself is restored | Delete a list, then use S19's per-item "Restore" on one of its swept-in items | That item's own deleted flag clears and it's removed from the swept-set entry, but its row stays hidden (list still deleted); restoring the list afterward doesn't re-sweep it back in a confusing way |
| TC28.13 | Deleted Items panel grouping trigger fires for a list deleted with zero individually-deleted items | Delete a list that has zero items already individually deleted (e.g. a freshly-created empty custom list, or delete the whole list before deleting any item within it) | A grouping heading for that list appears in the Deleted Items panel (with a "Restore list" button) even though it has no per-item entries under it |
| TC28.14 | No `window.confirm()` on list delete | Delete a list, listen for `dialog` events | 0 dialogs |
| TC28.15 | Deleting an auto-shown weather list registers `'dismissed'` provenance | Auto-show Rain (S16/S26), then delete the Rain list, then mock a fixture where Rain's trigger is still true and re-fetch | Rain stays deleted/hidden through the re-fetch — same "stop fighting the user" guarantee an individual uncheck already gets |
| TC28.16 `[confirmed 2026-09-02 against real code — see testability review]` | Restoring a deleted weather list clears any stale `'dismissed'` provenance | Delete an auto-shown weather list (registers 'dismissed' per TC28.15), restore it via "Restore list," then mock a fixture where its trigger is true again and re-fetch | The list auto-manages normally again post-restore — e.g. a later trigger-false fetch correctly prompts for removal (S26 behavior), proving provenance isn't stuck at a stale 'dismissed' that would otherwise silently block any future auto-show |
| TC28.17 `[flipped from N/A, 2026-09-02 — Scrum Master's ruling]` | S23's picker "Select all"/"Deselect all" excludes deleted lists | Uncheck a list's own visibility, then list-delete it; click the bulk button both directions (toward select-all, then toward deselect-all) | The deleted list's section/picker-row `hidden`, its `packing-deleted-lists-v1` entry, and its own checkbox `.checked` all stay untouched in BOTH directions; the bulk button's own label (`isEverythingVisible()`) is computed blind to the deleted list either way |
| TC28.18 `[flipped from N/A, 2026-09-02 — Scrum Master's ruling]` | S23's "Restore all" (Deleted panel bulk item-restore) is NOT extended to restore whole deleted lists | Individually delete one item (pre-existing, not swept), then list-delete the whole list (sweeping in the rest), then click "Restore all" from the Deleted Items panel | Every item's own `deleted` flag (both the pre-existing and the swept ones) and swept-set entries ARE cleared by `restoreAll()`, but the list itself stays list-deleted — section and picker row both still `hidden` — since `restoreAll()` never reads `packing-deleted-lists-v1` or calls `restoreList()` |
| TC28.19 | S20's "Restore original items" is NOT extended to restore deleted PO lists | Delete a PO list, run "Restore original items" | The list stays deleted (list-level flag untouched); only its own "Restore list" control restores it |
| TC28.20 | Factory Reset clears `packing-deleted-lists-v1` and `packing-list-delete-swept-items-v1` | Delete a list, run Factory Reset | Both keys absent/empty after the resulting reload; the list (if PO/activity/weather) reappears at pristine |
| TC28.21 | Regression: delete/restore works identically on a custom list (S24), zero special-casing | Create a custom list (S24), delete it, restore it | Behaves identically to a PO list's own already-proven TC28.2/28.5/28.11 — no divergent behavior for `custom:true` |
| TC28.22 | No console/pageerror across delete/restore/weather-interaction exercises | Exercise every path above in one session | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC28.1 | Running picker row's Delete button | 1 button, text "Delete" | count=1, text="Delete" | PASS |
| - | TC28.2 | Delete Milly, reload | Key persists, section stays hidden | `["milly"]` before/after reload; hidden=true | PASS |
| - | TC28.3 | Delete Beach (10 PO items) | Every item gets `packing-deleted-items-v1` entry | all 10 entries `true` | PASS |
| - | TC28.4 | Temp item in Hiking, then delete Hiking | Temp item spliced outright, no storage trace | itemCount -1, DOM gone, no trace | PASS |
| - | TC28.5 | Delete visible Hiking; uncheck+delete Skiing | Both hidden in place, one DOM node each | all true, oneNode=true both cases | PASS |
| - | TC28.6 `[corrected]` | Delete Beach, check "beach-towel" (never individually deleted) | row hidden, own flag=true (set by sweep), recorded in swept-set | hidden=true, flag=true, inSweptSet=true | PASS |
| - | TC28.7 `[dev finding 1]` | Delete Running, global "Select all" | Running's items untouched by bulk action | `packing-state-v1.running={}` | PASS |
| - | TC28.8 `[dev finding 2]` | Ignore "hat" (Running), delete list, restore list | Stays hidden through delete; reappears in Ignored panel (not main list) after restore, ignored flag untouched | all confirmed true | PASS |
| - | TC28.9 `[dev finding 3b]` | Delete auto-shown Rain, re-fetch same still-true trigger | Stays hidden — no resurrection via auto-show path | sectionHidden=true, rowHidden=true | PASS |
| - | TC28.10 `[dev finding 3a]` | Delete Milly, inspect picker `<li>` | Whole row hidden, not just checkbox | hidden=true, not in layout | PASS |
| - | TC28.11 | Independently delete "crocs" in Beach, then delete whole Beach list, then restore list | "crocs" stays deleted; swept-in "hat" restored; list flag cleared | all confirmed as expected | PASS |
| - | TC28.12 | Delete Beach, individually restore "hat" via S19, then restore whole list | "hat" flag cleared + removed from swept-set immediately; stays hidden until list restored; unaffected by later list-restore | all confirmed as expected | PASS |
| - | TC28.13 | Create empty custom list, delete it | Grouping heading + "Restore list" button appear despite zero individually-deleted items | both count=1 | PASS |
| - | TC28.14 | Delete Hiking, listen for dialogs | 0 dialogs | 0 | PASS |
| - | TC28.15 | Auto-show Rain at dest A, delete it, re-fetch still-rainy at dest B (different destination) | Stays deleted/hidden | hidden=true | PASS |
| - | TC28.16 `[confirmed against real code]` | Delete auto-shown Rain, restore via "Restore list," re-arm with a true-trigger fetch, then a false-trigger fetch | Visible again after restore; removal-prompt fires again on the false-trigger fetch (provenance not stuck at stale 'dismissed') | visible=true, 1 dialog re: Rain | PASS |
| - | TC28.17 `[flipped from N/A, 2026-09-02]` | S23 bulk visibility control excludes a list-deleted list, both directions | Deleted list untouched (section/row/storage/checkbox), label blind to it either way | all confirmed | PASS |
| - | TC28.18 `[flipped from N/A, 2026-09-02]` | S23 "Restore all" clears item flags but never un-deletes the whole list | Items' own flags cleared; list itself stays list-deleted | all confirmed | PASS |
| - | TC28.19 | Delete Hiking, run "Restore original items" | List stays deleted — item-scoped action doesn't touch list-level flag | stillDeleted=true, hidden=true | PASS |
| - | TC28.20 | Delete Beach, run Factory Reset | Both new keys cleared; Beach reappears at pristine | keys null, Beach visible | PASS |
| - | TC28.21 | Create custom list, delete it, restore it | Identical behavior to a PO list | hidden→true, key set→hidden→false | PASS |
| - | TC28.22 | Exercise delete/restore/weather paths in one session | 0 console/pageerror | none | PASS |

**Result: 22/22 executable PASS, zero N/A remaining.** Independent script:
`c:\tmp\pw-test\vacking-tests-tester-s28-s29-formal.js` (written
independently — selectors/behavior confirmed directly against current
`script.js` before writing, not copied from Developer's own
`vacking-tests-s28-s29.js`, though that script was read for reference on
real selectors per Developer's own suggestion). Full raw output below.

**Overall verdict:** All 22 test cases pass. Both pre-execution-sync items
resolved as expected: TC28.6's corrected sweep behavior (own flag set
`true`, recorded in the swept-set) holds exactly as re-derived from
`script.js`'s `deleteList()`; TC28.16's previously-"pending"
provenance-clear-on-restore is confirmed live (`restoreList()` does call
`clearWeatherListProvenance()`). All four of Developer's sanity-check
findings independently re-proven (TC28.7/28.8/28.9/28.10), not taken on
Developer's self-verification word.

**Addendum, 2026-09-02 (post-`Done`, does not reopen this story's status):**
TC28.17/TC28.18 were originally drafted `[N/A pending S23]`. S23 shipped
and is `Done` (same session). Scrum Master's ruling (logged in BACKLOG.md's
S28 row as a technical note): same shape of staleness as S25's TC25.20 —
make both executable and run them, no real reason remains for either to
stay N/A. Rewritten and run against the existing formal-pass script (a
small addendum, not a full rewrite) rather than a fresh script: **TC28.17
PASS** — confirmed directly against `isEverythingVisible()`'s
`LISTS.filter(!isListDeleted)` and `setAllListsVisible()`'s own
`isListDeleted` early-return guard, a list-deleted list's section/row/
storage entry/checkbox all stay untouched through a bulk click in BOTH
directions, and the bulk button's own label is computed blind to it either
way. **TC28.18 PASS** — confirmed directly against `restoreAll()`'s own
code (iterates `list.items`, calls `setDeleted`/
`removeFromListDeleteSweptSet`/`updateRowHidden` per item only; never
references `packing-deleted-lists-v1` or calls `restoreList()`): clicking
"Restore all" on a list-deleted list with a mix of pre-existing and
swept-in deleted items DOES clear every one of those items' own flags and
swept-set entries, but the list itself stays list-deleted — section and
picker row both still `hidden` — purely from the list-level flag, not
because the item-level restore silently failed. Zero defects found; a
defect here would not have reopened S28 regardless, per the ruling, but
none turned up.

**Related open item, flagged not fixed (out of this ruling's scope):**
`vacking-tests-tester-s28-s29-formal.js`'s **TC29.7** (S29's own
"Restore all" item-level test) is still hardcoded N/A "pending S23" — the
identical shape of staleness as TC28.17/18, but Scrum Master's ruling named
only TC28.17/18, not TC29.7. Left as N/A rather than unilaterally expanding
this addendum's scope onto a different already-`Done` story's coverage;
surfaced to the team for the same kind of deliberate call TC28.17/18 just
got, per this project's own established precedent for this exact situation
(see TEAM_LOG.md's S15-formal-pass entry, which flagged this identical trio
and left TC29.7 for later — still later, as of this note).

Full regression baseline independently re-run (not just cited from
Developer's report): all 8 canonical suites clean — `vacking-tests.js`
25/25, `vacking-tests-s13.js` 12/12, `vacking-tests-s1cr-s21-formal.js`
19/19, `vacking-tests-s16-formal.js` 19/19, `vacking-tests-s17.js` 14/14,
`vacking-tests-s18-s20.js` 27/27, `vacking-tests-tc8.5-fix.js` 6/6,
`vacking-tests-tester-s24-s26-s27-formal.js` 40/40 (1 N/A) [corrected 2026-09-03 from a mislabeled "41/41" - QA finding R10; the sum here already used 40, only the label text was wrong - see test-plans/S24-custom-lists.md for the full reconciliation, incl. the since-landed TC24.13 fix that makes the script's CURRENT total 42/42] — **162/162
total, zero collateral regression.** No open defects. `Done` stands,
unchanged by this addendum.

## Commands run and output

```
node "c:/tmp/pw-test/vacking-tests-tester-s28-s29-formal.js"

[PASS] TC28.1 - Running picker row Delete-button count=1 text="Delete"
[PASS] TC28.2 - before reload=["milly"] after reload=["milly"] Milly section hidden after reload=true
[PASS] TC28.3 - packing-deleted-items-v1.beach for all 10 PO items: all true
[PASS] TC28.4 - itemCount before=10 after list-delete=9; tempRowStillInDom=0; noStorageTrace=true
[PASS] TC28.5 - visible-list case (Hiking): section.hidden=true oneNode=true pickerRow.hidden=true; already-hidden case (Skiing): hiddenBefore=true hiddenAfter=true oneNode=true
[PASS] TC28.6 - "beach-towel": row hidden=true; own packing-deleted-items-v1 flag=true (set by the sweep); recorded in packing-list-delete-swept-items-v1.beach=true
[PASS] TC28.7 - packing-state-v1.running after global "Select all" with Running deleted: {} (empty/absent)
[PASS] TC28.8 - hiddenAfterDelete=true; afterRestore: reappearsInIgnoredPanel=true, mainRowStillHidden=true, ignoredFlagUntouched=true
[PASS] TC28.9 - rainAutoShownBeforeDelete=true; afterDelete+stillTrueRefetch: sectionHidden=true pickerRowHidden=true
[PASS] TC28.10 - Milly's whole picker <li> hidden=true; rendered in layout=false
[PASS] TC28.11 - independently-pre-deleted "crocs" stays deleted=true; swept-in "hat" restored, deletedFlag=false rowHidden=false; list-level flag cleared=true
[PASS] TC28.12 - flagCleared=true, rowStillHidden(listStillDeleted)=true, removedFromSweptSet=true; after subsequent list-restore, unaffected=true
[PASS] TC28.13 - grouping heading for a zero-individually-deleted-item deleted list=1; "Restore list" button present=1
[PASS] TC28.14 - dialog events on list delete=0
[PASS] TC28.15 - Rain stays deleted/hidden after delete + a later still-relevant fetch under a DIFFERENT destination: hidden=true
[PASS] TC28.16 - Rain visible again after list-restore=true; removal-prompt fired=1 message="No rain in the forecast for Seattle, WA. Remove Rain list?"
[PASS] TC28.17 - Hiking (list-deleted, checkbox pre-unchecked) before bulk click: sectionHidden=true rowHidden=true inDeletedLists=true checkboxChecked=false; after "select all" direction (label=Deselect all, Rain now checked=true): hiking still untouched; after "deselect all" direction (label=Select all, Rain now unchecked=true): hiking still untouched - confirms isEverythingVisible()/setAllListsVisible() both exclude a list-deleted list entirely, in both directions
[PASS] TC28.18 - pre-existing "guide book" deleted individually before the list-delete (correctly excluded from the sweep); after list-delete + "Restore all": both guide-book (pre-existing, deletedAfter=false) and maps (swept, deletedAfter=false) had their OWN deleted flags cleared, swept-set cleared - yet the LIST itself stays list-deleted (packing-deleted-lists-v1 still has hiking=true), its section stays hidden=true, its picker row stays hidden=true, and guide-book's own row stays hidden=true purely due to the list-level flag now, not the item-level one - confirms restoreAll() never reads packing-deleted-lists-v1 or calls restoreList()
[PASS] TC28.19 - Hiking list-level flag untouched by "Restore original items": stillDeleted=true sectionHidden=true
[PASS] TC28.20 - after Factory Reset: deletedListsKey=null sweptKey=null beachVisibleAgain=true
[PASS] TC28.21 - custom-list delete/restore identical to a PO list
[PASS] TC28.22 - consoleErrors=[] pageErrors=[]

===== TOTAL (post-addendum): 22/22 PASS, 0 N/A (TC28.17/18 flipped from N/A) =====

--- Regression baseline (8 canonical suites, independently re-run) ---
vacking-tests.js:                              25/25
vacking-tests-s13.js:                           12/12
vacking-tests-s1cr-s21-formal.js:               19/19
vacking-tests-s16-formal.js:                    19/19
vacking-tests-s17.js:                           14/14
vacking-tests-s18-s20.js:                       27/27
vacking-tests-tc8.5-fix.js:                      6/6
vacking-tests-tester-s24-s26-s27-formal.js:     40/40 (1 N/A) [corrected 2026-09-03 from a mislabeled "41/41" - QA finding R10; the sum here already used 40, only the label text was wrong - see test-plans/S24-custom-lists.md for the full reconciliation, incl. the since-landed TC24.13 fix that makes the script's CURRENT total 42/42]
TOTAL:                                         162/162, zero failures
```
