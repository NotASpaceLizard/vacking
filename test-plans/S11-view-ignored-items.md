# Test Plan — S11: View ignored items

**STATUS: DRAFT — testability review, sprint 5 just kicked off. NOT finalized.**
Depends on S10 (ignoring) existing first.

**Story:** As a user, I want to view all items I've ignored, so that I can
review or reconsider them later.

**Acceptance criteria (verbatim, BACKLOG.md):** Dedicated view/section lists
every currently-ignored item, grouped by list; accessible from main UI without
leaving the page; reflects current ignored state accurately.

**Deliverable under test:** `index.html`/`script.js`, opened via `file://` URL.
Not yet implemented. Depends on S10.

**Tooling:** Playwright, same setup as S1-S14.

## Testability review summary (for scrum-master)

**Fully specified, testable once built:** a view exists, reachable without
navigating away from the page (consistent with this being a single static-file
app — no separate URL/route, just an in-page toggle, same architectural family
as S5's `<details>`-based picker); it lists every currently-ignored item grouped
by list; it stays accurate as ignored state changes.

**Open — needs a decision:**
1. **Exact UI treatment** (modal, `<details>` section, etc.) — TBD, developer's
   call, same pattern as every other UI-shape question this project has had.
2. **Does the view respect S5's list-visibility filter?** I.e. if a list is
   currently hidden via S5, do its ignored items still show up in this view, or
   only ignored items belonging to currently-*displayed* lists? The AC doesn't
   say. I'd lean toward "show all ignored items regardless of S5 visibility" —
   this view's whole purpose is a comprehensive review/reconsider feature,
   which feels like a different concern from the main display filter (same
   reasoning independence S5's AC already establishes between "what's shown"
   and "what's checked" — I'd extend it to "what's ignorable-reviewable" too)
   — but this is a product call, not mine to make unilaterally. TC11.4 below
   is written to be finalized either way once decided.
3. **Empty state when nothing is ignored anywhere** — reasonable default is a
   friendly message (same precedent as S5's empty-state), not a blank/broken
   section, but not explicitly required by the AC; flagging the expectation
   rather than assuming it's guaranteed.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC11.1 | View is reachable from main UI, no navigation | Inspect the page for a control that opens the ignored-items view | Exists somewhere; opening it does not navigate away from `index.html` (no `page.goto`, just DOM state change) |
| TC11.2 | Lists every ignored item, grouped by list | Ignore one item on each of the 3 lists (via S10), open the view | All 3 appear, each under its own list's group/heading |
| TC11.3 | Reflects current state accurately, live | With the view open (or freshly reopened), ignore one more item elsewhere | The view includes the newly-ignored item without a reload |
| TC11.4 `[OPEN — needs a decision]` | Interaction with S5's visibility filter | Hide a list via S5 that has an ignored item on it; open the ignored view | Item still appears in the view if hidden lists are included (recommended), or is excluded if not — expected value pinned down once decided |
| TC11.5 | Empty state when nothing is ignored | With zero items ignored anywhere, open the view | A friendly message is shown, not a blank/broken section (pending confirmation this is the intended default, same precedent as S5's empty state) |
| TC11.6 | No console/pageerror | Open/close the view repeatedly, with and without ignored items present | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC11.1-TC11.6 | Pending — awaiting developer implementation (sprint 5 just kicked off), depends on S10 | | | |

**Overall verdict:** Not yet executed — plan drafted from the AC, no build
exists yet to test against.

## Commands run and output

(To be filled in at execution time.)
