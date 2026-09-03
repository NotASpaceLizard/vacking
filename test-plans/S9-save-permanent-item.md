# Test Plan — S9: Save a temp item permanently

**STATUS: DONE — formally executed 2026-08-26, PASS (7/7 test cases), zero
defects.** [Doc-sync correction, 2026-09-03, QA finding R9: frozen at
"formal Playwright execution not yet run" despite a completed, passing
Results table below — fixed to match the real state.] All prior open
items resolved.

**Story:** As a user, I want to save an added item permanently, so that it
appears on that list every time going forward.

**Acceptance criteria (verbatim, BACKLOG.md):** A temp item (S8) can be promoted
to permanent; persists across reloads via localStorage same as original
PO-supplied items; behaves identically to original items once permanent
(checkable, ignorable, etc.).

**Deliverable under test:** `index.html`/`script.js`, opened via `file://` URL.
Not yet implemented. Depends on S8's temp-item mechanism.

**Tooling:** Playwright, same setup as S1-S14.

## Testability review summary (for scrum-master)

**All items resolved — confirmed against developer's implementation report
(2026-08-26):**
1. **Promotion control:** every temp-sourced `<li>` has a `.item-action` button
   with text "Save" (alongside `.item-badge`).
2. **Visual identity confirmed complete:** clicking "Save" removes BOTH
   `.item-badge` and the "Save" button elements outright — actually removed
   from the DOM (verify via `.count() === 0`), not merely hidden. No leftover
   marker.
3. **Persistence confirmed:** appends `{listId, id, name}` to
   `packing-permanent-items-v1` (array); on load, each list's items = hardcoded
   PO items + permanent items reloaded from that key.
4. **Checked-state continuity:** promotion is an in-place `source` flip
   (`'temp'` -> `'permanent'`), not a delete-and-recreate — checked state was
   never at risk architecturally.
5. **Placement:** promoted items stay wherever their `<li>` already is in the
   DOM (no move); newly-added temp items were always appended at the end
   (TC8.2), so a promoted item's position is simply wherever it landed when
   added — no separate placement rule needed for promotion itself.
6. **ID-collision:** moot — temp ids are never derived from name (S8), so
   nothing to collide with at promotion time either.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC9.1 | Promotion control: `.item-action` "Save" | Add a temp item (S8), inspect its row | A `.item-action` button with text "Save" exists alongside `.item-badge` |
| TC9.2 | Persists across reload like an original item | Add a temp item, click "Save", reload | Item still present after reload, same name/id, checkable; `packing-permanent-items-v1` contains `{listId, id, name}` for it (S4 regression) |
| TC9.3 | Behaves identically post-promotion, markers actually removed | Click "Save" on a temp item | `.item-badge` and the "Save" button are both gone from the DOM (`.count() === 0`, not just hidden) |
| TC9.4 | Checked-state preserved through promotion | Check a temp item, click "Save", verify still checked; reload, verify still checked | Checked state survives both the promotion itself and the subsequent reload |
| TC9.5 | Independence | Promote one item on one list | Other items/lists' state completely unaffected |
| TC9.6 | Regression: S6/S7 dynamic labels account for promoted items post-reload | Promote an item, reload, then use its list's S6 control | Label correctly reflects the promoted item's checked state, and clicking the control force-changes it exactly like an original item — "no separate code path," confirmed |
| TC9.7 | No console/pageerror during promote flow | Promote several items | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC9.1 | `node vacking-tests-s8-s12-formal.js` (see below) | `.item-action` "Save" alongside `.item-badge` | Both present, count 1 each | Pass |
| 3 | TC9.2 | same run | Persists across reload, `packing-permanent-items-v1` has `{listId,id,name}` | Item present post-reload, name matches; storage entry exactly `{listId:"electronics", id:"temp-...", name:"borrowed charger"}` | Pass |
| 2 | TC9.3 | same run | `.item-badge`/"Save" both fully removed (`.count()===0`) | Both 0 immediately after click | Pass |
| 3 | TC9.4 | same run | Checked state survives promotion AND reload | true before reload, true after | Pass |
| 3 | TC9.5 | same run | Other items/lists unaffected | Clothes count, Toiletries label unchanged | Pass |
| 3 | TC9.6 | same run | S6 label/force-toggle treats promoted item identically, no separate code path | Label correctly "Select all" with only promoted item checked; force select-all checks promoted item too, label "Deselect all"; force deselect-all unchecks it too, label "Select all" | Pass |
| - | TC9.7 | same run | Zero console/pageerror | `[]` | Pass |

**Overall verdict: PASS (7/7 test cases).** Executed 2026-08-26 via Playwright
(Edge, channel `msedge`, headless) against the actual `index.html`/
`script.js` on disk. Zero defects found in S9 itself. Full regression
baseline re-run clean: S1-S4 25/25, S13 12/12, S6/S7 v2 24/24, S14 8/8.

## Commands run and output

Script: `c:\tmp\pw-test\vacking-tests-s8-s12-formal.js` (covers S8-S12 in one
run), executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s8-s12-formal.js
```

Raw output (S9 portion):

```
[PASS] TC9.1 - temp item row: .item-badge count=1 (expect 1), .item-action "Save" count=1 (expect 1)
[PASS] TC9.3 - after clicking Save: .item-badge count=0 (expect 0, removed not hidden), "Save" button count=0 (expect 0)
[PASS] TC9.2 - after reload: item present=true, name="borrowed charger"; packing-permanent-items-v1 entry: {"listId":"electronics","id":"temp-1787752643192-1","name":"borrowed charger"} (expect {listId:"electronics", id:"temp-1787752643192-1", name:"borrowed charger"})
[PASS] TC9.4 - checked state right after promotion (pre-reload)=true (expect true); after reload=true (expect true, survives both steps)
[PASS] TC9.5 - Clothes count 7->7, Toiletries label "Select all"->"Select all" (both expect unaffected by promoting one Electronics item)
[PASS] TC9.6 - post-reload, only promoted item checked in Electronics: true, label="Select all" (expect "Select all"); after force select-all: all checked=true, promoted item checked=true, label="Deselect all" (expect "Deselect all"); after force deselect-all: all unchecked=true, promoted item unchecked=true, label="Select all" (expect "Select all") - promoted item force-toggles exactly like an original item
[PASS] TC9.7 - console/pageerror across all S9 scenarios: [] (expect none)
```

Full regression baseline re-run (unmodified prior scripts), all clean:

```
cd /c/tmp/pw-test && node vacking-tests.js        -> 25/25 passed
cd /c/tmp/pw-test && node vacking-tests-s13.js    -> 12/12 passed
cd /c/tmp/pw-test && node vacking-tests-s6-s7-v2.js -> 24/24 passed
cd /c/tmp/pw-test && node vacking-tests-s14.js    -> 8/8 passed (own TCs)
```

Screenshot evidence: `c:\tmp\pw-test\s8-s12-formal-01-full-state.png`.
