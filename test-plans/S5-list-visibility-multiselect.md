# Test Plan — S5: Dropdown multiselect to choose displayed lists

**Story:** As a user, I want a dropdown multiselect to choose which lists are
displayed, so that I can focus on relevant lists for a trip.

**Acceptance criteria (verbatim, BACKLOG.md, as finalized 2026-08-24):** Dropdown
lists all available lists (3 for MVP); multiple lists selectable/deselectable
independently; only selected lists render; selection persists across reload via
localStorage; if all lists are deselected, show a friendly empty state (e.g. "No
lists selected") rather than forcing a minimum-one-selected constraint (see
QUESTIONS.md non-blocking entry); hiding a list must NOT clear its checked state —
re-showing restores prior state (regression check on S4).

**Deliverable under test:** `index.html`/`script.js`, opened via `file://` URL.

**Markup (confirmed 2026-08-24, final):** A `<details>` element labeled "Show lists"
containing a `<ul>` of `<input type="checkbox">` + label per list (Clothes/
Toiletries/Electronics); checked = currently visible. Same interaction pattern as
S3's item checkboxes and S2's `<details>`/`<summary>` — plain checkbox clicks after
opening the `<details>` via its "Show lists" summary; no `selectOption`/ctrl-click
needed (not a native `<select multiple>`, and not a modal/panel widget either —
just another `<details>` block, structurally consistent with S2).

**Storage (confirmed 2026-08-24):** Selection persists under its own localStorage key,
`packing-visible-lists-v1` — a plain JSON array of visible list ids (e.g.
`["clothes","electronics"]`), separate from `packing-state-v1`. A missing key defaults
to all 3 lists visible.

**Hard AC requirement (elevated from tester's regression suggestion, now in
BACKLOG.md):** hiding a list is purely a display filter and must not touch its
checked/customization state. Per developer, this is structurally guaranteed
(separate localStorage keys for visibility vs. checked-state), not just "should
work" — still worth a test case (TC5.7/5.8) to prove it holds in practice.

**Tooling:** Playwright, same setup as S1-S4.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC5.1 | Dropdown lists all lists | Click the "Show lists" `<summary>` to open its `<details>`; inspect the `<ul>` of checkboxes | All 3 lists (Clothes, Toiletries, Electronics) appear as one checkbox+label each |
| TC5.2 | Independent select/deselect | Uncheck one list's checkbox (e.g. Toiletries) | Only Toiletries' checkbox/selection changes; Clothes/Electronics checkboxes and selection state unaffected |
| TC5.3 | Only selected lists render | After TC5.2 | Toiletries no longer renders (hidden/removed per implementation); Clothes and Electronics still render fully |
| TC5.4 | Re-select renders again | Re-check Toiletries' checkbox | Toiletries renders again |
| TC5.5 | Selection persists across reload | Deselect a list, reload | `packing-visible-lists-v1` reflects the deselection; the deselected list is still hidden after reload; others still shown |
| TC5.6 | All-deselected empty state | Deselect all 3 lists (uncheck all 3 in the panel) | Empty-state message "No lists selected — use the dropdown above to show a list" is shown; no list content renders; no JS errors |
| TC5.7 | Hide/re-show preserves checked state (no reload) | Check a few items in a list, hide that list via the panel checkbox, then re-check it — no reload in between | Items are checked exactly as before hiding — hiding did not clear the underlying `packing-state-v1` state |
| TC5.8 | Hide + reload + re-show preserves checked state | Check items in a list, hide it, reload (list stays hidden per TC5.5), re-show it | Items are still checked exactly as before — state survived both the hide and the reload |
| TC5.9 | Default visibility when key absent | Clear `packing-visible-lists-v1` specifically (leave `packing-state-v1` alone), reload | All 3 lists render/visible by default (missing-key default) |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC5.1 | Pending — awaiting developer "done" report for S5 | All 3 lists as options | | |
| 2 | TC5.2 | Pending | Independent deselect | | |
| 3 | TC5.3 | Pending | Deselected list hidden, others shown | | |
| 3 | TC5.4 | Pending | Re-selected list renders again | | |
| 4 | TC5.5 | Pending | Selection survives reload | | |
| 5 | TC5.6 | Pending | Friendly empty state on all-deselected | | |
| 6 | TC5.7 | Pending | Checked state survives hide/re-show | | |
| 6 | TC5.8 | Pending | Checked state survives hide+reload+re-show | | |
| 4 | TC5.9 | Pending | Missing key defaults to all 3 visible | | |

**Overall verdict:** Not yet executed — awaiting developer done report.

## Commands run and output

(To be filled in at execution time.)
