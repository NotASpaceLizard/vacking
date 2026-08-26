# Test Plan — S10: Ignore an item

**STATUS: DRAFT, biggest open question resolved — awaiting implementation.**
TC10.6's exclusion question (below) is now answered: scrum-master confirmed
2026-08-26, folded into BACKLOG.md's S10 AC as an explicit cross-story
requirement. Exact selectors still await developer's implementation landing.

**Story:** As a user, I want to ignore an item on a list, so that it stops
appearing in my normal packing view without deleting it.

**Acceptance criteria (verbatim, BACKLOG.md, amended 2026-08-26 sprint 5 sanity
check):** Every item row (PO/temp/permanent) has an "Ignore" text button;
clicking it sets that item ignored in a new, independent
`packing-ignored-items-v1` store (keyed by listId+itemId, parallel to and
separate from the existing checked-state store) and hides that row in place (no
rebuild); checked/customization state is untouched and unaffected by ignoring,
same guarantee as S5's hide/re-show. **Cross-story requirement:** ignored items
are excluded both from S6/S7's select-all/deselect-all *effect* and from their
"is everything checked" *label computation* — an ignored item can't be forced to
a state by a bulk action and can't block or force a list's (or the global)
control's label, consistent with "stops appearing in my normal packing view."

**Deliverable under test:** `index.html`/`script.js`, opened via `file://` URL.
Not yet implemented.

**Tooling:** Playwright, same setup as S1-S14.

## Testability review summary (for scrum-master)

**Fully specified, testable once built:** any item regardless of provenance
(original/temp/permanent) can be ignored; ignoring removes it from normal view
immediately, no reload; ignored state persists via localStorage.

**Resolved by cross-referencing S12's AC (not actually ambiguous, just not
stated in S10 itself):** does ignoring touch checked state? S12's AC says an
unignored item "returns to its original list in its prior checked/unchecked
state" — that only makes sense if ignoring never touched checked state in the
first place. So TC10.4 tests this as a settled expectation, not an open
question, the same way S5's hide/re-show was confirmed non-destructive of S4's
checked state by the AC's own wording.

**Resolved 2026-08-26 (no longer open):**
1. **Ignored items ARE excluded from S6/S7's "fully checked" label computation
   and force-actions**, the same way hidden *lists* are excluded from S7's
   global scope (TC7.6's precedent) — confirmed by scrum-master, now explicit
   in BACKLOG.md's S10 AC as a cross-story requirement on S6/S7's already-shipped
   controls. TC10.6 below updated to this firm expected value; no longer a
   two-way fork.
2. **Ignore control identified:** an "Ignore" text button per item row (not a
   checkbox variant or icon-only control) — selector still awaits the actual
   markup once built, but the control's nature (a text button, same family as
   S6/S7's buttons) is now known, unlike the fully-TBD state at initial draft.
3. **Storage key identified:** `packing-ignored-items-v1`, shape `{listId:
   {itemId: true}}` — parallel to `packing-state-v1`, not nested inside it
   (same "separate concerns, separate keys" pattern as `packing-visible-lists-v1`
   and the new `packing-permanent-items-v1`). TC10.3/TC10.4 updated to reference
   it directly.

**Still open — minor, developer-implementation-level:**
1. **Ignoring a temp item, then reload:** the temp item vanishes entirely per
   S8's rule. Does its ignored-state entry vanish cleanly too (no orphan), and
   could an orphaned entry ever accidentally apply to an unrelated *future*
   temp item that happens to slugify to the same id? Low-probability edge case,
   same family as S8/S9's id-collision questions — flagging together rather
   than duplicating a full separate investigation.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC10.1 | "Ignore" text button exists per item | Inspect an item row (any provenance) | An "Ignore" text button exists on the row |
| TC10.2 | Removed from normal view immediately, in place | Click "Ignore" on an item | Its `<li>` is hidden immediately (no reload, no full-list rebuild per the AC's "hides that row in place") |
| TC10.3 | Persists via `packing-ignored-items-v1` | Ignore an item, reload | `packing-ignored-items-v1` contains `{listId: {itemId: true}}` for it; item's row still hidden after reload |
| TC10.4 | Ignoring does not touch checked state (confirmed via S12's AC) | Check an item, ignore it; read `packing-state-v1` directly | Checked-state entry for that item in `packing-state-v1` is byte-identical before and after ignoring — `packing-ignored-items-v1` and `packing-state-v1` are and remain independent |
| TC10.5 | Works for all three provenances | Ignore one original (PO) item, one temp item (S8), one permanent item (S9) | All three disappear correctly from normal view |
| TC10.6 | Ignored items excluded from S6/S7 label computation and force-actions | In a list with exactly one unchecked item, ignore that item; read the list's S6 control label; then click the list's S6 control | Label reads "Deselect all" (ignored item excluded from "is everything checked"); clicking it does NOT change the ignored item's checked state in `packing-state-v1` (force-action skips ignored items) |
| TC10.7 | Independence | Ignore one item | Other items in the same list, and other lists entirely, are unaffected |
| TC10.8 | No console/pageerror during ignore flow | Ignore several items across lists/provenances | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC10.1-TC10.8 | Pending — awaiting developer implementation (sprint 5 just kicked off); TC10.5 depends on S8/S9, TC10.4's full round-trip depends on S12 | | | |

**Overall verdict:** Not yet executed — plan drafted from the AC, no build
exists yet to test against.

## Commands run and output

(To be filled in at execution time.)
