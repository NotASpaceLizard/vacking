# Test Plan — S23: Bulk controls for the Tools sub-sections without one yet

**STATUS: AC clarifications resolved (main, 2026-08-26) — test cases now fully
specified; still pending developer sanity check + implementation, no build
exists to execute against yet.** Sprint 10. Requested with the same rigor as
prior batches. Two open questions this review surfaced were resolved
directly by main the same day (implementation/UX-detail authority, no PO
escalation) — see "Resolved by main's direct decision" below and
QUESTIONS.md.

**Story:** As a user, I want bulk controls in the Tools sub-sections that
don't have one yet, so that I don't have to toggle every list/ignored
item/deleted item one at a time.

**Acceptance criteria:** see BACKLOG.md S23 row (2026-08-26) for full verbatim
text; key clauses quoted inline below.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — confirmed directly against the actual
on-disk `script.js` (no "Unignore all"/"Restore all"/picker bulk-visibility
control exists anywhere yet).

**Tooling:** Playwright, same setup as S1-S20. No network mocking needed
(unlike S16) — this story is pure DOM/storage interaction.

## Testability review summary (for scrum-master / developer)

### Clear enough to test as-is

- **Three controls, one per sub-section, exact placement.** "Show/hide
  lists"' bulk button before its checkbox list; "Ignored items"'/"Deleted
  items"' bulk buttons before their grouped per-list entries, rendered
  unconditionally even when the panel's own empty-state message is showing.
  All explicit, directly testable via DOM-order assertions.
- **"Show/hide lists" bulk control mirrors S6/S7's exact dynamic-label
  pattern.** Same label/click semantics already proven twice in this
  codebase — direct analog, no new mechanic to design a test for.
- **"Show/hide lists" bulk control does NOT special-case `weatherTriggered`
  lists for its own *select-all/deselect-all effect*.** Explicit, and
  explicitly contrasted against S16's default-visibility fallback (which
  does exclude them) — testable as a straight "all 11 lists toggle
  uniformly" assertion.
- **"Unignore all" — scope includes temp items.** Explicit and precisely
  worded: "all sources shown in that panel today (po/permanent via
  `ignoredState`, AND temp via `item.ignored`)". Testable directly — ignore
  one item of each source, click "Unignore all," confirm all three clear.
- **"Restore all" — po/permanent only, temp never applicable.** Explicit,
  and explains why (temp items are never tracked in
  `packing-deleted-items-v1` at all, per S18) — no source-branching nuance
  to test for since there's nothing to branch on.
- **"Restore all" is strictly broader than S20's existing "Restore original
  items."** Explicit contrast already spelled out in the AC itself
  (`source==='po'`-only vs. every source) — directly testable by pairing
  against S20's own existing TC20.2 setup (a promoted-then-deleted item):
  S20's action should leave it deleted; S23's should restore it.
- **No `window.confirm()` on any of the three.** Explicit, consistent with
  the AC's own stated reasoning (non-destructive/reversible, same class as
  their individual per-row equivalents). Testable as a clean absence check.
- **All three buttons always-visible/enabled regardless of current state.**
  Explicit, same precedent as S7/S20. Testable directly.

### Resolved by main's direct decision (2026-08-26)

Both came from cross-checking this story's text against S16's own,
already-shipped implementation directly (read `dismissedWeatherLists`'s
actual mechanics in `script.js` rather than reasoning from the AC alone) —
same kind of check that caught S17's double-disclosure and S20's
live-update gaps by reading one story's wording against a sibling story's
real, already-built behavior instead of in isolation.

1. **Bulk visibility control's interaction with dismissal-tracking —
   resolved asymmetrically, not symmetrically as originally guessed.**
   Bulk **deselect** must extend `dismissedWeatherLists` tracking exactly
   like the individual checkbox's own `change` handler does — every
   `weatherTriggered` list the bulk action forces off gets registered as
   dismissed, so a later auto-trigger doesn't silently re-add it. Rationale
   (main): the AC's own "unambiguous manual intent" language argues for
   extending the protection to a deliberate "clear everything" gesture, not
   skipping it. Bulk **select**, however, does **not** need the same
   treatment — checking a weather list via the bulk button is consistent
   with what an auto-trigger would do anyway, so there's no "fighting the
   user" conflict on that side to guard against; a stale dismissal flag left
   behind on an already-checked box is behaviorally inert regardless (the
   flag only ever matters when deciding whether to *auto-check* something
   currently unchecked). TC23.6 (deselect-side) needed no change — it was
   already written to the confirmed reading. TC23.7 (select-side) rewritten
   below to test the resolved asymmetric behavior rather than the originally
   -guessed symmetric one.
2. **"Unignore all"/"Restore all" global-label recompute — confirmed yes to
   both, a documentation oversight in the AC, not a real open question.**
   Every other bulk-state-change in this app already recomputes both the
   affected list's own label and the global one; there was never a reason
   to think these two would be the exception. TC23.9/TC23.13 already written
   to this reading — no change needed.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC23.1 | "Show/hide lists" bulk control exists, correctly placed, dynamic label | Open Tools | A button appears before the checkbox list in the "Show/hide lists" sub-section; label reads "Select all" or "Deselect all" depending on current picker state |
| TC23.2 | Clicking forces all 11 lists to the resulting end state, uniformly (no weatherTriggered special-casing) | From a mixed picker state, click the bulk button | All 11 checkboxes (incl. Rain/Cold/Snow) end up in the same state; `packing-visible-lists-v1` reflects it with one save call, not eleven |
| TC23.3 | Label recomputes from all 3 named event sources | (1) toggle one picker checkbox individually; (2) click the bulk button itself; (3) trigger a weather auto-show (route-mock a RAINY fixture, per S16's existing pattern) | Label correctly reflects the picker's current state after each of the 3 triggers, without a reload |
| TC23.4 | Label recompute after the bulk click also correctly re-derives `setListVisible`'s existing empty-state/global-label side effects | Bulk-deselect all 11 lists | `.empty-state` becomes visible; S7's global control label updates to "Select all" (vacuous empty-scope default, same as today) |
| TC23.5 | No confirmation dialog | Click the bulk button in either direction | Zero `dialog` events |
| TC23.6 | Bulk-deselect routes through the same dismissal-tracking logic as an individual uncheck (resolved 2026-08-26: required) | Route-mock RAINY, enter a destination (Rain auto-checks); click the picker's bulk "Deselect all" (forces Rain off along with everything else); route-mock RAINY again for a second destination | Rain stays unchecked after the second fetch — the bulk action gave Rain the same "don't re-force this" protection an individual uncheck already has |
| TC23.7 | Bulk-select does NOT need to clear a prior dismissal — resolved 2026-08-26 as an intentional asymmetry, not a gap (checking a weather list via bulk-select is consistent with what an auto-trigger would do anyway, so there's no "fighting the user" conflict on this side) | Dismiss Rain (uncheck it individually after an auto-trigger); click the picker's bulk "Select all" (re-checks Rain along with everything else) | Rain ends up checked, same as any other list forced on by the bulk action — whether or not a stale `dismissedWeatherLists.rain` flag is left behind internally is not asserted, since main confirmed it's behaviorally inert either way (only matters when deciding whether to auto-check something currently *unchecked*) |
| TC23.8 | "Ignored items" bulk control exists, correctly placed, renders even when empty | Open Tools with zero ignored items | "Unignore all" button present before the (empty) grouped entries, coexisting with the "No ignored items." message |
| TC23.9 | "Unignore all" clears every ignored item across every list/source in one action, recomputes both per-list and global labels (resolved 2026-08-26: both required, documentation oversight in the AC) | Ignore one po item, one permanent item, one temp item, across 2 different lists (each list otherwise fully checked); click "Unignore all" | All 3 items' rows un-hide; `packing-ignored-items-v1` entries cleared for the po/permanent ones (temp's `item.ignored` also false, never touches storage); both affected lists' labels recompute AND the global label recomputes |
| TC23.10 | "Unignore all" is a single combined UI update, not a refresh-per-item | Ignore 3 items, click "Unignore all" | `refreshIgnoredPanel()` effectively runs once for the whole action (panel ends in the correct final state; no intermediate flicker required for correctness, though this is an implementation efficiency detail more than a strictly test-observable one) |
| TC23.11 | "Deleted items" bulk control exists, correctly placed, renders even when empty | Open Tools with zero deleted items | "Restore all" button present before the (empty) grouped entries, coexisting with the "No deleted items." message |
| TC23.12 | "Restore all" restores every deleted item regardless of source (po AND permanent) — contrast with S20's po-only "Restore original items" | Delete a genuine po item AND a promoted-then-deleted permanent item; click "Restore all" | Both restored (unlike S20's TC20.2, which leaves the promoted one deleted) |
| TC23.13 | "Restore all" recomputes both per-list and global labels (resolved 2026-08-26: both required, same as TC23.9) | Delete the one unchecked item in an otherwise-fully-checked list, click "Restore all" | List's label flips correctly; global label also recomputes if that list is currently displayed |
| TC23.14 | No confirmation dialog on "Unignore all"/"Restore all" | Click each | Zero `dialog` events |
| TC23.15 | All three buttons always-visible/enabled regardless of state | Empty picker scope (all lists deselected); zero ignored items; zero deleted items | All three buttons still present, visible, enabled — no conditional hide/disable layer |
| TC23.16 | No console/pageerror during any bulk action | Exercise all three bulk controls in both directions | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC23.1-TC23.16 | Pending — not yet implemented | | | |

**Overall verdict:** Not yet executed — testability review complete, all 16
test cases now have firm, unambiguous expected values. Both AC-level
clarifications this review surfaced (bulk visibility control's interaction
with `dismissedWeatherLists`; global-label recompute scope for "Unignore
all"/"Restore all") were resolved directly by main the same day — see
"Resolved by main's direct decision" above and QUESTIONS.md. Item 1 resolved
*asymmetrically*, not as originally guessed: bulk-deselect must extend
dismissal-tracking, but bulk-select does not need to (TC23.7 rewritten to
match; TC23.6 needed no change). Item 2 resolved as a straight yes to both
(TC23.9/TC23.13 needed no change). Everything else in the AC is concrete and
directly testable, largely because it's modeled tightly on S6/S7's
already-proven dynamic-label pattern and S10/S12/S18/S19/S20's already-proven
ignore/delete/restore mechanics. No blockers remain — ready to lock and move
to developer sanity check.

## Commands run and output

(To be filled in at execution time — no build exists yet.)
