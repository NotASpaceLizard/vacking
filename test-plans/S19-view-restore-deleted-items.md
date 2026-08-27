# Test Plan — S19: View and restore deleted items

**STATUS: FORMALLY EXECUTED, 2026-08-26 — 9/9 PASS, zero defects.** Developer
implemented and self-verified S18-S20 (18/18, full regression clean). Formal
pass below is tester's own independent script.

**Story:** As a user, I want to view and restore items I've deleted, so that
I can get back a PO or permanent item I removed by mistake or changed my mind
about (temp items are never recoverable, per S18).

**Acceptance criteria:** see BACKLOG.md S19 row (2026-08-26) for full verbatim
text; key clauses quoted inline below.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented. Depends on S18's `packing-deleted-items-v1`
store existing.

**Tooling:** Playwright, same setup as S1-S18.

## Testability review summary (for scrum-master / developer)

### Clear enough to test as-is

- **Third Tools sub-section, own `<details>`/`<summary>`, mirrors "Ignored
  items" architecture exactly.** AC is explicit that this sub-section — unlike
  the flat `<h2>`-only "Show/hide lists" — needs its own disclosure state,
  same reasoning already resolved for S17's "Ignored items" (live per-entry
  content to disclose). No ambiguity here the way S17's original "verbatim"
  wording had — this AC states the mechanism outright.
- **Lists every deleted item, grouped by list, ignoring S5 visibility, never
  temp items.** Direct analog of S11's TC11.2/TC11.4 (grouping, S5-visibility
  independence) — same technique, new selector target.
- **Restore clears only the deleted flag; checked/ignored state untouched.**
  Direct analog of S12's TC12.3/TC12.4.
- **Exact original position on restore.** Direct analog of S12's TC12.5 — the
  AC states the exact same "hidden derives from a boolean OR, re-evaluated on
  restore" mechanism (ignored-OR-deleted here, vs. just ignored before),
  which is *more* precisely specified than S12 originally was, not less.
- **Auto-expand-when-non-empty.** Direct analog of S17's TC17.7 — literally
  described as mirroring the same one-directional `anyIgnored`→`anyDeleted`
  pattern. No new ambiguity.
- **The dual-state restore destination (main list vs. Ignored panel).** This
  is the AC's most consequential clause and it's stated unambiguously:
  "reappears exactly wherever its other state already puts it: back in the
  main list if not ignored, or back in the Ignored Items panel if still
  ignored underneath." Concrete, falsifiable, and exactly the sequence
  scrum-master flagged for a dedicated test (see TC19.4) — good AC hygiene,
  no gap to raise here, just confirming it's as testable as it reads.

### Non-blocking implementation-level notes (not escalated)

1. **Per-list group heading/class-naming convention for the Deleted panel is
   implied, not stated.** AC says this "mirrors `refreshIgnoredPanel()`'s
   exact grouping shape: one group per list with entries, a heading, a `<ul>`
   of entries" — strongly implies a `.deleted-group`/`.deleted-items`-style
   naming parallel to `.ignored-group`/`.ignored-items` (reusing the exact
   same class names would collide and break existing S11 selectors, so
   distinct names are assumed, not confirmed). Flagging only so my eventual
   test script's selectors are agreed rather than guessed — same tier as
   S14's icon-sizing-convention gap, not a blocker.
2. **S19's Restore is source-agnostic (po AND permanent), by contrast with
   S20's po-only "Restore original items."** Not itself ambiguous — the AC
   places no source restriction on S19's Restore button — but worth stating
   explicitly here since it's the load-bearing contrast for TC19.8/TC20.2's
   pairing (a promoted item must be restorable via S19's individual button
   but NOT via S20's bulk one). Confirming my reading is correct, not
   flagging a gap.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC19.1 | Deleted-items sub-section exists, own disclosure, default collapsed, correctly ordered | Open Tools | Third sub-section (after "Show/hide lists" and "Ignored items"), own `<details>`/`<summary>Deleted items</summary>`, collapsed by default on a fresh load with nothing deleted |
| TC19.2 | Lists every deleted item, grouped by list, ignores S5 visibility, excludes temp | Delete a PO item, a permanent item, and (separately) a temp item, across 2 different lists; hide one of those lists via S5 | Both non-temp deleted items appear, grouped under their own list's heading, regardless of that list's current visibility; the temp item never appears (S18 guarantees no storage entry for it to read) |
| TC19.3 | Restore clears only the deleted flag | Restore a deleted PO item | `packing-deleted-items-v1` flag cleared for it; `packing-state-v1`/`packing-ignored-items-v1` entries for it are byte-identical before/after restore |
| TC19.4 | Dual-state restore destination (full round trip, scrum-master's flagged case) | Ignore an item, then delete it (disappears from Ignored panel per S18/TC18.6), then Restore it from the Deleted panel | Item reappears in the **Ignored Items panel**, NOT the main list — its ignored flag was never touched, so restoring from Deleted correctly routes it back to wherever its remaining state says it belongs |
| TC19.5 | Exact original position on restore | Delete a middle item in a 7-item list, restore it | Its index in the list is identical before delete and after restore; no DOM move at any point |
| TC19.6 | Auto-expand-when-non-empty | Delete >=1 item, open Tools | Deleted item(s) visible without any extra click beyond opening Tools (mirrors TC17.7 exactly) |
| TC19.7 | Refreshes on all 4 trigger sources (resolved 2026-08-26: triggers 1-3 are live refresh calls with no reload; trigger 4 is satisfied automatically since Factory Reset is a genuine page reload, not a special-cased refresh) | (1) delete an item — panel updates live; (2) restore it from this panel — panel updates live; (3) delete a PO item, then use S20's "Restore original items" — panel drops the entry live, no reload; (4) delete another item, then use S20's "Factory reset" — panel is simply gone/empty after the resulting page reload completes, same as every other piece of pristine first-load state | Triggers 1-3 correctly refresh this panel's content live, no reload; trigger 4's "refresh" is the panel re-initializing from scratch post-reload, not a distinct code path |
| TC19.8 | Source-agnostic restore (contrast setup for S20's po-only scope) | Promote a temp item to permanent (S9), delete it, restore it via S19's Restore button | Succeeds — S19's Restore has no source restriction, unlike S20's "Restore original items" (see TC20.2) |
| TC19.9 | No console/pageerror | Delete/restore several items across sources, toggle the panel repeatedly | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC19.1 | `node vacking-tests-s18-s20.js` (see below) | 3rd sub-section, own disclosure, collapsed by default | Order `["Show/hide lists","Ignored items","Deleted items","Reset options"]`; `open=false` on fresh load | Pass |
| 1 | TC19.2 | same run | Lists every deleted item grouped by list, ignores S5 visibility, excludes temp | Clothes+Electronics groups present (Electronics included despite being S5-hidden); temp item absent | Pass |
| 1 | TC19.3 | same run | Restore clears only the deleted flag | `packing-deleted-items-v1` cleared; `packing-state-v1` untouched, still checked | Pass |
| 1 | TC19.4 | same run | Dual-state restore destination (**scrum-master's flagged case — independently re-proven**) | Reappeared in the Ignored Items panel (count=1); main-list row stayed hidden (still ignored underneath) | Pass |
| 1 | TC19.5 | same run | Exact original position on restore | Index identical before delete (3) and after restore (3) | Pass |
| 1 | TC19.6 | same run | Auto-expand-when-non-empty | `deleted-panel.open=true` while Tools itself still closed; visible with no further click once Tools opened | Pass |
| 1 | TC19.7 | same run | Refreshes on all 4 trigger sources | Delete->1, panel-restore->0, "Restore original items" (no reload)->0, Factory Reset (real reload)->empty-state present | Pass |
| 1 | TC19.8 | same run | Source-agnostic restore (contrast setup for S20's po-only scope) | Permanent item present before restore (1), gone after S19's own Restore (0), main row visible again | Pass |
| - | TC19.9 | same run | Zero console/pageerror | `[]` | Pass |

**Overall verdict: PASS (9/9 test cases).** Executed 2026-08-26 via Playwright
(Edge, channel `msedge`, headless) against the actual `index.html`/`script.js`/
`style.css` on disk, written independently against S19's real implementation.
Zero defects found. TC19.4 (the restore-side half of the ignore→delete→
restore dual-state interaction scrum-master specifically asked to be
independently re-proven, not taken on developer's word alone) confirmed
clean — paired with TC18.6's delete-side half in the same run.

## Commands run and output

Script: `c:\tmp\pw-test\vacking-tests-s18-s20.js` (covers S18-S20 in one run),
executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s18-s20.js
```

Raw output (S19 portion):

```
[PASS] TC19.1 - sub-section order: ["Show/hide lists","Ignored items","Deleted items","Reset options"] (expect "Deleted items" 3rd); collapsed on fresh load with nothing deleted: open=false (expect false)
[PASS] TC19.2 - .deleted-group headings: ["Clothes","Electronics"] (expect Clothes+Electronics, Electronics included despite being S5-hidden); entries: "socksRestore | perm for TC19.2Restore"; temp item absent: true (expect true, S18 guarantees no storage entry to read)
[PASS] TC19.3 - packing-deleted-items-v1 flag cleared for "underwear": false (expect not true); packing-state-v1 untouched, still checked: true (expect true)
[PASS] TC19.4 - after ignore->delete->restore: "shampoo" reappears in the Ignored Items panel: 1 (expect 1, count===1); main-list row still hidden (still ignored underneath, correctly NOT revealed in main list): true (expect true)
[PASS] TC19.5 - "pants" index before delete=3, after restore=3 (expect identical, no DOM move)
[PASS] TC19.6 - deleted-panel.open=true (expect true) while Tools itself still closed=true (expect true); after the one click to open Tools, item visible with no further click: true (expect true)
[PASS] TC19.7 - after delete: panel count=1 (expect 1); after restore via panel: 0 (expect 0); after delete + "Restore original items" (no reload): 0 (expect 0, live refresh); after delete + Factory Reset (real reload): .deleted-empty-state present=1 (expect 1, panel trivially empty post-reload)
[PASS] TC19.8 - permanent item present in Deleted panel before restore: 1 (expect 1), gone after S19's own Restore: 0 (expect 0); main row visible again: true (expect true) - S19's Restore is source-agnostic
[PASS] TC19.9 - console/pageerror across all S19 scenarios: [] (expect none)
```

Full combined summary and regression baseline: see test-plans/S18-delete-item.md's
"Commands run and output" section (same script, same run — 27/27 across all
three stories, 154/154 full-suite regression).

(To be filled in at execution time — no build exists yet.)
