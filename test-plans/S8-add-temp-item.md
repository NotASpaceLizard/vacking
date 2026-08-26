# Test Plan — S8: Add a temporary (session-only) item

**STATUS: FINALIZED — selectors confirmed against developer's self-verified
build (2026-08-26); formal Playwright execution not yet run.** All prior `[OPEN]`
items resolved during sprint 5's sanity check + developer's implementation
report. Concrete markup: `details.packing-list[data-list-id="<id>"]
.add-item-form` — a `<form>` with `input[type="text"]` + `button[type="submit"]`
(text "Add"); real form submit, `preventDefault`'d, so both Enter and the button
work.

**Story:** As a user, I want to add a new item to a list for this session only,
so that I can track a one-off item without permanently changing the list.

**Acceptance criteria (verbatim, BACKLOG.md):** User can type a name and add it
to a chosen list; temp item appears immediately and is checkable; does NOT
survive reload unless separately saved permanently (S9); UI distinguishes temp
vs. permanent items (visual TBD w/ developer).

**Deliverable under test:** `index.html`/`script.js`, opened via `file://` URL.
Not yet implemented.

**Tooling:** Playwright, same setup as S1-S14.

## Testability review summary (for scrum-master)

**All items resolved — confirmed against developer's implementation report
(2026-08-26):**
1. **Add lives per-list**, not one global form: `.add-item-form` inside each
   `details.packing-list`.
2. **ID-collision:** duplicate names are explicitly ALLOWED, no validation.
   Temp item ids are never derived from the typed name (`temp-<timestamp>-
   <counter>`), so a duplicate name can never collide with/overwrite an
   existing item's id or checked-state entry — data-safety guaranteed by
   construction, not just "shouldn't happen."
3. **Empty/whitespace-only name:** silent no-op — nothing added, no error UI.
   Specific detail worth testing precisely: the input is NOT cleared in this
   case (keeps exactly what was typed), unlike a successful add, which DOES
   clear the input.
4. **Non-persistence mechanism confirmed:** temp items live in memory only —
   never written to any storage key at all (not a separate key needing
   clearing). Reload naturally leaves zero trace.
5. **Visual distinction confirmed:** a `.item-badge` span with exact text
   "(temp)" (reuses S13's `--text-muted` `#999`, no new colors).

**Regression, not open, just worth re-stating:** S6's dynamic label must
recompute when an unchecked temp item is added to an already-fully-checked
list (TC8.9) — falls straight out of S6's existing AC, confirmed still true
since temp/permanent items live in the SAME `list.items` array S6/S7 already
iterate (per BACKLOG.md's sprint-5 sanity-check notes), so no separate code
path was needed for this to work.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC8.1 | Add control exists, per list | Inspect a list section | `details.packing-list[data-list-id="<id>"] .add-item-form` exists: `input[type="text"]` + `button[type="submit"]` (text "Add") |
| TC8.2 | Temp item appears immediately, checkable, input cleared | Type a name into Clothes' add form, submit (try both Enter and clicking "Add") | New `<li data-item-id="...">` appended at the end of Clothes' `.items`; checkbox unchecked, independently checkable; the input is cleared after a successful add |
| TC8.3 | Visual distinction: `.item-badge` "(temp)" | Inspect the newly-added item's row | A `.item-badge` span with exact text "(temp)" is present |
| TC8.4 | Checkable like any S3 item | Click the temp item's checkbox | Toggles checked/unchecked immediately, same as an original item (S3 regression) |
| TC8.5 | Does NOT survive reload | Add a temp item, check it, reload | List's item count returns to its pre-add baseline; the temp item and any checked-state trace of it are both gone (never written to storage in the first place) |
| TC8.6 | Independence — doesn't affect other lists | Add a temp item to Clothes only | Toiletries and Electronics' items/state/S6 labels are completely unaffected |
| TC8.7 | Duplicate-name handling (confirmed: allowed, no collision) | Add "socks" to Clothes when "socks" already exists | Second row created with a distinct `temp-...` id; original "socks" item's `packing-state-v1` entry (if any) is untouched; no crash |
| TC8.8 | Empty/whitespace-only name: silent no-op, input NOT cleared | Submit the add form with an empty or whitespace-only name | No item added, no error; the input retains exactly what was typed (contrast with TC8.2's successful-add clearing) |
| TC8.9 | Regression: S6 label recompute accounts for newly-added items | Fully check a list via its S6 control (label "Deselect all"), then add a new unchecked temp item to it | That list's control label flips back to "Select all" |
| TC8.10 | No console/pageerror during add flow | Add several temp items across different lists, including duplicates and empty submissions | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC8.1-TC8.10 | Pending — plan finalized against developer's self-verified build (2026-08-26), formal Playwright execution not yet run | | | |

**Overall verdict:** Not yet executed — plan is fully finalized with concrete
selectors, ready for formal execution next session.

## Commands run and output

(To be filled in at execution time.)
