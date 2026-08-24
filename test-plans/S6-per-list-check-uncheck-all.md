# Test Plan — S6: Per-list check-all / uncheck-all

**Story:** As a user, I want to check or uncheck every item in one list at once, so
that I can quickly reset or complete a list.

**Acceptance criteria (verbatim, BACKLOG.md, as finalized 2026-08-24):** Each list has
two separate controls — a "Check all" button and an "Uncheck all" button (not a
single ambiguous toggle); each forces every item in that list to the specified end
state regardless of starting mixed state; persists like S4.

**Deliverable under test:** `index.html`/`script.js`, opened via `file://` URL.

**Tooling:** Playwright, same setup as S1-S4.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC6.1 | Two controls per list | Inspect each of the 3 lists | Each has a distinct "Check all" and "Uncheck all" control (6 controls total) |
| TC6.2 | Check all from empty | Start a list fully unchecked; click its "Check all" | Every item in that list becomes checked |
| TC6.3 | Uncheck all from full | Start a list fully checked; click its "Uncheck all" | Every item in that list becomes unchecked |
| TC6.4 | Check all from mixed state (force, not toggle) | Manually set a genuinely mixed state (some checked, some not) in a list; click "Check all" | ALL items become checked, including ones already checked and ones that weren't — confirms force-to-state, not per-item toggle |
| TC6.5 | Uncheck all from mixed state (force, not toggle) | From the same list now fully checked, manually uncheck one item to create a different mixed pattern; click "Uncheck all" | ALL items become unchecked |
| TC6.6 | Per-list independence | Click "Check all" on Clothes only | Toiletries and Electronics' item states are completely unaffected (unchanged from whatever they were before) |
| TC6.7 | Persists like S4 | Click "Check all" on a list, reload | Every item in that list is still checked after reload (localStorage updated for all items in that list, not just some) |
| TC6.8 | No collateral re-expand of a collapsed list (regression, per developer's own review) | Collapse a list via S2 (e.g. Electronics), then click "Check all"/"Uncheck all" on a *different* list (e.g. Clothes) | Electronics stays collapsed after the bulk action on Clothes — confirms the in-place checkbox update doesn't fall back to a full `render()` that would force every `<details>` open |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC6.1 | Pending — awaiting developer "done" report for S6 | 6 distinct controls (2 x 3 lists) | | |
| 2 | TC6.2 | Pending | Check all forces full-checked | | |
| 2 | TC6.3 | Pending | Uncheck all forces full-unchecked | | |
| 2 | TC6.4 | Pending | Check all from mixed = force all checked | | |
| 2 | TC6.5 | Pending | Uncheck all from mixed = force all unchecked | | |
| 2 | TC6.6 | Pending | Other lists unaffected | | |
| 3 | TC6.7 | Pending | Persists across reload | | |
| (regression, S2) | TC6.8 | Pending | Collapsed list stays collapsed after unrelated bulk action | | |

**Overall verdict:** Not yet executed.

## Commands run and output

(To be filled in at execution time.)
