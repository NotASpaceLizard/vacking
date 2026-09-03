# Test Plan — S29: Permanently purge an item from the Deleted Items panel

**STATUS: DONE — Tester's independent formal pass complete, 12/12 PASS (0
N/A remaining after the 2026-09-03 addendum below), zero defects (BACKLOG.md
shows `Done`).** [Doc-sync correction, 2026-09-03, QA finding R9: frozen at
"testability review only, pending implementation" despite a completed,
passing Results table below — fixed to match the real state.] Sprint
13, alongside S28 (shares the same Deleted Items panel UI surface, but
independently shippable — no dependency on S28). AC locked 2026-09-02 after
Developer's sanity check confirmed the temp-item-unreachability claim
directly against the render code and caught one real hygiene gap (Factory
Reset's addendum was incomplete), both folded into BACKLOG.md's S29 row as
required AC.

**Story:** As a user, I want to permanently remove an item from the Deleted
Items panel, so that I can declutter it once it's gotten too full.

**Acceptance criteria:** see BACKLOG.md S29 row (2026-08-31, locked
2026-09-02) for full verbatim text; key clauses quoted inline below.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — confirmed directly against the actual
on-disk `script.js` (no `packing-purged-items-v1` key, no "Delete
permanently" button anywhere yet).

**Tooling:** Playwright, same setup as S1-S28. `page.on('dialog')` for the
confirm text check, same technique proven for S20/S26.

## Testability review summary (for scrum-master / developer)

### Clear enough to test as-is

- **Confirmation text is PO-specified verbatim: "This will permanently
  delete the item. This can only be undone using one of the reset options
  below."** Explicit, no paraphrase permitted — directly testable via exact
  string match on the `dialog.message()`, not a substring/regex check (a
  paraphrase that changed meaning would otherwise slip through a looser
  check).
- **`packing-purged-items-v1` layered on top of existing deleted-state,
  touches nothing else.** Explicit and precisely worded — the underlying
  `packing-deleted-items-v1` entry and (for a permanent item)
  `packing-permanent-items-v1` entry both stay present/untouched. Directly
  testable via direct storage reads before/after, not just visual
  disappearance from the panel.
- **Render filter changes from "deleted" to "deleted AND NOT purged."**
  Explicit, directly testable.
- **"Restore original items" (S20) also clears the purge flag for a
  currently-po-sourced item.** Explicit, ratified by main 2026-08-31 with
  real reasoning (makes the confirmation text's plural "one of the reset
  options below" honestly true via the lighter option too, not just Factory
  Reset). Directly testable.
- **No bulk "Purge all."** Explicit, deliberate, same "ship the literal ask"
  precedent as S17→S22/S24→S25. Testable as a clean absence check.
- **Temp items structurally unreachable in the Deleted Items panel.**
  Developer's sanity check confirmed this directly against
  `refreshDeletedPanel()`'s actual filter (only ever iterates
  `packing-deleted-items-v1` entries; no code path ever writes one for a
  temp item) — not just conventionally assumed. Directly testable as a
  regression confirmation (TC29.8), not an open question.
- **Factory Reset's addendum, corrected to also clear
  `packing-purged-items-v1`** (the hygiene gap Developer's sanity check
  caught — the original addendum only covered S28's two new keys). Explicit
  now, directly testable via a direct storage read, not just the visible
  symptom (which would already look correct even without this fix, per the
  AC's own note — see below).

### One precision worth calling out explicitly (not an ambiguity — the AC already reasons through it, just worth testing the *right* thing, not the symptom that would pass either way)

- **Factory Reset clearing `packing-purged-items-v1` is a hygiene/
  completeness fix, not something with an independently-visible symptom.**
  The AC itself notes a stale purged entry is "already inert" after Factory
  Reset, since the item's own `packing-deleted-items-v1` entry gets cleared
  too (and the panel's filter is "deleted AND NOT purged" — no longer
  deleted already means it won't render, regardless of the purged flag).
  **This means TC29.9 must assert on the storage key directly, not on the
  item's visible reappearance** — a test that only checked visible
  reappearance would still pass even if this specific fix were never built,
  silently failing to actually exercise it. Written to check the key
  directly for exactly this reason.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC29.1 | "Delete permanently" button exists next to "Restore" for each Deleted Items panel entry | Delete an item (S18), open the Deleted Items panel | Entry shows both "Restore" and "Delete permanently" buttons |
| TC29.2 | Confirmation text is the exact PO-specified verbatim string | Click "Delete permanently," inspect the dialog | `dialog.message()` is exactly `"This will permanently delete the item. This can only be undone using one of the reset options below."` — exact match, not a substring check |
| TC29.3 | Yes: sets the purge flag; underlying deleted-state and (for permanent items) `packing-permanent-items-v1` entry stay untouched; checked/ignored state underneath also untouched | Delete then purge a PO item; separately, delete then purge a permanent item that was checked before deletion | `packing-purged-items-v1[listId][itemId] = true`; `packing-deleted-items-v1` entry for it stays `true`; permanent item's `packing-permanent-items-v1` entry still present; its checked-state entry unchanged from before the purge |
| TC29.4 | Yes: item disappears from the Deleted Items panel immediately | Purge an item, inspect the panel without reloading | Entry gone from the panel's rendered content (render filter now "deleted AND NOT purged") |
| TC29.5 | No: hard no-op | Click "Delete permanently," decline | No `packing-purged-items-v1` entry written; item still shown in the panel exactly as before, with both its buttons intact |
| TC29.6 | "Restore original items" (S20) also clears the purge flag for a currently-po-sourced item | Delete and purge a PO item, then run "Restore original items" | Item reappears in the main list; `packing-purged-items-v1` entry for it is gone (not just the deleted-flag) — confirmed by checking the storage key directly, not just the visible reappearance (same precision-check reasoning as TC29.9) |
| TC29.7 `[flipped from N/A, 2026-09-03 — same shape of staleness as S28's TC28.17/18]` | S23's "Restore all" (Deleted panel bulk restore) excludes purged items | Delete+purge an item, click "Restore all" from the Deleted Items panel | Both `packing-deleted-items-v1` and `packing-purged-items-v1` flags stay untouched (`true`); item stays absent from the Deleted panel (still excluded by the purged filter) and hidden in the main list — confirms `restoreAll()`'s own `isDeleted && !isPurged` filter means a purged item is never reached at all, not "reached but left alone" |
| TC29.8 | Regression: temp items are structurally unreachable in the Deleted Items panel | Add a temp item, delete it (S18: spliced outright, never enters deleted-state), open the Deleted Items panel | Temp item never appears there at all — no "Delete permanently"/"Restore" pair ever exists for it, confirming Developer's direct-code confirmation holds in practice too |
| TC29.9 `[precision check — see testability review]` | Factory Reset clears `packing-purged-items-v1` directly, not just its visible symptom | Delete and purge a PO item, run Factory Reset | `packing-purged-items-v1` key is empty/absent after the resulting reload — checked via direct storage read, independent of the item's (already-guaranteed-either-way) visible reappearance |
| TC29.10 | No bulk "Purge all" button exists anywhere in the Deleted Items panel | Delete and purge several items across multiple lists, inspect the panel | No page-wide/bulk purge control anywhere — only per-entry "Delete permanently" buttons |
| TC29.11 | Regression: purging an item inside a custom list (S24) works identically | Create a custom list (S24), add+delete+purge an item in it | Behaves identically to a PO/permanent item's own already-proven TC29.3/29.4 — no divergent behavior for a custom-list item |
| TC29.12 | No console/pageerror across purge/decline/restore-original/factory-reset exercises | Exercise every path above in one session | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC29.1 | Delete "soap" (Toiletries) | Both "Restore" and "Delete permanently" buttons | Restore=1, Delete permanently=1 | PASS |
| - | TC29.2 | Click "Delete permanently" on "soap" | Exact PO-specified verbatim confirm text | exact match | PASS |
| - | TC29.3 | Delete+purge "soap" (PO) and a checked promoted-permanent Electronics item | Purge flag set; underlying deleted-state, permanent-list entry, and checked-state all untouched | all confirmed untouched, purge flags set | PASS |
| - | TC29.4 | Purge "soap" | Entry disappears live, no reload | before=1, after=0 | PASS |
| - | TC29.5 | Decline "Delete permanently" on "soap" | Hard no-op — no purge entry, both buttons intact | no entry, count=1, 2 buttons | PASS |
| - | TC29.6 | Delete+purge "soap," run "Restore original items" | Purge flag cleared (checked directly, not via symptom); item reappears | `purged.toiletries.soap=false`, row visible | PASS |
| - | TC29.7 `[flipped from N/A, 2026-09-03]` | S23 "Restore all" excludes purged items | Both flags untouched, item stays absent from panel and hidden in main list | all confirmed | PASS |
| - | TC29.8 | Add+delete a temp item (Toiletries) | Never appears in Deleted Items panel | count=0 | PASS |
| - | TC29.9 | Delete+purge "soap," run Factory Reset | `packing-purged-items-v1` empty/absent (checked directly) | `null` | PASS |
| - | TC29.10 | Delete+purge items across 2 lists | No bulk "Purge all" control anywhere | count=0 | PASS |
| - | TC29.11 | Create custom list, add+promote+delete+purge an item in it | Identical behavior to a PO/permanent item | gone from panel, purge flag set | PASS |
| - | TC29.12 | Exercise purge/decline paths in one session | 0 console/pageerror | none | PASS |

**Result: 12/12 executable PASS, 0 N/A.** Independent script:
`c:\tmp\pw-test\vacking-tests-tester-s28-s29-formal.js` (same script covers
both S28 and S29 — written independently, selectors confirmed directly
against current `script.js` before writing). Full raw output below.

**Addendum, 2026-09-03 (post-`Done`, does not reopen this story's status):**
TC29.7 was originally drafted `[N/A pending S23]`. S23 shipped and is
`Done` (same shape of staleness main relayed for S28's TC28.17/TC28.18,
same resolution applied here). Rewritten and run against the existing
formal-pass script: **PASS** — confirmed directly against `restoreAll()`'s
own `isDeleted(...) && !isPurged(...)` filter that a purged item is never
reached by "Restore all" at all, not merely reached-and-left-unchanged;
both flags stayed `true`, the item stayed absent from the panel and hidden
in the main list.

**Overall verdict:** All 12 test cases pass. Both precision-check TCs
(TC29.6, TC29.9) confirmed via direct storage-key reads as required, not
the visible-symptom shortcut the AC itself warned could pass either way.
Developer's sanity check's two resolved points (temp-item-unreachability,
the Factory Reset hygiene gap) both independently re-confirmed (TC29.8,
TC29.9), not taken on Developer's word. Full regression baseline
independently re-run: all 8 canonical suites clean — `vacking-tests.js`
25/25, `vacking-tests-s13.js` 12/12, `vacking-tests-s1cr-s21-formal.js`
19/19, `vacking-tests-s16-formal.js` 19/19, `vacking-tests-s17.js` 14/14,
`vacking-tests-s18-s20.js` 27/27, `vacking-tests-tc8.5-fix.js` 6/6,
`vacking-tests-tester-s24-s26-s27-formal.js` 40/40 (1 N/A) [corrected 2026-09-03 from a mislabeled "41/41" - QA finding R10; the sum here already used 40, only the label text was wrong - see test-plans/S24-custom-lists.md for the full reconciliation, incl. the since-landed TC24.13 fix that makes the script's CURRENT total 42/42] — **162/162
total, zero collateral regression** (same regression run shared with S28's
formal pass — see that file for the full raw breakdown). No open defects.
`Done` stands, unchanged by this addendum.

## Commands run and output

```
node "c:/tmp/pw-test/vacking-tests-tester-s28-s29-formal.js"  (same run as S28's — shared script)

[PASS] TC29.1 - "soap" entry: Restore=1 Delete-permanently=1
[PASS] TC29.2 - dialog message exact match: "This will permanently delete the item. This can only be undone using one of the reset options below."
[PASS] TC29.3 - purgedFlags: soap=true, permId=true; underlyingDeletedStateUntouched: soap=true, permId=true; stillInPermanentList=true; checkedStateUntouched=true
[PASS] TC29.4 - "soap" entry before purge=1, after purge (live, no reload)=0
[PASS] TC29.5 - purgedKeyAfterDecline=null; entryStillShown=1; bothButtonsIntact=2
[PASS] TC29.6 - packing-purged-items-v1 for "soap" after "Restore original items": {"soap":false} (checked directly); rowVisibleAgain=true
[PASS] TC29.7 - before "Restore all": deletedFlag=true purgedFlag=true inDeletedPanel=0 (already excluded by the purged filter); after: deletedFlag=true purgedFlag=true (both untouched — restoreAll() never reaches a purged item at all), stillAbsentFromPanel=true, mainRowStillHidden=true
[PASS] TC29.8 - temp item ever appearing in Deleted Items panel=0
[PASS] TC29.9 - packing-purged-items-v1 directly after Factory Reset: null (checked via direct storage read)
[PASS] TC29.10 - bulk "Purge all" controls found in Deleted Items panel=0
[PASS] TC29.11 - custom-list item purge behaves identically to a PO/permanent item's: goneFromPanel=true purgeFlagSet=true
[PASS] TC29.12 - consoleErrors=[] pageErrors=[]

===== TOTAL (combined S28+S29 script, post-addendum): 34/34 PASS (0 N/A) =====

--- Regression baseline: see test-plans/S28-delete-whole-list.md for the full 162/162 breakdown (shared run) ---
```
