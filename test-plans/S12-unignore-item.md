# Test Plan — S12: Unignore an item

**STATUS: DRAFT — testability review, sprint 5 just kicked off. NOT finalized.**
Depends on S10 and S11 existing first.

**Story:** As a user, I want to unignore an item, so that it returns to its
normal list.

**Acceptance criteria (verbatim, BACKLOG.md):** From the ignored-items view
(S11), user can unignore an item; item returns to its original list in its
prior checked/unchecked state; persists via localStorage.

**Deliverable under test:** `index.html`/`script.js`, opened via `file://` URL.
Not yet implemented. Depends on S10/S11.

**Tooling:** Playwright, same setup as S1-S14.

## Testability review summary (for scrum-master)

**Fully specified, testable once built:** unignoring from the S11 view returns
the item to its list, visible in normal view again, in its exact prior
checked/unchecked state, persisted via localStorage.

**Open — needs a decision:**
1. **Unignore control selector** — TBD, lives within S11's view.
2. **Order/position preservation.** Does the item return to its *original
   position* in the list, or get appended at the end? This matters most for
   *original PO items* specifically, since S1's AC requires "exact items/order
   from PO spec" — if a user ignores and later unignores an original item and
   it comes back in the wrong position, that's arguably a regression against
   S1's still-Done AC, not just a cosmetic nit. Flagging this as a real
   regression risk to confirm during developer's sanity check, not merely a
   nice-to-have. For temp/permanent items (whose order was never spec'd beyond
   "appears in the list"), position fidelity matters less.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC12.1 | Unignore control exists in the S11 view | Ignore an item, open the S11 view | A control to unignore it exists per listed item |
| TC12.2 | Returns to normal list view, no reload | Unignore an item | It reappears in its list's normal rendered items immediately |
| TC12.3 | Prior checked/unchecked state restored exactly | Check an item, ignore it, unignore it | Its checked/unchecked state matches exactly what it was before ignoring (not reset to unchecked) |
| TC12.4 | Persists via localStorage | Unignore an item, reload | Item still present in normal view, correct state, after reload |
| TC12.5 `[OPEN — needs a decision]` | Original position preserved, esp. for original PO items (regression risk against S1) | Ignore an original PO item from the *middle* of its list (not first/last), unignore it | Item returns to its original index in the list, not appended at the end — pending developer confirmation this is how it's implemented |
| TC12.6 | Removed from the S11 view immediately | Unignore an item while the S11 view is open | It disappears from the ignored view without needing to reopen it |
| TC12.7 | No console/pageerror during unignore flow | Unignore several items | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC12.1-TC12.7 | Pending — awaiting developer implementation (sprint 5 just kicked off), depends on S10/S11 | | | |

**Overall verdict:** Not yet executed — plan drafted from the AC, no build
exists yet to test against.

## Commands run and output

(To be filled in at execution time.)
