# Test Plan — S32: Purge confirmation must only promise recoverable outcomes

**STATUS: DONE — Tester's independent formal Playwright pass complete,
2026-09-03, 6/6 PASS, zero defects.** PO signed off on both dialog strings
as-is; implemented as a source-based branch in the purge button's click
handler. Full raw output + regression baseline consolidated in
`test-plans/S36-list-delete-confirm.md`'s Commands section. New story,
2026-09-03, from QA's first sweep (finding R4). AC drafted directly in
BACKLOG.md; Developer's sanity check landed clean the same day, with one
simplification (the source-based branch collapses to a single
`item.source === 'po'` check, no separate custom-list-specific condition
needed).

**Story:** As a user, I want the purge confirmation dialog to only promise
what "Restore original items"/Factory Reset can actually deliver, so that I
don't lose an item I was told I could get back.

**Acceptance criteria:** see BACKLOG.md S32 row for full verbatim text.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — confirmed directly: the purge button's
`window.confirm()` (line 1435) still shows the single, unconditional string
for every item regardless of `source`; no source-based branch exists yet.

**Tooling:** Playwright, same setup as S1-S31.

## Testability review summary (for scrum-master / developer)

### Developer's sanity-check findings — independently re-confirmed, not just cited

- **The condition collapses to one check, confirmed structurally, not just
  asserted.** Independently confirmed `restoreOriginalItems()`'s own filter
  is exactly `item.source === 'po'` (lines 2777-2780) and that a custom
  list can never contain a `source:'po'` item (its `items` array always
  starts empty at creation, per S24's own AC) — so "for `permanent` OR any
  custom-list item" and "for everything that isn't `'po'`" are the
  identical set in practice. TC32.1-32.3 below test all 3 sources
  individually anyway (not just the 2-way collapsed check) specifically
  *because* this is a collapsed-for-a-reason simplification, not a
  shortcut — a regression that reintroduces a real 3-way branch later
  should still be caught by 3 distinct TCs, not 2.
- **Confirmed the other 3 `window.confirm()` dialogs in the app are
  unaffected and correctly out of scope.** S20's two reset actions and this
  same purge dialog are the app's only 3 (now: this fix touches only the
  purge one) — re-confirmed directly, not assumed, that S20's two need no
  change (their wording already matches what they actually do).

### Deliberately left open — not guessed at, not blocking the rest of this review

- **The exact wording for `source !== 'po'` items is not yet PO-confirmed.**
  The row proposes *"This will permanently delete the item, with no way to
  get it back — not even Factory Reset."* but explicitly flags this for
  override/PO sign-off, same tier as S29's own original verbatim-text ask.
  TC32.2/TC32.3 below are written to assert on the *properties* the final
  text must have (accurately describes non-recoverability, does not
  promise a reset-options undo path, distinct from the `'po'` wording) —
  not on the literal proposed string — so this test plan doesn't need a
  rewrite once the PO answers, only the two TCs' own exact-match assertion
  (once one is added) needs the final string dropped in. This mirrors how
  S18/S20/S29's own wording wasn't guessed at ahead of confirmation either.

### Clear enough to test as-is

- **`source === 'po'` items keep the existing, already-true text
  unchanged.** Explicit, directly testable via exact string match — this
  one's wording was never in question.
- **S29's underlying purge mechanics (flag-only, no real erasure until
  Factory Reset) are completely unchanged by this story** — this is
  copy/wording plus a source-based branch, not a purge-architecture
  change. Directly testable as a regression re-run of S29's own already-
  proven TCs.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC32.1 | `source:'po'` item keeps the existing, unchanged wording | Purge a PO item (e.g. Toiletries' "soap") | `window.confirm()` text is exactly *"This will permanently delete the item. This can only be undone using one of the reset options below."* — byte-identical to the pre-fix text |
| TC32.2 `[wording confirmed 2026-09-03, PO signed off]` | Promoted (`source:'permanent'`) item gets the corrected, non-overpromising wording | Add a temp item, promote it via "Save," then purge it | `window.confirm()` text is exactly *"This will permanently delete the item, with no way to get it back — not even Factory Reset."* — differs from TC32.1's, accurately conveys no recovery path exists |
| TC32.3 `[wording confirmed 2026-09-03, same string as TC32.2]` | Custom-list item gets the same corrected wording as a promoted item | Create a custom list, add + promote an item in it, then purge it | Same wording as TC32.2 (the collapsed single-branch implementation means these two cases share one string, not two) |
| TC32.4 | Regression: purge mechanics themselves are completely unchanged for all 3 sources | For each of the 3 items above, confirm the purge itself still behaves exactly per S29's existing AC | `packing-purged-items-v1`/`packing-deleted-items-v1` flags set correctly; item absent from Deleted panel; underlying `packing-permanent-items-v1`/custom-list entry untouched; no real erasure until Factory Reset — all identical to S29's own already-proven TC29.3 |
| TC32.5 | Regression: S29's own already-passing round-trip TCs are unaffected | Re-run S29's TC29.1/29.4/29.5/29.6/29.9 against the post-fix build | All still pass exactly as before — this story doesn't touch S29's mechanics, only the dialog text |
| TC32.6 | No console/pageerror across all 3 purge-with-dialog scenarios | Exercise TC32.1-32.3 in one session | None |

## Results (executed 2026-09-03)

| AC # | Test Case | Expected | Actual | Pass/Fail |
|------|-----------|----------|--------|-----------|
| - | TC32.1 | PO item keeps exact unchanged wording | byte-exact match confirmed | PASS |
| - | TC32.2 | Promoted item gets the corrected wording | byte-exact match confirmed | PASS |
| - | TC32.3 | Custom-list item gets the same corrected wording | identical to TC32.2 | PASS |
| - | TC32.4 | Purge mechanics unchanged for all 3 sources | confirmed | PASS |
| - | TC32.5 | S29's own round-trip TCs unaffected | confirmed | PASS |
| - | TC32.6 | 0 console/pageerror | none | PASS |

**Result: 6/6 PASS, zero defects.** Independent script (same file as
S30/S31): `c:\tmp\pw-test\vacking-tests-tester-s30-s36-formal.js`.
Byte-exact dialog-text assertions for all 3 sources, confirmed directly
against the PO-signed-off strings read from `script.js` itself, not
retyped from memory. S29's underlying purge mechanics and its own
already-proven round-trip TC confirmed completely unaffected. Ready for
`Done`. Full raw output + regression baseline in
`test-plans/S36-list-delete-confirm.md`'s Commands section.

## Commands run and output

See `test-plans/S36-list-delete-confirm.md`'s Commands section.
