# Test Plan — S7: Global check-all / uncheck-all across displayed lists

**Story:** As a user, I want to check or uncheck every item across all currently
displayed lists at once, so that I can reset everything in one action.

**Acceptance criteria (verbatim, BACKLOG.md, as finalized 2026-08-24):** Two separate
global controls — "Check all" and "Uncheck all" — each affecting only currently
displayed (per S5) lists; sets every item in every displayed list to the specified
end state; hidden/deselected lists' underlying data must remain untouched (not just
visually unaffected); persists like S4/S6.

**Deliverable under test:** `index.html`/`script.js`, opened via `file://` URL.
Depends on S5 (list visibility) and S6 (per-list force-to-state semantics) both being
implemented, since this story's key AC clause is explicitly cross-cutting.

**Note on TC7.5/TC7.6 (confirmed 2026-08-24):** Per developer, the global toggle
iterates only currently-visible list ids, so hidden lists' data being untouched is
structurally guaranteed by the architecture, not incidental. Still testing it
directly rather than taking that as given.

**Tooling:** Playwright, same setup as S1-S4.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC7.1 | Two global controls exist | Inspect the page | A global "Check all" and a global "Uncheck all" control exist, distinct from any per-list (S6) controls |
| TC7.2 | Global check all, all displayed | With all 3 lists displayed, click global "Check all" | All 34 items across all 3 lists become checked |
| TC7.3 | Global uncheck all, all displayed | With all 3 lists displayed and fully checked, click global "Uncheck all" | All 34 items become unchecked |
| TC7.4 | Force, not toggle, from mixed state | Set a genuinely mixed state across displayed lists; click global "Check all" | Every displayed item becomes checked, regardless of prior state |
| TC7.5 | Hidden list's data untouched by global toggle | Set a known checked-state on a list (e.g. check items 1 and 3), hide that list via S5, then click global "Check all" while it's hidden | The two still-displayed lists become fully checked; the hidden list's localStorage state is unchanged from its pre-hide value (not force-checked) |
| TC7.6 | Hidden list's untouched state confirmed on re-show | Re-show the list hidden in TC7.5 (no reload) | It displays exactly its pre-hide state (items 1 and 3 checked, rest unchecked) — proves the global toggle skipped it at the data level, not just visually |
| TC7.7 | Persists like S4/S6 | After a global toggle affecting the displayed lists, reload | Displayed lists retain the toggled state; the list that was hidden during the toggle retains its untouched pre-hide state — both survive reload correctly |
| TC7.8 | No collateral re-expand of a collapsed list (regression, per developer's own review) | Collapse one displayed list via S2 (e.g. Toiletries), then click a global "Check all"/"Uncheck all" | Toiletries stays collapsed after the global bulk action — confirms the in-place update doesn't fall back to a full `render()` that would force every `<details>` open, same regression risk as S6 |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC7.1 | Pending — awaiting developer "done" report for S7 (and S5/S6) | 2 distinct global controls | | |
| 2 | TC7.2 | Pending | All displayed items checked | | |
| 2 | TC7.3 | Pending | All displayed items unchecked | | |
| 2 | TC7.4 | Pending | Force-to-state from mixed | | |
| 3 | TC7.5 | Pending | Hidden list's data untouched | | |
| 3 | TC7.6 | Pending | Untouched state confirmed on re-show | | |
| 4 | TC7.7 | Pending | Correct persistence for both displayed and hidden lists | | |
| (regression, S2) | TC7.8 | Pending | Collapsed list stays collapsed after global bulk action | | |

**Overall verdict:** Not yet executed — depends on S5 and S6 also being done, since
several test cases here are explicitly cross-story scenarios.

## Commands run and output

(To be filled in at execution time.)
