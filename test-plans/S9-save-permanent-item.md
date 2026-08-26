# Test Plan — S9: Save a temp item permanently

**STATUS: FINALIZED — selectors confirmed against developer's self-verified
build (2026-08-26); formal Playwright execution not yet run.** All prior open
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
| - | TC9.1-TC9.7 | Pending — plan finalized against developer's self-verified build (2026-08-26), formal Playwright execution not yet run | | | |

**Overall verdict:** Not yet executed — plan is fully finalized with concrete
selectors, ready for formal execution next session.

## Commands run and output

(To be filled in at execution time.)
