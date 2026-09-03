# Test Plan — S36: Whole-list delete needs a confirmation gate

**STATUS: DRAFT — testability review only, pending PO sign-off on exact
wording + implementation.** New story, 2026-09-03, from QA's first sweep
(finding R7 — "the most 'product decision' of the seven," sequenced last
in the batch for that reason). AC drafted directly in BACKLOG.md;
Developer's sanity check landed clean the same day (single call site,
correct gate location confirmed). **One open item, explicitly not blocking
this testability check:** the exact confirm-dialog wording is proposed but
not final, flagged for PO sign-off — same handling as S32's own open
wording item.

**Story:** As a user, I want a confirmation before an entire list gets
deleted, so that one misclick next to the visibility checkbox I'm actively
using doesn't wipe out a whole list's worth of items without warning.

**Acceptance criteria:** see BACKLOG.md S36 row for full verbatim text.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — confirmed directly:
`buildListPickerOption`'s whole-list Delete button (lines 2042-2045) still
calls `deleteList(list)` directly on click with no `window.confirm()` gate;
contrast confirmed against S20's/S29's own already-gated buttons, which are
unaffected by this story.

**Tooling:** Playwright, same setup as S1-S35.

## Testability review summary (for scrum-master / developer)

### Developer's sanity-check findings — independently re-confirmed, not just cited

- **Exactly one call site, confirmed directly, not assumed.** Re-grepped
  `deleteList(` across the whole file: exactly one call, the picker's
  Delete button (line 2044) — no second path needs the gate. This matters
  for test coverage: a single TC exercising the picker button is sufficient
  to cover 100% of this story's own trigger surface, not just the common
  case.
- **Gate location confirmed as the button's own `click` handler, wrapping
  the call — not inside `deleteList()` itself.** Same structure S20's/
  S29's own confirm gates already use (confirmed by reading both
  directly). This matters for testability because it means Cancel must be
  a true no-op at the point of the click, before `deleteList()` ever runs
  — not a rollback after the fact — so TC36.1 below asserts on
  `packing-deleted-lists-v1` staying completely absent/unwritten after
  Cancel, not just "the list still looks visible."

### Deliberately left open — not guessed at

- **Exact dialog wording is proposed, not final.** Row proposes *"Delete
  the entire '&lt;list name&gt;' list and all its items? You can restore it
  later from the Deleted Items panel."* but flags it for override/PO
  sign-off, same tier as S18/S20/S29/S32's own wording calls. TC36.2 below
  asserts on the properties the final text must have (names the specific
  list, names the recovery path) rather than an exact-match string, so this
  test plan doesn't need a rewrite once the PO answers.

### Clear enough to test as-is

- **Cancel is a true no-op** — explicit in the row's own testability ask,
  directly testable via a full before/after storage snapshot, not just a
  visual check.
- **This does NOT reopen S18's individual-item no-confirm decision or
  S23's three bulk-controls' no-confirm decisions** — explicit cross-story
  scoping statement in the row; given a light regression TC (TC36.5)
  confirming both stay unchanged, since it's cheap to confirm now that the
  distinction is stated.

### A real, required regression-suite consequence this review surfaces — flagged for whoever runs the eventual formal pass, not a defect

- **Every already-passing S28 test case that deletes a list as SETUP for
  an unrelated assertion will need a dialog-accept step added**, or it will
  hang on the new `window.confirm()` the moment this story ships — the row
  itself names this explicitly. Concretely, this affects
  `vacking-tests-tester-s28-s29-formal.js`'s TC28.1/28.2/28.3/28.4/28.5/
  28.6 and others that call the picker's Delete button as a setup step, not
  as the TC's own subject. Not this story's own defect to fix — flagging
  now, before the formal pass, exactly the same "proactive test-staleness
  heads-up" pattern S15's and S22's own testability reviews already used,
  so whoever runs S36's formal pass expects it and updates those call
  sites (wrap each with `autoDialog(page, 'accept', ...)`) rather than
  being surprised by a wall of timeouts mid-run.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC36.1 | Cancel is a true no-op, confirmed via storage, not just visuals | Click a list's Delete button, dismiss/cancel the resulting dialog | `packing-deleted-lists-v1` completely unwritten (still null/absent, not just "doesn't include this list"); the list's section and picker row both stay exactly as before, zero `hidden` change; zero other storage key touched |
| TC36.2 `[wording pending PO sign-off — see testability review]` | Confirming deletes the list, dialog names the correct list and the recovery path | Click "Skiing"'s Delete button, accept the dialog | Dialog text names "Skiing" specifically (not a generic "this list"); dialog text names the recovery path (the Deleted Items panel / "Restore list"); after accepting, Skiing is list-deleted exactly per S28's already-proven mechanics |
| TC36.3 | Dialog names the correct list when multiple lists exist (not a hardcoded/stale name) | With several lists present, delete "Beach" specifically (not the first or last list in DOM order) | Dialog text names "Beach," not any other list — confirms the gate reads the clicked row's own list, not a stale/cached reference |
| TC36.4 | Regression: exactly one call site means exactly one place needs testing for the gate itself | Grep-equivalent structural check: confirm no OTHER control (e.g. any bulk action, any panel button) triggers `deleteList()` without going through this same gate | Only the picker's own per-list Delete button prompts; S23's bulk visibility controls and S19's individual-item Restore/Delete-permanently controls remain fully unconfirmed (unrelated call paths, untouched by this story) |
| TC36.5 | Regression: S18's individual-item delete and S23's three bulk controls stay confirmation-free | Delete a single item (S18); exercise S23's "Select all"/"Deselect all," "Unignore all," "Restore all" | Zero `window.confirm()` dialogs for any of these four — confirms this story's scope is genuinely narrow, not an accidental broadening |
| TC36.6 | No console/pageerror across confirm/cancel scenarios above in one session | Exercise TC36.1-36.3 in one session | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC36.1-TC36.6 | Pending — not yet implemented; TC36.2/36.3 additionally pending PO wording sign-off for the exact string (structure/properties already testable) | | | |

**Overall verdict:** Not yet executed — testability review complete. 4 of 6
test cases have firm, unambiguous expected values now; TC36.2/TC36.3 assert
on required *properties* of the dialog text (names the list, names the
recovery path) rather than an exact string, so implementation/testing can
proceed on everything except the literal wording. One real, required
regression-suite consequence surfaced proactively (S28's existing TCs that
delete a list as setup will need a dialog-accept step added) — flagged for
whoever runs the formal pass, not a defect in this story. No AC-level
ambiguity found needing escalation beyond the wording itself, which is
already correctly routed to the PO. No blockers to implementation starting
on the mechanical (gate) half of this story.

## Commands run and output

(To be filled in at execution time — no build exists yet.)
