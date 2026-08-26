# Test Plan — S12: Unignore an item

**STATUS: FINALIZED — selectors confirmed against developer's self-verified
build (2026-08-26); formal Playwright execution not yet run.** All open items
resolved.

**Story:** As a user, I want to unignore an item, so that it returns to its
normal list.

**Acceptance criteria (verbatim, BACKLOG.md):** From the ignored-items view
(S11), user can unignore an item; item returns to its original list in its
prior checked/unchecked state; persists via localStorage.

**Deliverable under test:** `index.html`/`script.js`, opened via `file://` URL.
Not yet implemented. Depends on S10/S11.

**Tooling:** Playwright, same setup as S1-S14.

## Testability review summary (for scrum-master)

**All items resolved — confirmed against developer's implementation report
(2026-08-26):**
1. **Unignore control confirmed:** each `.ignored-items li` entry has a
   `.item-action` button with text "Unignore".
2. **Position-preservation confirmed for free, not just "should work":** the
   original `<li>` is never removed/moved — ignoring only ever toggled
   `hidden`. Unignoring just clears `hidden`; the checkbox's correct prior
   value was never at risk since the node never left the DOM. Applies
   identically to PO, permanent, and temp items. Developer's own test
   confirmed via an index-in-list check, not just visual inspection — same
   rigor I'd have wanted.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC12.1 | Unignore control: `.item-action` "Unignore" in the S11 panel | Ignore an item, open `details.ignored-panel` | A `.item-action` button with text "Unignore" exists on its entry |
| TC12.2 | Returns to normal list view, no reload | Click "Unignore" | Its original `<li>` (never removed, only `hidden`) has `hidden` cleared and reappears in its list's normal rendered items immediately |
| TC12.3 | Prior checked/unchecked state restored exactly | Check an item, ignore it, unignore it | Its checked/unchecked state matches exactly what it was before ignoring (the checkbox never moved, so nothing needed restoring) |
| TC12.4 | Persists via `packing-ignored-items-v1` | Unignore an item, reload | Item still present in normal view, correct state, after reload; its entry is gone from `packing-ignored-items-v1` |
| TC12.5 | Original position preserved exactly (regression check against S1) | Ignore an original PO item from the *middle* of its list (not first/last), unignore it | Item is at its original index in the DOM — confirmed via index-in-list check, not just "looks right" |
| TC12.6 | Removed from the S11 panel immediately | Unignore an item while the panel is open | It disappears from `.ignored-items` without needing to reopen the panel |
| TC12.7 | No console/pageerror during unignore flow | Unignore several items | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC12.1-TC12.7 | Pending — plan finalized against developer's self-verified build (2026-08-26), formal Playwright execution not yet run | | | |

**Overall verdict:** Not yet executed — plan is fully finalized with concrete
selectors, ready for formal execution next session.

## Commands run and output

(To be filled in at execution time.)
