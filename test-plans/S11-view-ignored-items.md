# Test Plan — S11: View ignored items

**STATUS: FINALIZED — selectors confirmed against developer's self-verified
build (2026-08-26); formal Playwright execution not yet run.** All open items
resolved.

**Story:** As a user, I want to view all items I've ignored, so that I can
review or reconsider them later.

**Acceptance criteria (verbatim, BACKLOG.md):** Dedicated view/section lists
every currently-ignored item, grouped by list; accessible from main UI without
leaving the page; reflects current ignored state accurately.

**Deliverable under test:** `index.html`/`script.js`, opened via `file://` URL.
Not yet implemented. Depends on S10.

**Tooling:** Playwright, same setup as S1-S14.

## Testability review summary (for scrum-master)

**All items resolved — confirmed against developer's implementation report
(2026-08-26):**
1. **UI treatment confirmed:** `details.ignored-panel`, collapsed by default
   (`open === false`) — the one panel that does NOT default open, unlike the
   main lists (S2) or the S5/S13 pattern elsewhere. Reachable without
   navigating away (just a `<details>`, same architectural family as S5's
   picker).
2. **S5-visibility question resolved as recommended:** shows regardless of a
   list's current S5 visibility — an ignored item appears here even if its
   list is currently hidden.
3. **Grouping confirmed:** `.ignored-group h3` (list name heading) +
   `.ignored-items li` entries underneath.
4. **Empty state confirmed, but a different class from S5's:**
   `.ignored-empty-state` with text "No ignored items." — deliberately a
   SEPARATE class from S5's `.empty-state`, so any test/selector assuming
   `.empty-state` is unique on the page needs to account for two distinct
   empty-state elements now (S5's "no lists selected" vs. this one).

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC11.1 | Panel exists, collapsed by default, no navigation | Inspect the page | `details.ignored-panel` exists with `open === false` on fresh load; opening it (click its summary) does not navigate away from `index.html` |
| TC11.2 | Lists every ignored item, grouped by list | Ignore one item on each of the 3 lists (via S10), open the panel | All 3 appear, each under its own `.ignored-group h3` heading, in `.ignored-items li` entries |
| TC11.3 | Reflects current state accurately, live | With the panel open, ignore one more item elsewhere | The panel includes the newly-ignored item without a reload |
| TC11.4 | Shows ignored items regardless of S5 visibility | Hide a list via S5 that has an ignored item on it; open the panel | Item still appears (confirmed behavior, not just recommended) |
| TC11.5 | Empty state: `.ignored-empty-state`, distinct from S5's `.empty-state` | With zero items ignored anywhere, open the panel | `.ignored-empty-state` shows text "No ignored items."; confirm this is a different element from S5's `.empty-state` (both can coexist on the page) |
| TC11.6 | No console/pageerror | Open/close the panel repeatedly, with and without ignored items present | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC11.1-TC11.6 | Pending — plan finalized against developer's self-verified build (2026-08-26), formal Playwright execution not yet run | | | |

**Overall verdict:** Not yet executed — plan is fully finalized with concrete
selectors, ready for formal execution next session.

## Commands run and output

(To be filled in at execution time.)
