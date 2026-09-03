# Test Plan — S7: Global select-all/deselect-all across displayed lists (dynamic single control)

**STATUS: DONE — formally executed 2026-08-26, PASS (13/13 test cases), zero
defects.** [Doc-sync correction, 2026-09-03, QA finding R9: frozen at
"awaiting implementation" despite a completed, passing Results table below
— same shape of bug as S21's, fixed to match the real state.] Supersedes the
original two-button version (that version's 8/8-pass evidence
stays on record in `SPRINT_LOG.md`'s sprint 2 entry, not reproduced here — the AC
it tested no longer exists). Fresh testability pass, same rigor as an original
story, per scrum-master's instruction. Two things got resolved since the draft:
(1) the recompute-timing question (same underlying mechanism as S6's, now spelled
out explicitly in BACKLOG.md's S7 AC with all three event sources named), and (2)
a genuinely new product-facing edge case surfaced by developer during sanity
check — what the label should say with zero lists displayed — decided by
scrum-master and folded into the AC (see TC7.13, new). Both are reflected below;
only exact selectors still await implementation landing.

**Story:** As a user, I want to select or deselect every item across all
currently displayed lists at once, so that I can reset everything in one action.

**Acceptance criteria (verbatim, BACKLOG.md, CR 2026-08-26 — reopened, supersedes
original sprint 2 delivery, amended post-sanity-check):** A single dynamic global
control (not two separate buttons), scoped to all currently displayed lists (per
S5): label reads "Deselect all" if every item in every displayed list is
currently checked, otherwise "Select all"; clicking forces every displayed item
to the resulting end state; hidden/deselected lists' underlying data remains
untouched (unchanged from original S7 behavior); user-facing terminology uses
"select"/"deselect", not "check"/"uncheck"; persists like S4/S6. Edge case
(resolved 2026-08-26, see QUESTIONS.md): when zero lists are currently displayed,
the global control defaults to "Select all" (not "Deselect all") — avoids a
misleading label over a vacuously-true empty scope; clicking it in that state
remains a no-op, unchanged from today. Label must recompute live from three event
sources, not just after its own click: (1) every individual item checkbox's
change handler, (2) the bulk-action button's own click, (3) S5's
visibility-picker checkbox handler (since hiding/showing a list changes this
control's scope).

**Deliverable under test:** `index.html`/`script.js`, opened via `file://` URL.
Depends on S5 (list visibility) and S6 (per-list dynamic-control mechanism,
reopened) both being implemented — same cross-cutting dependency as the original
S7. Not yet implemented as of this draft.

**Tooling:** Playwright, same setup as S1-S7 and S13.

## Testability review summary (for scrum-master)

**Fully specified, testable as written:** control count (1 global control, not
2), label text exactly "Select all" / "Deselect all", the global label-to-state
mapping (label reflects "Deselect all" iff *every currently-displayed* item is
checked — hidden lists excluded from that computation, not just from the click's
effect), force-to-state behavior scoped to displayed lists only, hidden lists'
data staying untouched (both by the click's effect AND correctly excluded from
the label's own state computation — see TC7.5 below, a genuinely new case that
didn't exist under the old two-static-button design), persistence, the S2
collapse-regression check, and the terminology audit (same scope/grep result as
S6 — nothing else in the current codebase says "check").

**Resolved by developer's sprint 4 sanity check (no longer open):**
1. **Label recompute timing after individual item changes and after S5
   visibility changes.** Confirmed required, with all three event sources now
   named explicitly in BACKLOG.md's S7 AC (item checkboxes, the control's own
   click, and S5's visibility-picker handler). AC stands as literally written.
   TC7.9/TC7.10 (mirroring S6's TC6.5, plus the S5-visibility-specific variant)
   were already written to test this and need no changes.
2. **Zero-lists-displayed edge case (new, surfaced by developer during this
   sanity check, not present in the original draft).** "Is everything in scope
   checked" is vacuously true over an empty scope, which would literally show
   "Deselect all" with nothing on screen to deselect — misleading. Scrum-master
   decided directly (same authority as the S5 empty-state call, not escalated):
   default to "Select all" when zero lists are displayed; clicking remains a
   no-op either way. Logged in QUESTIONS.md, folded into the AC above. New
   TC7.13 added below to cover it.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC7.1 | Single global control (not two), distinct from per-list controls | Inspect the page | Exactly 1 global control exists, distinct from the 3 per-list controls (S6) — 4 dynamic controls app-wide total, not the old 8 (2 global + 6 per-list) |
| TC7.2 | Initial label reflects initial state | Fresh load, all 3 lists displayed and fully unchecked (default) | Global control reads exactly "Select all" |
| TC7.3 | Global select-all, all displayed | With all 3 lists displayed and label "Select all", click it | All 34 items across all 3 lists become checked; label flips to "Deselect all" |
| TC7.4 | Global deselect-all, all displayed | From the state left by TC7.3 (label "Deselect all"); click it again | All 34 items become unchecked; label reverts to "Select all" |
| TC7.5 | Force from mixed, all displayed | Set a genuinely mixed state across displayed lists (confirm label reads "Select all"); click it | Every displayed item becomes checked regardless of prior per-item state; label flips to "Deselect all" |
| TC7.6 | Hidden list's data untouched by the click, AND excluded from the label's own state computation | Set a known checked-state on a list (e.g. items 1 and 3 checked, rest unchecked — genuinely *not* fully checked), hide that list via S5, ensure the remaining displayed lists ARE fully checked, then read the global label; separately click "Select all" while the list stays hidden | Label reads "Deselect all" (fully-checked *displayed* lists only) even though the hidden list itself is not fully checked — proves hidden lists are excluded from the label computation, not just from the click's effect; after clicking, the two displayed lists are fully checked/unchecked as forced, and the hidden list's localStorage state is unchanged from its pre-hide value |
| TC7.7 | Hidden list's untouched state confirmed on re-show, AND re-show correctly recomputes the label | Re-show the list hidden in TC7.6 (no reload) | It displays exactly its pre-hide state (items 1 and 3 checked, rest unchecked); the global label immediately recomputes to reflect the now-larger displayed set (e.g. flips from "Deselect all" back to "Select all" if the re-shown list isn't fully checked) — no bulk-click or reload needed |
| TC7.8 | Persists like S4/S6 | After a global toggle affecting the displayed lists, reload | Displayed lists retain the toggled state; the global label is still correct after reload (recompute-on-load, unambiguous); the list hidden during the toggle retains its untouched pre-hide state |
| TC7.9 | Global label recomputes after individual (non-bulk) item changes | With all displayed lists fully checked (label "Deselect all"), manually uncheck a single item via its own S3 checkbox (not via the global control) | Label flips to "Select all" immediately, no reload, no click on the global control itself |
| TC7.10 | Global label recomputes after an S5 visibility change | With displayed lists fully checked (label "Deselect all"), use the S5 picker to show a previously-hidden list that has any unchecked items | Label flips to "Select all" immediately upon the show/hide toggle itself — no reload, no bulk-click needed (duplicate of TC7.7's second assertion, listed separately here since it's the more general form of the check, independent of the hide-then-reshow setup) |
| TC7.11 | No collateral re-expand of a collapsed list (regression, carried over from original S7) | Collapse one displayed list via S2 (e.g. Toiletries), then click the global control | Toiletries stays collapsed after the global action |
| TC7.12 | Terminology: "select"/"deselect" only, never "check"/"uncheck" | Read the exact text content of the global control in both its possible states | Text is always exactly "Select all" or "Deselect all" — never contains "check" (case-insensitive) |
| TC7.13 | Zero-lists-displayed edge case (new, scrum-master decision 2026-08-26) | Use the S5 picker to deselect all 3 lists (empty state per S5); read the global control's label; click it | Label reads "Select all" (not "Deselect all"), despite "all displayed items checked" being vacuously true over an empty scope; clicking it is a no-op — no items change (there are none displayed), no error, label stays "Select all" |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC7.1 | `node vacking-tests-s6-s7-v2.js` (see below) | 1 global control, distinct from 3 per-list controls | `global controls: 1; per-list controls: 3` | Pass |
| 1 | TC7.2 | same run | Initial label "Select all" | `"Select all"` | Pass |
| 2 | TC7.3 | same run | Global select-all, all displayed | `34/34` checked; label `"Deselect all"` | Pass |
| 2 | TC7.4 | same run | Global deselect-all, all displayed | `0/34` checked; label `"Select all"` | Pass |
| 2 | TC7.5 | same run | Force-to-checked from genuine mixed state | Mixed label `"Select all"` -> after click `34/34` checked, label `"Deselect all"` | Pass |
| 3 | TC7.6 | same run | Hidden list excluded from BOTH the label computation and the click's effect | Label read `"Deselect all"` while a partially-checked Electronics was hidden and Clothes+Toiletries were fully checked (proves exclusion at the computation level, not just the click); after click, Clothes+Toiletries fully unchecked, Electronics `packing-state-v1` entries unchanged (`{"steam-deck":true,"head-phones":true}`) | Pass |
| 3 | TC7.7 | same run | Untouched state + label recompute confirmed on re-show | Electronics checkbox states identical pre-hide vs. post-reshow; label recomputed immediately to `"Select all"` on re-show, no click/reload | Pass |
| 4 | TC7.8 | same run | Persists like S4/S6, both displayed and hidden lists correct after reload | Electronics still hidden + untouched (`idx 0,2` true only); Clothes+Toiletries still fully checked; global label recomputed from loaded state to `"Deselect all"` | Pass |
| 1 | TC7.9 | same run | Label recomputes after individual (non-bulk) item change | `"Deselect all"` -> manual uncheck of one item -> `"Select all"`, immediately | Pass |
| 1 | TC7.10 | same run | Label recomputes after an S5 visibility change | `"Deselect all"` -> re-show a list with unchecked items via S5 picker -> `"Select all"`, immediately, no click/reload | Pass |
| (regression, S2) | TC7.11 | same run | Collapsed list stays collapsed after unrelated global action | Toiletries `open=false` before and after; items still force-checked despite being collapsed | Pass |
| 1 | TC7.12 | same run | Terminology: only "Select all"/"Deselect all" | All labels observed across the whole S7 run: `["Select all","Deselect all"]`; none contain "check" | Pass |
| 2 | TC7.13 | same run | Zero-lists-displayed edge case | Label `"Select all"` (not the vacuously-true `"Deselect all"`) with all 3 lists deselected; click is a no-op — `packing-state-v1` unchanged, empty-state still shown, zero console/pageerror | Pass |

**Overall verdict: PASS (13/13 test cases).** Executed 2026-08-26 via Playwright
(Edge, channel `msedge`, headless), with S5 and S6 both confirmed in place. Zero
console/pageerror events. Zero defects found — including on TC7.6, the case that
didn't exist under the old two-button design (hidden lists must be excluded from
the label's own state computation, not just from the click). Historical note: the
*original* AC's evidence is preserved in `SPRINT_LOG.md`'s sprint 2 entry.

## Commands run and output

Ran as part of a combined S6/S7 v2 script: `c:\tmp\pw-test\vacking-tests-s6-s7-v2.js`,
executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s6-s7-v2.js
```

Relevant raw output for S7:

```
[PASS] TC7.1 - global controls: 1 (expect 1); per-list controls: 3 (expect 3) - distinct DOM subtrees (.global-controls vs .list-controls)
[PASS] TC7.2 - initial global label: "Select all" (expect "Select all", fresh load all 3 displayed & unchecked)
[PASS] TC7.3 - checked count after global select-all: 34/34 (expect all); label: "Deselect all" (expect "Deselect all")
[PASS] TC7.4 - checked count after global deselect-all: 0/34 (expect 0); label: "Select all" (expect "Select all")
[PASS] TC7.5 - mixed-state label: "Select all" (expect "Select all"); after click, checked: 34/34 (expect all); label: "Deselect all" (expect "Deselect all")
[PASS] TC7.6 - global label while Electronics (partially checked) is hidden and Clothes+Toiletries are fully checked: "Deselect all" (expect "Deselect all" - proves hidden list excluded from the computation, not just from the click); after clicking, Clothes+Toiletries all unchecked=true; Electronics localStorage entries: {"steam-deck":true,"head-phones":true} (expect exactly the 2 pre-hide true entries, untouched)
[PASS] TC7.7 - Electronics checkbox states before hide: [true,false,true,false,false,false,false,false,false,false], after re-show: [true,false,true,false,false,false,false,false,false,false] (expect identical); global label recomputed immediately on re-show (no click, no reload): "Select all" (expect "Select all", since Clothes+Toiletries are now unchecked in the enlarged scope)
[PASS] TC7.8 - label before click: "Select all" (expect "Select all"); after reload: Electronics hidden=true, Clothes+Toiletries fully checked=true, Electronics states=[true,false,true,false,false,false,false,false,false,false] (expect only idx 0,2 true), global label recomputed from loaded state: "Deselect all" (expect "Deselect all", since displayed scope is fully checked)
[PASS] TC7.9 - global label before individual uncheck: "Deselect all" (expect "Deselect all"); after manually unchecking one item via its own checkbox (not the global control): "Select all" (expect "Select all", immediately, no reload/bulk-click)
[PASS] TC7.10 - global label before re-showing Electronics: "Deselect all" (expect "Deselect all", Clothes+Toiletries fully checked, Electronics hidden); after re-show (Electronics unchecked, no item click, no bulk click, no reload): "Select all" (expect "Select all")
[PASS] TC7.11 - Toiletries open after manual collapse=false (expect false); after global control click=false (expect still false); its items were still force-checked despite being collapsed=true
[PASS] TC7.13 - label with zero lists displayed: "Select all" (expect "Select all", not the vacuously-true "Deselect all"); after clicking (no-op expected): label="Select all" (expect still "Select all"), packing-state-v1 unchanged=true, empty-state still visible=true, console/pageerror: []
[PASS] TC7.12 - all global-control labels observed across the S7 run: ["Select all","Deselect all"]; unexpected values: [] (expect none); any containing "check": false (expect false)
```

Combined S6+S7 v2 run total: **24/24 passed** (10 S6 TCs + 13 S7 TCs + 1 auxiliary
error-check).

Screenshot evidence: `c:\tmp\pw-test\s7v2-01-hidden-list-excluded.png` (Clothes+
Toiletries fully checked, global control mid-toggle, Electronics hidden via the S5
picker with its own partially-checked state preserved — TC7.6).
