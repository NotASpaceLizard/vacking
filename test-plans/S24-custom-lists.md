# Test Plan — S24: Create a custom packing list from within the app

**STATUS: DONE — Tester's independent formal Playwright pass complete,
2026-09-02, 14/14 executable PASS, 0 N/A.** Sprint 11. **Doc-sync
correction, 2026-09-03 (Tester, QA finding R9):** this STATUS line was
frozen at "pending developer sanity check + implementation, no build exists
to execute against yet" despite the Results table below showing a fully
executed, passing run and BACKLOG.md already showing this story `Done` —
same shape of bug as S21's own already-fixed case. Corrected here to match
the real state, not just cosmetically — see Results for the actual
evidence. Requested with the same rigor as prior batches — "the single
biggest structural change since S1's original rendering," per the story's
own framing (list *membership* becomes dynamic, not just item content
within an already-known list). One open question this review surfaced was
resolved directly by main the same day (implementation/UX-detail authority,
no PO escalation) — see "Resolved by main's direct decision" below and
QUESTIONS.md.

**Story:** As a user, I want to create a new custom packing list from within
the app, so that I can track items for a trip type the PO's fixed lists
don't cover.

**Acceptance criteria:** see BACKLOG.md S24 row (2026-08-26) for full
verbatim text; key clauses quoted inline below.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — confirmed directly against the actual
on-disk `script.js` (no `packing-custom-lists-v1` key, no "Create list"
control anywhere yet).

**Tooling:** Playwright, same setup as S1-S20. No network mocking needed.

## Testability review summary (for scrum-master / developer)

### Clear enough to test as-is

- **Feature parity by construction.** `custom: true` is a list-level flag
  nothing but Factory Reset needs to check; every other mechanism
  (checkable items, S9 promotion, S10/S18 ignore/delete, S6 bulk control,
  S5/S17 visibility picker, S7 global scope) already iterates `LISTS`/
  `list.items` generically and needs zero new branching, by the same
  "shape-identical, so zero special-casing" logic S16/S21 already proved out
  for `weatherTriggered`. Directly testable as a straight regression re-run
  against a newly-created custom list, same TCs already proven against every
  prior list.
- **Auto-show on creation via the existing `setListVisible(newId, true)`.**
  Explicit, and validates the S16 refactor's own stated purpose (a third
  caller, after the picker checkbox and the weather auto-trigger) — directly
  testable via the same assertions already proven for S16's auto-show.
- **Id derivation: `slugify(name)`, same scheme as PO lists — deliberate
  choice, unlike S8's independent temp-item ids.** Explicit and unambiguous;
  testable via the same independent-slugify-computation technique already
  used in S1(CR)'s TC1.7.
- **Collision scope: any existing list's id, PO/custom/weatherTriggered
  alike — silent no-op.** Explicit, exhaustive (covers every category of
  list that can exist), testable directly.
- **No `window.confirm()`.** Explicit, consistent with S8's precedent (no
  confirmation anywhere on a creation action in this app).
- **UI placement: inline inside "Show/hide lists," below the checkbox
  list, not a new Tools sub-section.** Explicit, directly testable via DOM
  order.
- **Factory Reset amendment: clears `packing-custom-lists-v1`.** Explicit.
  The AC's phrasing also mentions removing custom lists "from in-memory
  `LISTS`," but per this app's own already-established Factory Reset design
  (a genuine page reload, specifically chosen so `LISTS` rebuilds from
  scratch with no manual in-memory teardown needed — the same reasoning
  already documented for temp items and, more recently, S16's destination
  key) clearing the storage key plus the existing reload should be
  sufficient on its own; no *additional* teardown code should be needed
  beyond the one `removeItem()` call already planned for every other key.
  Not flagging as an open question — this is confirming an extension of
  already-settled precedent, not a new ambiguity — but worth a dedicated TC
  (TC24.11) rather than assumed silently, matching how S16/S20's own
  Factory Reset amendments were each given their own TC too.
- **"Restore original items" needs no changes.** Explicit, and the AC's own
  reasoning is airtight: no item inside a custom list can ever have
  `source:'po'`, so that action's existing `source==='po'` filter already
  excludes custom-list content as a structural consequence, not a new rule
  to add. Testable as a simple confirmation, not really an open question.

### Deliberately deferred to Developer's sanity check (not an AC gap — explicitly routed there in the AC itself)

- **Whether the "iterates `LISTS` generically" assumptions actually hold
  once list *membership* is dynamic, not just item content within an
  already-known list.** The AC explicitly flags this as "the single biggest
  structural change... not assumed to just work" and routes it to
  Developer's sanity check by name — same handling as S16's NWS
  field-matching question, not something for me to guess at or resolve here.
  TC24.5/24.6 below are written to the AC's own stated expectation (registers
  into `sectionsByListId`/`listControlButtons`/`visibilityCheckboxesByListId`
  at creation time, in that order, before the auto-show call) but are
  explicitly flagged as needing Developer's confirmation that this ordering
  is what actually gets built, not guessed by me.

### Resolved by main's direct decision (2026-08-26)

1. **Empty/whitespace-only list name — resolved to the broader reading:
   silent no-op, same as S8's precedent.** The AC's "which also applies here
   identically" clause was importing the whole empty-name *trigger*, not
   just the collision no-op's silent *tone*. Rationale (main): an unnamed
   list (`id:''`/`name:''`) would be a broken, purposeless state, and
   nothing else in the AC addresses or tolerates that outcome, so the
   narrower reading doesn't hold up. TC24.9 confirmed correct as written —
   no change needed.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC24.1 | Create-list control exists, correctly placed | Open Tools, expand "Show/hide lists" | A name `<input>` + "Create list" button, positioned below the existing checkbox picker, within the same sub-section (not a new 6th sub-section) |
| TC24.2 | Creating a list persists via `packing-custom-lists-v1` | Type a name, click "Create list", reload | `packing-custom-lists-v1` contains `{id, name}` for it; list still present and correctly populated after reload |
| TC24.3 | New list's id derives via `slugify(name)`, same scheme as PO lists | Create a list named "Business Trip" | Rendered list's `data-list-id` is `business-trip`, independently computed the same way TC1.7 verifies PO items |
| TC24.4 | Collision with any existing list's id (PO/custom/weatherTriggered) is a silent no-op | Attempt to create a list named "Clothes" (collides with the PO list); separately attempt "Rain" (collides with a weatherTriggered list) | Neither creates a duplicate or errors; no new `packing-custom-lists-v1` entry for either attempt; input retains what was typed (no error message, matching the app's minimal-messaging precedent) |
| TC24.5 `[pending Developer's sanity-check confirmation]` | New list auto-shows immediately via `setListVisible`, correctly registered first | Create a list; without reloading, check its DOM section's `hidden` state and its picker checkbox's `.checked` state | Both reflect visible=true immediately — proves the new list was registered into `sectionsByListId`/`visibilityCheckboxesByListId` *before* the auto-show call, not after (a registration-ordering bug would leave `packing-visible-lists-v1` correct but the DOM stale) |
| TC24.6 `[pending Developer's sanity-check confirmation]` | New list's section and picker checkbox both append at the end, in creation order, after every existing list including weather ones | Create two custom lists in sequence | Both appear after Rain/Cold/Snow (the current last entries) in both the main page and the picker, in the order created |
| TC24.7 | Full per-list infrastructure reuse (regression) — zero special-casing | Exercise S2 collapse, S6 per-list bulk control, S8 add-item, S9 promote, S10 ignore, S18 delete on a newly-created custom list | All behave identically to a PO list's own already-proven TCs, just against the new `data-list-id` |
| TC24.8 | A brand-new (zero-item) custom list's S6 bulk control behaves consistently with the app's existing vacuous-scope precedent | Create a list, inspect its per-list "Select all"/"Deselect all" button before adding any items | Label reads "Select all" (vacuous empty scope, same default already established for S7's zero-lists-displayed case); clicking it is a harmless no-op |
| TC24.9 | Empty/whitespace-only name is a silent no-op, same as S8's item-add precedent (resolved 2026-08-26: broader reading confirmed) | Attempt to create a list with an empty name, then a whitespace-only name | Neither creates a list; no `packing-custom-lists-v1` entry; input retains exactly what was typed |
| TC24.10 | No `window.confirm()` on creation | Create a list, listen for `dialog` events | Zero `dialog` events |
| TC24.11 | Factory Reset also clears `packing-custom-lists-v1` and the resulting reload naturally removes custom lists from the rendered page, with no separate teardown code needed | Create a custom list, add and check an item in it; run S20's existing Factory Reset flow | `packing-custom-lists-v1` cleared; the custom list's `<details>` section is gone from the page after the resulting reload — confirms the existing reload-based design (chosen specifically to avoid manual `LISTS` teardown) already covers this without new code |
| TC24.12 | "Restore original items" (S20) never touches custom-list content | Create a custom list, add + delete an item in it (source will be `'temp'` before Save or `'permanent'` after — never `'po'`); run S20's "Restore original items" | The custom-list item stays deleted regardless of its source, confirming the existing `source==='po'`-only filter already excludes it structurally |
| TC24.13 | Regression: S23's picker bulk "Select all"/"Deselect all" (once built) correctly includes a list created *after* Tools was first rendered | Create a custom list, then click S23's picker-wide bulk control | The new list's checkbox is included in the bulk action's effect and label computation, same as every list that existed at page-load time — confirms `visibilityCheckboxesByListId` is consulted live at click time, not snapshotted once at Tools-build time |
| TC24.14 | No console/pageerror during list creation | Create several lists, including a collision attempt and an empty-name attempt | None |

## Results

**Formal Playwright pass executed 2026-09-02 (Tester), independently written
script — `c:\tmp\pw-test\vacking-tests-tester-s24-s26-s27-formal.js` — not
copied from Developer's own self-verification script
(`vacking-tests-s24.js`); selectors/behavior confirmed directly against the
on-disk `script.js` before writing assertions.**

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| TC24.1 | Create-list control exists, correctly placed | `node vacking-tests-tester-s24-s26-s27-formal.js` | input+button below the checkbox picker, same sub-section | input visible=true; buttonText="Create list"; sub-section child order = `H2`, `UL.list-picker-options`, `FORM.create-list-form` | PASS |
| TC24.2 | Persists via `packing-custom-lists-v1` | same | entry present, survives reload | `stored=[{"id":"business-trip","name":"Business Trip"}]`; section present after reload | PASS |
| TC24.3 | Id derives via `slugify(name)` | same | `data-list-id="business-trip"` | `data-list-id="business-trip"` | PASS |
| TC24.4 | Collision (PO id "clothes", weatherTriggered id "rain") is a silent no-op | same | no duplicate/entry either time; input retains typed text | `packing-custom-lists-v1` unchanged (`null`) through both attempts; exactly 1 `clothes` section; input retained "Clothes" then "Rain" | PASS |
| TC24.5 | New list auto-shows immediately, registered before `setListVisible` | same | section not hidden, checkbox checked, with no reload | `section.hidden=false`, `checkbox.checked=true` immediately after creation | PASS |
| TC24.6 | New list's section+checkbox append at the end, in creation order | same | both new lists after Rain/Cold/Snow, in creation order | main-page tail = `["ski-trip","golf-trip"]`; picker tail = `["Ski Trip","Golf Trip"]`; `snow` index (10) precedes `ski-trip` index (11) | PASS |
| TC24.7 | Full per-list infra reuse (S2/S6/S8/S9/S10/S18) on a new custom list | same | all behave identically to a PO list's own proven behavior | collapse toggled true→false; temp item added ("Sea sickness pills"); bulk label "Select all"→"Deselect all" on check; Save removed the temp badge; Ignore hid the row in place; Delete (via the Ignored panel's own entry, since the main-list row is now hidden — real usage path, not a forced click) hid it further | PASS |
| TC24.8 | Vacuous-scope bulk control on a brand-new (0-item) custom list | same | label "Select all," click harmless no-op | label="Select all"; 0 items after click; 0 dialogs | PASS |
| TC24.9 | Empty/whitespace-only name is a silent no-op | same | no entry, input retains typed text | both attempts produced `null` (no `packing-custom-lists-v1` entry); input retained `"   "` | PASS |
| TC24.10 | No `window.confirm()` on creation | same | 0 dialog events | 0 dialogs fired | PASS |
| TC24.11 | Factory Reset clears `packing-custom-lists-v1`, removes the list via the existing reload, no new teardown code needed | same | key cleared, section gone after reload | `packing-custom-lists-v1` = `null`; 0 matching sections after Factory Reset's reload | PASS |
| TC24.12 | "Restore original items" never touches custom-list content | same | custom-list item stays deleted (source is never `'po'`) | 0 items restored/reappeared in the custom list after running "Restore original items" (item was a spliced-out temp delete, never `'po'`-sourced) | PASS |
| TC24.13 `[flipped from N/A, 2026-09-03 — QA finding R11, same shape as TC28.17/18/TC29.7]` | Regression: S23's picker-wide bulk control includes a list created after Tools first rendered | same | The new list's checkbox included in both the click's effect and the label computation | confirmed: label correctly excluded it while unchecked ("Select all"), click's actual effect checked it AND added it to `packing-visible-lists-v1`, label then read "Deselect all" | PASS |
| TC24.14 | No console/pageerror during list creation (incl. collision + empty-name attempts) | same | none | 0 console errors, 0 page errors across several creates + a collision attempt + an empty-name attempt | PASS |

**Addendum, 2026-09-03 (does not reopen this story's `Done` status):**
TC24.13 was originally drafted `[N/A pending S23]`. S23 shipped and is
`Done` (same session it was drafted). This is a fourth instance of the
"stale N/A pending S23" pattern — the same one Scrum Master's ruling
resolved for TC28.17/TC28.18/TC29.7 — but TC24.13 itself was never named in
that ruling; it was only ever cited *as the precedent* for how to treat the
other three ("same handling as TC24.13"), and nobody closed the loop on the
original. Caught by QA's sweep (finding R11), fixed the same way: rewritten
and run against the existing formal-pass script (a small addendum, not a
full rewrite). Confirmed directly against `isEverythingVisible()`/
`setAllListsVisible()` (both iterate `LISTS` fresh on every call) and
`visibilityCheckboxesByListId` (populated live at row-creation time, not
snapshotted once at Tools-build time) before writing the real assertion.
**PASS** — a custom list created after Tools first rendered, then
unchecked, was correctly excluded from the bulk label while unchecked, then
correctly included in both the click's real effect and the resulting label
once clicked.

**Overall verdict: 14/14 executable test cases PASS, zero defects, 0 N/A
remaining.** Both scrutiny items flagged during
the testability review (TC24.5's registration-ordering, TC24.6's
append-at-the-end ordering) are now independently confirmed correct, not
just claimed by Developer's self-verification. Two test-script bugs were
caught and fixed during execution (documented in the script's own inline
comments, not app defects): TC24.7 initially left its list collapsed after
testing S2's toggle, making the add-item form unfillable; and TC24.7's
S18-delete step initially force-clicked a Delete button on a row already
hidden by Ignore, when the real user path is to delete from the Ignored
panel's own entry instead — both fixed, then re-run clean. **BACKLOG.md's
S24 row is clear to move from `In Review` to `Done`** on this evidence —
reported to Scrum Master.

## Commands run and output

```
cd c:\tmp\pw-test
node vacking-tests-tester-s24-s26-s27-formal.js
```

Full raw console output (S24 portion; full script also covers S26/S27, see
those test plans for the rest):

```
[PASS] TC24.1 - input visible=true buttonText="Create list" order=["H2.","UL.list-picker-options","FORM.create-list-form"]
[PASS] TC24.2 - stored=[{"id":"business-trip","name":"Business Trip"}] sectionAfterReload=1
[PASS] TC24.3 - data-list-id="business-trip"
[PASS] TC24.4 - before=null afterClothes=null afterRain=null clothesSections=1 inputRetained=[Clothes,Rain]
[PASS] TC24.5 - section.hidden=false checkbox.checked=true (no reload)
[PASS] TC24.6 - mainOrderTail=["ski-trip","golf-trip"] pickerOrderTail=["Ski Trip","Golf Trip"] snowIdx=10 skiIdx=11
[PASS] TC24.7 - collapse true->false; item="Sea sickness pills"; label Select all->Deselect all; badgeGoneAfterSave=true; ignoredHidden=true; deletedHidden=true
[PASS] TC24.8 - label="Select all" itemsAfterClick=0 dialogs=0
[PASS] TC24.9 - afterEmpty=null afterWhitespace=null inputRetained="   "
[PASS] TC24.10 - dialogs fired=0
[PASS] TC24.11 - custom-lists-key=null sectionPresent=0
[PASS] TC24.12 - items remaining in custom list after Restore original items=0 (temp item was spliced by Delete, never restorable — Restore original items only touches source==='po')
[PASS] TC24.13 - new custom list unchecked right after creation, label correctly read "Select all" (accounts for it, not a stale snapshot); after clicking the bulk button, its checkbox is checked=true and "post-render-trip" is in packing-visible-lists-v1=true; label now reads "Deselect all" - confirms visibilityCheckboxesByListId/LISTS are both consulted live at click time
[PASS] TC24.14 - consoleErrors=[] pageErrors=[]

===== TOTAL (post-addendum, 2026-09-03): 42/42 PASS (0 N/A) =====
```

**Regression-citation convention, designated 2026-09-02 (Tester, resolving a
149-vs-160 regression-count discrepancy investigation — see TEAM_LOG.md):**
`vacking-tests-tester-s24-s26-s27-formal.js` (this file's own script) is the
canonical regression-baseline citation for S24 going forward — supersedes
Developer's own self-verification script (`vacking-tests-s24.js`, 13/13) as
the citation of record in future "full regression re-run" summaries, same
convention now applied to S16/S26/S27. Developer's script remains valid to
run for a fast self-check, just isn't the one to cite.

**Arithmetic-error correction, 2026-09-03 (QA finding R10):** this script's
own count was mislabeled "41/41 (1 N/A)" in every downstream citation
(S23/S25/S28/S29's regression-baseline files, SPRINT_LOG.md x3, TEAM_LOG.md)
from 2026-09-02 through this correction — self-contradictory on its face
(41 total minus 1 N/A leaves at most 40 possible passes), and the sums
those same files actually computed all silently used 40, not 41, meaning
the label and the arithmetic never agreed with each other even before this
was caught. Now moot for the script's *current* state — TC24.13 was fixed
the same day this was caught (see the addendum above), so the script's real
total is now genuinely **42/42 (0 N/A)**, not 40 or 41. Historical
citations dated 2026-09-02 (before TC24.13's fix) have been corrected to
read "40/40 (1 N/A)" — the number that was actually true and actually
summed at that time — rather than silently rewritten to the post-fix 42, to
avoid implying the fix existed a day before it did. Any *new* citation of
this script going forward should read 42/42 (0 N/A).
