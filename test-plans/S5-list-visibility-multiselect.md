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
| 1 | TC5.1 | `node vacking-tests-s5-s7.js` (see below) | All 3 lists as options | `picker options: ["Clothes","Toiletries","Electronics"], all checked by default: [true,true,true]` | Pass |
| 2 | TC5.2 | same run | Independent deselect | `picker checkbox states after unchecking Toiletries only: [true,false,true]` | Pass |
| 3 | TC5.3 | same run | Deselected list hidden, others shown | `toiletries.hidden=true, others hidden flags: [false,false]` | Pass |
| 3 | TC5.4 | same run | Re-selected list renders again | `toiletries.hidden=false after re-checking its picker box` | Pass |
| 4 | TC5.5 | same run | Selection survives reload | `packing-visible-lists-v1 before reload: ["clothes","toiletries"]; after reload electronics.hidden=true, clothes/toiletries hidden flags: [false,false]` | Pass |
| 5 | TC5.6 | same run | Friendly empty state on all-deselected | `empty-state visible=true, text="No lists selected — use the dropdown above to show a list." , all lists hidden=true, console/pageerror: []` | Pass |
| 6 | TC5.7 | same run | Checked state survives hide/re-show | Toiletries checkbox array identical before hide and after hide+reshow (no reload): `[true,false,false,true,false,...]` unchanged | Pass |
| 6 | TC5.8 | same run | Checked state survives hide+reload+re-show | Still hidden after reload=true; Electronics checkbox array before hide `[true,false,true,false,...]` identical after reload+reshow | Pass |
| 4 | TC5.9 | same run | Missing key defaults to all 3 visible | With `packing-visible-lists-v1` removed and reloaded: all lists hidden flags `[false,false,false]`; `packing-state-v1` unchanged (proves default-visibility logic doesn't touch checked state) | Pass |

**Overall verdict: PASS (9/9 test cases).** Executed 2026-08-25 via Playwright (Edge, channel `msedge`, headless). Zero console/pageerror events observed across all S5 scenarios. Zero defects found.

## Commands run and output

Ran as part of a combined S5-S7 script: `c:\tmp\pw-test\vacking-tests-s5-s7.js`, executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s5-s7.js
```

Each TC group runs in its own fresh Playwright browser context (isolated localStorage) to avoid cross-test state bleed, mirroring the S1-S4 script's approach. Relevant raw output for S5:

```
[PASS] TC5.1 - picker options: ["Clothes","Toiletries","Electronics"], all checked by default: [true,true,true]
[PASS] TC5.2 - picker checkbox states after unchecking Toiletries only: [true,false,true] (expect [true,false,true])
[PASS] TC5.3 - toiletries.hidden=true (expect true), others hidden flags: [false,false] (expect [false,false])
[PASS] TC5.4 - toiletries.hidden=false after re-checking its picker box (expect visible/hidden=false)
[PASS] TC5.5 - packing-visible-lists-v1 before reload: ["clothes","toiletries"]; after reload electronics.hidden=true (expect true), clothes/toiletries hidden flags: [false,false] (expect [false,false])
[PASS] TC5.6 - empty-state visible=true, text="No lists selected — use the dropdown above to show a list." (expect same), all lists hidden=true, console/pageerror: []
[PASS] TC5.7 - Toiletries checkbox states before hide: [true,false,false,true,false,false,false,false,false,false,false,false,false,false,false,false,false], after hide+reshow (no reload): [true,false,false,true,false,false,false,false,false,false,false,false,false,false,false,false,false]
[PASS] TC5.8 - hidden after reload=true (expect true); Electronics checkbox states before hide: [true,false,true,false,false,false,false,false,false,false], after reload+reshow: [true,false,true,false,false,false,false,false,false,false]
[PASS] TC5.9 - with packing-visible-lists-v1 removed and reloaded, all lists hidden flags: [false,false,false] (expect [false,false,false]); packing-state-v1 unchanged: true
```

Screenshot evidence: `c:\tmp\pw-test\s5-formal-01-empty-state.png` (all 3 lists deselected, friendly empty-state message shown, no list content rendered — TC5.6).
