# Test Plan — S18: Delete an item

**STATUS: FORMALLY EXECUTED, 2026-08-26 — 9/9 PASS, zero defects.** Developer
implemented and self-verified S18-S20 (18/18, full regression clean). Formal
pass below is tester's own independent script, written fresh against the
actual on-disk markup rather than reusing developer's self-verification
script.

**Story:** As a user, I want to delete an item from a list, so that I can
remove things I don't want to see at all anymore — stronger than ignoring —
while still being able to get PO/permanent items back if I change my mind.

**Acceptance criteria:** see BACKLOG.md S18 row (2026-08-26) for the full
verbatim text — not duplicated here in full; key clauses quoted inline below.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented.

**Tooling:** Playwright, same setup as S1-S17. New localStorage key to assert
against: `packing-deleted-items-v1` (shape `{listId:{itemId:true}}`, same
pattern as `packing-ignored-items-v1`).

## Testability review summary (for scrum-master / developer)

### Clear enough to test as-is

Unlike S17, this story is modeled tightly on S10's already-shipped, already-
tested pattern (own storage key, hide-in-place, exclude-from-bulk-actions),
so almost everything here is a direct analog of an existing, already-passing
test case — no vague clauses found requiring a numeric/structural fix the way
S13's dim-treatment or S17's modal-check did.

- **Delete button exists everywhere an item can be acted on.** Main list row
  AND (once ignored) the Ignored Items panel entry — explicitly required
  because an ignored item's main-list row is hidden, so its Delete button
  there is unreachable; the AC's own stated reason for requiring the second
  location, not an inference on my part.
- **PO/permanent delete: hide-in-place + new storage key.** Direct analog of
  S10's TC10.2/TC10.3 — `hidden = true`, `packing-deleted-items-v1` entry set,
  persists across reload, `<li>` never removed/moved.
- **Checked-state and ignored-state untouched by delete.** Direct analog of
  S10's TC10.4 (checked-state untouched by ignoring) — same byte-identical
  comparison technique.
- **Temp item delete: outright removal, zero storage trace.** Direct analog
  of S8's TC8.5 (post-fix) — spliced from `list.items`, DOM `<li>` removed,
  `itemRowsByListId` entry dropped, `packing-deleted-items-v1` never written
  (not written-then-pruned; never written at all, matching the TC8.5 fix's
  precedent explicitly cited in the AC).
- **Excluded from S6/S7 bulk actions/label computation.** Direct analog of
  S10's TC10.6 — same skip-condition pattern, just a second condition
  (deleted) alongside the existing one (ignored).
- **Dual-state exclusion from the Ignored panel.** AC explicitly states the
  mechanism (`refreshIgnoredPanel()`'s filter gains a deleted-exclusion) and
  the exact expected behavior (disappears from Ignored panel the moment
  deleted, ignored flag stays true underneath) — concrete, no ambiguity.
- **No confirmation dialog on individual delete, any source.** Explicit,
  deliberate (PO scoped confirmation to S20's two actions only per the
  cross-story decisions list) — testable as a clean absence check (no
  `dialog` event fires).

### Non-blocking implementation-level notes (not escalated)

1. **Delete button's visual position relative to existing Save/Ignore/
   Unignore buttons on a row is unspecified.** Doesn't affect behavior or
   test outcomes (I'll select by text/role, not position), same tier as
   S14's icon-sizing-convention gap — flagging only so a test selector isn't
   written against an assumed DOM order that turns out wrong.
2. **Double-delete race (clicking Delete twice) isn't really reachable
   through normal UI flow** — the moment a row is hidden, its own Delete
   button is hidden with it, so there's no exposed way to click it twice.
   Not testing this as a dedicated TC; flagging only so it's not mistaken for
   an overlooked edge case.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC18.1 | Delete button exists, both locations | Inspect a normal (non-ignored) item row; ignore an item, inspect its Ignored-panel entry | Both a main-list row and an Ignored-panel entry expose a "Delete" `.item-action` button, for every source (po/temp/permanent) |
| TC18.2 | PO/permanent delete: hide-in-place, persists | Delete a PO item and a permanent item (via S9 promotion first) | Both rows hidden immediately (`hidden=true`, node stays in DOM); `packing-deleted-items-v1` gets `{listId:{itemId:true}}` for each; persists across reload, rows still hidden after |
| TC18.3 | Temp delete: outright removal, zero storage trace | Add a temp item, check it, delete it, reload | Item count returns to baseline immediately (before reload) — DOM node actually removed, not just hidden; `packing-deleted-items-v1` has no entry for it before OR after reload (never written, same as TC8.5's post-fix behavior) |
| TC18.4 | Checked/ignored state untouched by delete | Check an item, delete it; separately, ignore an item, delete it | `packing-state-v1` byte-identical before/after delete in both cases; ignored item's ignored-flag stays `true` underneath after delete (see TC18.6) |
| TC18.5 | Excluded from S6/S7 bulk actions/label | In a list with exactly one unchecked item, delete that item; read the list's S6 label; click it | Label reads "Deselect all" (deleted item excluded from "is everything checked", same as an ignored item); clicking does NOT change the deleted item's checked-state entry (force-action skips deleted items same as ignored ones) |
| TC18.6 | Dual-state: ignore → delete → disappears from Ignored panel live, ignored flag intact | Ignore an item (appears in Ignored panel per S11/S17), then delete it from the Ignored panel's own Delete button, without reloading | Item disappears from the Ignored panel immediately (live refresh, no reload — same "live update while panel open" precedent as S11's TC11.3); main-list row stays hidden; `packing-ignored-items-v1` entry for it is still `true` (untouched) |
| TC18.7 | No confirmation dialog on individual delete | Delete one item of each source (po/temp/permanent), listen for `dialog` events | Zero `dialog` events fire across all three deletes |
| TC18.8 | Independence | Delete one item from one list | Other items in the same list, and other lists entirely, are completely unaffected (counts, checked-state, labels) |
| TC18.9 | No console/pageerror during delete flow | Delete several items across sources/locations | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC18.1 | `node vacking-tests-s18-s20.js` (see below) | Delete button on both main-list row and Ignored-panel entry | Both counts = 1 | Pass |
| 1 | TC18.2 | same run | PO delete: hide-in-place, `packing-deleted-items-v1` set, persists across reload | hidden=true, node stays in DOM, `{"clothes":{"socks":true}}`, unchanged after reload | Pass |
| 1 | TC18.3 | same run | Temp delete: outright removal, zero storage trace before/after reload | Count unchanged (node actually removed, not hidden); no trace before or after reload | Pass |
| 1 | TC18.4 | same run | Checked/ignored state untouched by delete | `packing-state-v1` byte-identical, checked value preserved; ignored flag stays `true` after delete-from-Ignored-panel | Pass |
| 1 | TC18.5 | same run | Excluded from S6/S7 bulk actions/label | Label flips "Select all"->"Deselect all" on deleting the last unchecked item; force-click left its state entry `undefined` | Pass |
| 1 | TC18.6 | same run | Dual-state: ignore→delete→disappears from Ignored panel live, flag intact (**scrum-master's flagged case — independently re-proven, not taken on developer's word**) | Disappeared from Ignored panel live (1->0, no reload); main row still hidden; `packing-ignored-items-v1` flag stayed `true` underneath | Pass |
| 1 | TC18.7 | same run | No confirmation dialog on individual delete, any source | Zero `dialog` events across po/temp/permanent deletes | Pass |
| 1 | TC18.8 | same run | Independence | Toiletries/Electronics counts unaffected by a Clothes delete | Pass |
| - | TC18.9 | same run | Zero console/pageerror | `[]` | Pass |

**Overall verdict: PASS (9/9 test cases).** Executed 2026-08-26 via Playwright
(Edge, channel `msedge`, headless) against the actual `index.html`/`script.js`/
`style.css` on disk, written independently against S18's real implementation
rather than reused from developer's self-verification script. Zero defects
found. TC18.6 (the delete-side half of the ignore→delete→restore dual-state
interaction) specifically re-confirmed independently rather than trusted on
developer's self-verification alone — see test-plans/S19-view-restore-deleted-items.md's
TC19.4 for the restore-side half of the same round trip.

## Commands run and output

Script: `c:\tmp\pw-test\vacking-tests-s18-s20.js` (covers S18-S20 in one run,
written fresh against the real implementation), executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s18-s20.js
```

Raw output (S18 portion):

```
[PASS] TC18.1 - main-list row Delete button count: 1 (expect 1); Ignored-panel entry Delete button count: 1 (expect 1)
[PASS] TC18.2 - hidden=true (expect true), node stays in DOM count=1 (expect 1); packing-deleted-items-v1={"clothes":{"socks":true}}; after reload hidden=true, deleted-state={"clothes":{"socks":true}}
[PASS] TC18.3 - count before=7, after delete=7 (expect equal, outright removal not hide); node exists after delete: 0 (expect 0); after reload count=7 (expect 7); no packing-deleted-items-v1 trace before delete-completion=true, after reload=true (both expect true, never written)
[PASS] TC18.4 - packing-state-v1 byte-identical before/after delete: true (checked value preserved: true); packing-ignored-items-v1 for "pants" stays true underneath after delete-from-Ignored-panel: before=true, after=true (both expect true)
[PASS] TC18.5 - label before deleting last unchecked item: "Select all" (expect "Select all"); after deleting it: "Deselect all" (expect "Deselect all", deleted item excluded from computation); after clicking the control, deleted item's packing-state-v1 entry: undefined (expect undefined, force-action skipped it)
[PASS] TC18.6 - "soap" in Ignored panel before delete: 1 (expect 1), after delete (live, no reload): 0 (expect 0); main-list row still hidden: true (expect true); packing-ignored-items-v1 flag stays true underneath: true (expect true)
[PASS] TC18.7 - dialog events fired across po/temp/permanent deletes: 0 (expect 0)
[PASS] TC18.8 - Toiletries count 17->17, Electronics 10->10 (both expect unchanged after deleting one Clothes item)
[PASS] TC18.9 - console/pageerror across all S18 scenarios: [] (expect none)
```

Full combined summary (S18+S19+S20): `27/27 passed`. Full regression baseline
also re-run clean this same session: S1-S4 25/25, S13 12/12, S6/S7-v2 24/24,
S14 8/8, S8-S12 formal 38/38, TC8.5-fix 6/6, S17 14/14 (S17's own TC17.4/
TC17.13 updated in place to reflect S18-S20 correctly filling its two
previously-reserved sub-section slots — expected evolution per S17's own AC,
not a regression; documented inline in `vacking-tests-s17.js`). 154/154 total
across the full suite, zero collateral regression.

(To be filled in at execution time — no build exists yet.)
