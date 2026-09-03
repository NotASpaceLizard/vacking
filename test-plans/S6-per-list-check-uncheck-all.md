# Test Plan — S6: Per-list select-all/deselect-all (dynamic single control)

**STATUS: DONE — formally executed 2026-08-26, PASS (10/10 test cases), zero
defects.** [Doc-sync correction, 2026-09-03, QA finding R9: this line was
frozen at "awaiting implementation" despite the Results table below showing
a completed, passing run — same shape of bug as S21's own already-fixed
case, fixed here to match the real state.] This supersedes the original
two-button version of this test plan (that version's
evidence — 8/8 pass under the original AC — stays on record in `SPRINT_LOG.md`'s
sprint 2 entry, not reproduced here, since the AC it tested no longer exists).
Fresh testability pass, same rigor as an original story, per scrum-master's
instruction — not a quick patch of the old file. The one open question (label
recompute timing) has been answered by developer's sanity check and is now
spelled out explicitly in BACKLOG.md's S6 AC itself (see below) — no longer a
testability gap, just pending the actual implementation landing so exact
selectors can be confirmed.

**Story:** As a user, I want to select or deselect every item in one list at once,
so that I can quickly reset or complete a list.

**Acceptance criteria (verbatim, BACKLOG.md, CR 2026-08-26 — reopened, supersedes
original sprint 2 delivery, amended post-sanity-check):** Each list has a single
dynamic control (not two separate buttons) whose label reflects what will happen
next based on the list's current state: reads "Deselect all" if every item in the
list is currently checked, otherwise reads "Select all"; clicking forces every
item in that list to the resulting end state (full-select or full-deselect)
regardless of starting mixed state; user-facing terminology uses
"select"/"deselect", not "check"/"uncheck"; persists like S4. Label must recompute
live from two event sources: (1) that list's own item checkboxes' change handlers,
(2) the button's own click (label flips immediately after a bulk action runs); S5
visibility changes do NOT affect a per-list control's scope (only its own list's
items matter), unlike S7's global control.

**Related scope (BACKLOG.md technical notes, same CR):** audit all user-facing UI
text app-wide for the word "check" and swap to "select" terminology (excludes
non-user-facing things like the `packing-state-v1` key name or
`<input type="checkbox">`'s HTML semantics — confirmed by grepping the current
`script.js`/`index.html`: the only user-facing "check" text anywhere today is the
two button labels this story is replacing, `'Check all'`/`'Uncheck all'` — nothing
else needs auditing). S3's checkbox widget itself isn't changing structurally,
just wording if "check" appears in its copy (it doesn't, today).

**Deliverable under test:** `index.html`/`script.js`, opened via `file://` URL.
Not yet implemented as of this draft (sprint 4, just kicked off) — exact selector
for the new single control may shift slightly once developer builds it (e.g.
class name), but the control necessarily replaces the two `.list-controls button`
elements from the old implementation, so `.list-controls button` (now expecting
exactly 1 match per list instead of 2) is a reasonable placeholder pending
confirmation.

**Tooling:** Playwright, same setup as S1-S7 and S13.

## Testability review summary (for scrum-master)

**Fully specified, testable as written:** control count (1 per list, not 2),
label text exactly "Select all" / "Deselect all", label-to-state mapping (label
reflects "Deselect all" iff the list is fully checked), force-to-state behavior on
click (matches old semantics, just merged into one button), per-list
independence, persistence, the S2 collapse-regression check, and the terminology
audit (scope confirmed empty beyond the two old button labels via grep).

**Resolved by developer's sprint 4 sanity check (no longer open):**
1. **Label recompute timing after *individual* item checkbox changes.** Confirmed
   required, not something the existing architecture provides for free — the AC
   now explicitly names the two event sources (item checkbox `change` handlers +
   the control's own click) in BACKLOG.md. AC stands as literally written; this
   was an implementation-completeness question, not an AC relaxation. TC6.5 below
   was already written to test exactly this and needs no changes as a result —
   only the exact selector for the new control awaits developer's implementation
   landing.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC6.1 | Single dynamic control per list (not two) | Inspect each of the 3 lists | Each list has exactly 1 control (not 2); 3 total app-wide for per-list controls |
| TC6.2 | Initial label reflects initial state | Fresh load, all lists fully unchecked (default) | Each list's control reads exactly "Select all" |
| TC6.3 | Click from not-fully-checked forces full-select, label flips | Start a list fully unchecked (label "Select all"); click it | Every item in that list becomes checked; label now reads "Deselect all" |
| TC6.4 | Click from fully-checked forces full-deselect, label flips back | From the state left by TC6.3 (list fully checked, label "Deselect all"); click it again | Every item in that list becomes unchecked; label reverts to "Select all" |
| TC6.5 | Label recomputes after individual (non-bulk) checkbox changes | Manually check every item in a list one-by-one via their own S3 checkboxes (not via the dynamic control) until the list is fully checked; observe the label at each step, then manually uncheck just one item | Label stays "Select all" while any item remains unchecked, flips to "Deselect all" only once literally all are checked (with no click on the control itself), and flips back to "Select all" the instant one item is unchecked by hand — no reload needed at any point |
| TC6.6 | Click forces ALL items regardless of a genuinely mixed starting pattern | Manually create a mixed state (some checked, some not) in a list, confirm label reads "Select all" (not fully checked); click it | ALL items become checked, including ones already checked and ones that weren't — confirms force-to-state, not per-item toggle; label now "Deselect all" |
| TC6.7 | Per-list independence | Click the dynamic control on Clothes only | Toiletries and Electronics' item states AND their own control labels are completely unaffected |
| TC6.8 | Persists like S4 | Click a list's control to select-all, reload | Every item in that list is still checked after reload; the list's control label still correctly reads "Deselect all" after reload (recompute-on-load is unambiguous, unlike TC6.5's individual-click case) |
| TC6.9 | No collateral re-expand of a collapsed list (regression, carried over from original S6) | Collapse a list via S2 (e.g. Electronics), then click a *different* list's (e.g. Clothes) dynamic control | Electronics stays collapsed after the action on Clothes |
| TC6.10 | Terminology: "select"/"deselect" only, never "check"/"uncheck" | Read the exact text content of all 3 per-list dynamic controls, in both their possible states (toggle each through both labels) | Text is always exactly "Select all" or "Deselect all" — never contains "check" (case-insensitive) anywhere in the rendered control text |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC6.1 | `node vacking-tests-s6-s7-v2.js` (see below) | 1 control per list (3 total) | `per-list dynamic controls found: 3` | Pass |
| 1 | TC6.2 | same run | Initial labels "Select all" | `["Select all","Select all","Select all"]` | Pass |
| 1 | TC6.3 | same run | Click forces select, label -> "Deselect all" | Clothes all `true`; label `"Deselect all"` | Pass |
| 1 | TC6.4 | same run | Click forces deselect, label -> "Select all" | Clothes all `false`; label `"Select all"` | Pass |
| 1 | TC6.5 | same run | Label recomputes on individual clicks, not just bulk | Label stayed `"Select all"` for items 1-6, flipped to `"Deselect all"` only on the 7th (last) individual check; flipped back to `"Select all"` the instant one was unchecked by hand | Pass |
| 2 | TC6.6 | same run | Force-to-checked from genuine mixed state | Mixed `[true,true,false,true,true,false,true]`, label `"Select all"` -> after click all `true`, label `"Deselect all"` | Pass |
| 2 | TC6.7 | same run | Per-list independence | Toiletries/Electronics states+labels byte-identical before/after Clothes-only click | Pass |
| 3 | TC6.8 | same run | Persists like S4, label recomputed on load | Clothes all `true` after reload; label `"Deselect all"` (recomputed from loaded state, not cached) | Pass |
| (regression, S2) | TC6.9 | same run | Collapsed list stays collapsed after unrelated bulk action | Electronics `open=false` before and after Clothes's control click | Pass |
| 3 | TC6.10 | same run | Terminology: only "Select all"/"Deselect all" | All labels observed: `["Select all","Deselect all"]`; none contain "check" | Pass |

**Overall verdict: PASS (10/10 test cases).** Executed 2026-08-26 via Playwright
(Edge, channel `msedge`, headless). Zero console/pageerror events. Zero defects
found. Developer's reported selectors/behavior matched the actual `script.js` on
disk exactly (verified before writing the test script) — no surprises.
Historical note: the *original* AC's evidence (2 buttons, "Check
all"/"Uncheck all") is preserved in `SPRINT_LOG.md`'s sprint 2 entry, superseded
by this delivery.

## Commands run and output

Ran as part of a combined S6/S7 v2 script: `c:\tmp\pw-test\vacking-tests-s6-s7-v2.js`,
executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s6-s7-v2.js
```

Relevant raw output for S6:

```
[PASS] TC6.1 - per-list dynamic controls found: 3 (expect 3, one per list)
[PASS] TC6.2 - initial labels: ["Select all","Select all","Select all"] (expect all "Select all")
[PASS] TC6.3 - Clothes checkbox states after click: [true,true,true,true,true,true,true] (expect all true); label: "Deselect all" (expect "Deselect all")
[PASS] TC6.4 - Clothes checkbox states after 2nd click: [false,false,false,false,false,false,false] (expect all false); label: "Select all" (expect "Select all")
[PASS] TC6.5 - label trail while checking items one-by-one via their own checkboxes (not the button): ["Select all","Select all","Select all","Select all","Select all","Select all","Deselect all"] (expect "Select all" until the last item, then "Deselect all"); after manually unchecking one item: "Select all" (expect "Select all")
[PASS] TC6.6 - mixed state before click: [true,true,false,true,true,false,true], label: "Select all" (expect "Select all"); after click: [true,true,true,true,true,true,true] (expect all true), label: "Deselect all" (expect "Deselect all")
[PASS] TC6.7 - Toiletries/Electronics states+labels unchanged after clicking Clothes's control - Toiletries: [true,false,...]/"Select all" -> [true,false,...]/"Select all"; Electronics: [false,...]/"Select all" -> [false,...]/"Select all"
[PASS] TC6.8 - Clothes checkbox states after reload: [true,true,true,true,true,true,true] (expect all true); label after reload (recomputed on load): "Deselect all" (expect "Deselect all")
[PASS] TC6.9 - Electronics open after manual collapse=false (expect false); after Clothes's control click=false (expect still false)
[PASS] TC6.10 - all labels observed during S6 run: ["Select all","Deselect all"]; unexpected values: [] (expect none); any containing "check" (case-insensitive): false (expect false)
[PASS] TC6.errors - console/pageerror during S6 run: []
```

Screenshot evidence: `c:\tmp\pw-test\s6v2-01-collapsed-regression.png` (Electronics
collapsed, Clothes force-selected via its own dynamic control, Electronics still
collapsed — TC6.9).
