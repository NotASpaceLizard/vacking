# Test Plan — S8: Add a temporary (session-only) item

**STATUS: DONE — formally executed and re-verified 2026-08-26, 10/10 PASS
(one real defect, TC8.5, found, fixed, and re-verified — see below), zero
open defects.** [Doc-sync correction, 2026-09-03, QA finding R9: frozen at
"formal Playwright execution not yet run" despite this file's own
re-verification section already showing a completed, passing outcome —
fixed to match the real state.] All prior `[OPEN]`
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
| 1 | TC8.1 | `node vacking-tests-s8-s12-formal.js` (see below) | `.add-item-form` per list, input+submit button "Add" | 3 forms found; Clothes form has both elements, button text exactly "Add" | Pass |
| 1 | TC8.2 | same run | New `<li>` appended at end, unchecked, checkable, input cleared (button AND Enter) | Both methods worked; count +1 each time; input cleared both times; distinct temp ids | Pass |
| 4 | TC8.3 | same run | `.item-badge` exact text "(temp)" | Exactly "(temp)" | Pass |
| 2 | TC8.4 | same run | Checkbox toggles like S3 | Toggled check->uncheck correctly | Pass |
| 3 | TC8.5 | same run | Item AND any checked-state trace both gone after reload | **Re-verified 2026-08-26 after Developer's fix — see "Re-verification" section below.** Item gone (count back to baseline, row removed from DOM) AND its `packing-state-v1` entry is now `undefined` both before and after reload (never written at all, not just cleaned up later) | **PASS (was FAIL — see defect report + re-verification below)** |
| 1 | TC8.6 | same run | Other lists/state/labels unaffected | Toiletries/Electronics counts, labels, state all unchanged | Pass |
| 1 | TC8.7 | same run | Duplicate name allowed, distinct id, original untouched | New id starts with `temp-`, 2 rows named "socks", original "socks" state entry untouched (undefined before/after) | Pass |
| 3 | TC8.8 | same run | Empty/whitespace no-op, input NOT cleared | Count unchanged both times; empty input stayed ""; whitespace input retained exactly "   " | Pass |
| - | TC8.9 | same run | S6 label recomputes when unchecked temp item added to fully-checked list | "Deselect all" -> "Select all" after add | Pass |
| - | TC8.10 | same run | Zero console/pageerror | `[]` | Pass |

**Overall verdict (original formal pass, 2026-08-26): 9/10 PASS, 1 FAIL
(TC8.5).** Executed via Playwright (Edge, channel `msedge`, headless) against
the actual `index.html`/`script.js`/`style.css` on disk. One real defect
found — see below. Full regression baseline re-run clean at that time: S1-S4
25/25, S13 12/12, S6/S7 v2 24/24, S14 8/8 — zero collateral regression from
S8's implementation. **Superseded by re-verification below (same day): now
10/10, defect fixed and confirmed.**

## Defect: TC8.5 — checked temp items leave an orphaned entry in `packing-state-v1`

**Severity:** Low/cosmetic (no visible user-facing symptom found), but a real,
reproducible violation of this story's own AC wording ("does NOT survive
reload") and of the developer's stated design ("temp items live in memory
only — never written to any storage key at all").

**Root cause (read directly from `script.js`):** the checkbox `change`
listener in `createItemRow()` is generic for every item regardless of
`source` — it unconditionally calls `setChecked(list.id, item.id, checked)`,
which writes `state[listId][itemId] = checked` into `packing-state-v1`
immediately, before any reload. This is true for temp items exactly as much
as for po/permanent items. Nothing ever removes that entry, because on
reload the temp item itself is never recreated (per S8's own design — temp
items are pushed into `list.items` only in memory, never into the hardcoded
`LISTS` array or the `permanentItems` array that gets reloaded from
storage). The *item* correctly disappears; its now-unreachable
`packing-state-v1` entry does not.

**Repro steps:**
1. Open `index.html`, expand Clothes.
2. Add a temp item via the add-item form (e.g. "reload test temp item").
3. Check its checkbox.
4. Inspect `localStorage.getItem('packing-state-v1')` — it now contains an
   entry like `{"clothes":{"...":true,"temp-1787752640956-1":true}}`.
5. Reload the page.
6. The temp item is correctly gone from the list (matches AC). But
   `localStorage.getItem('packing-state-v1')` still contains the
   `"temp-1787752640956-1": true` entry — it was never cleaned up.

**Expected:** per TC8.5's finalized expectation (and the developer's stated
design), no trace of a temp item should remain in any storage key after
reload.

**Actual:** the item disappears from the UI, but its checked-state entry
persists indefinitely in `packing-state-v1`, growing unboundedly with one
orphaned key per checked-and-abandoned temp item across the app's lifetime
(never automatically pruned, since nothing else ever looks up or clears that
key once the item is gone).

**Related finding (same root cause, S10's ignored-state):** the identical
pattern reproduces for `packing-ignored-items-v1` — ignoring a temp item then
reloading leaves an orphaned `true` entry keyed by that temp id. Confirmed
via an extra check run in the same script (not a numbered AC test case, since
S10's own test-plan already flagged this exact scenario as an open,
non-blocking question in its testability review): ignored-state entry for a
temp item was `true` before reload and remained `true` after reload, even
though the item is gone. Raw output: `temp item id
"temp-1787752646310-1" ignored-state entry before reload: true; AFTER reload
(item itself is gone per S8): true`. Reporting this alongside TC8.5 since
it's the same underlying gap (checked-state and ignored-state handlers don't
distinguish temp items from persisted ones), not a separate defect.

**Impact assessment:** no reproducible visual/functional symptom found in
this pass — the orphaned keys are inert (never read back, since the temp id
they're keyed by can never recur, per S8's own collision-avoidance design).
The impact is unbounded `localStorage` growth over the app's lifetime for
any user who frequently adds+checks (or adds+ignores) temp items without
saving them permanently. Reported to Scrum Master (AC/backlog implications)
and to main; not fixed by tester per role boundaries — routing to Developer.

## Re-verification (2026-08-26, same day) — TC8.5 and its S10 equivalent: FIXED, confirmed independently

Developer's fix (see BACKLOG.md's "TC8.5 fix, developer" technical note):
temp items' checked/ignored values now live only on the in-memory item
object (`item.checked`/`item.ignored`), never touching
`packing-state-v1`/`packing-ignored-items-v1` at all — not written-then-
pruned, simply never written. Re-ran tester's own formal script
(`vacking-tests-s8-s12-formal.js`, unmodified) against the current
`script.js`:

```
[PASS] TC8.5 - item count after reload: 7 (expect baseline 7); row still in DOM: 0 (expect 0); checked-state entry for temp id "temp-1787766369806-1" before reload=undefined, AFTER reload=undefined (expect undefined/gone per AC "never written to any storage key at all")
...
[INFO] Extra check (S10 testability-review open item) - temp item id "temp-1787766382879-1" ignored-state entry before reload: undefined; AFTER reload (item itself is gone per S8): undefined
```

Both now resolve to `undefined` (never written), not just "written then
removed" — a stronger result than the originally-reported fix even claimed
to need. Independently corroborated two more ways: (1) re-ran Developer's
own dedicated script, `vacking-tests-tc8.5-fix.js` — **6/6 pass**, including
the S9-migration edge case (a checked-then-Saved temp item correctly stays
checked after reload, confirming the fix didn't reintroduce a *different*
data-loss bug on promotion); (2) both scripts agree on every assertion, no
discrepancy between tester's independent script and developer's. TC8.5 and
its S10 counterpart are formally re-verified: **PASS.**

**Important caveat on "full regression baseline re-run clean" — not
currently reproducible, and not related to this defect.** The original
formal-pass note above (and Developer's fix note in BACKLOG.md) both
reported a clean full regression baseline (S1-S4, S13, S6/S7-v2, S14). At
re-verification time, S13's and S6/S7-v2's regression scripts no longer run
clean — both now fail/crash on `details.list-picker`, which no longer exists
in `script.js`. Traced this directly: S17 (Tools menu) implementation has
already landed in `script.js` — not merely "starting," as reported at
hand-off — removing the `.list-picker` `<details>`/`<summary>` wrapper
entirely as part of relocating it into the new Tools panel (expected per
S17's AC once it ships, but S17 has not had its own formal test pass yet).
This means Developer's own regression claim was almost certainly accurate
*at the moment it was written* (before starting S17 immediately afterward on
the same file) but is **not reproducible against the file's current state**.
Not a TC8.5/S10 regression — my own formal script's S8/S9/S10 assertions
(which don't touch `.list-picker`/`.ignored-panel`) all still pass cleanly,
and this doesn't change the PASS verdict above. Flagging so the written
record doesn't overstate current reality, and so sprint 5's formal closure
criteria ("zero collateral regression," per the original bar every prior
sprint met) is judged against what's actually true right now, not a
stale self-report. Recommend Scrum Master decide whether sprint 5 closes on
TC8.5/S10-specific evidence alone (this defect's own scope) or waits for
updated regression-script selectors — that call is outside tester role
boundaries. Full detail also relayed to main/Scrum Master directly.

## Commands run and output

Script: `c:\tmp\pw-test\vacking-tests-s8-s12-formal.js` (covers S8-S12 in one
run; written independently by tester against the actual on-disk
`index.html`/`script.js` — verified match before writing, not copied from
developer's self-verification script), executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s8-s12-formal.js
```

Raw output (S8 portion):

```
[PASS] TC8.1 - .add-item-form count: 3 (expect 3); Clothes form has input[type=text]: true, button[type=submit] text="Add" (expect "Add")
[PASS] TC8.2 - after button-add "travel pillow": count 7->8 (expect +1), input cleared=""=="" , new item unchecked-then-checkable=true/true; after Enter-add "neck pillow": count->9 (expect +1 more), input cleared=""=="" , distinct new id temp-1787752640462-2 != temp-1787752640392-1
[PASS] TC8.3 - newly-added item's .item-badge text: "(temp)" (expect "(temp)")
[PASS] TC8.4 - temp item checkbox toggled unchecked->checked->unchecked correctly; final state=false (expect false)
[FAIL] TC8.5 - item count after reload: 7 (expect baseline 7); row still in DOM: 0 (expect 0); checked-state entry for temp id "temp-1787752640956-1" before reload=true, AFTER reload=true (expect undefined/gone per AC "never written to any storage key at all")
[PASS] TC8.6 - Toiletries count 17->17, label "Select all"->"Select all"; Electronics count 10->10, label "Select all"->"Select all"; packing-state-v1 unchanged=true (all expect unaffected by adding a temp item to Clothes only)
[PASS] TC8.7 - duplicate-name add: new id="temp-1787752641907-1" (expect starts with "temp-", not "socks"); rows matching "socks" text: 2 (expect 2: original + new); original "socks" packing-state-v1 entry before=undefined, after=undefined (expect untouched); no crash occurred
[PASS] TC8.8 - empty-name submit: count 7->7 (expect unchanged), input value after="" (expect "" since nothing was typed); whitespace-only submit "   ": count->7 (expect unchanged), input value after="   " (expect "   " retained, NOT cleared)
[PASS] TC8.9 - Electronics label before add: "Deselect all" (expect "Deselect all"); after adding a new unchecked temp item: "Select all" (expect "Select all", regression flips back)
[PASS] TC8.10 - console/pageerror across all S8 scenarios: [] (expect none)
[INFO] Extra check (S10 testability-review open item) - temp item id "temp-1787752646310-1" ignored-state entry before reload: true; AFTER reload (item itself is gone per S8): true
```

Full regression baseline re-run (unmodified prior scripts), all clean:

```
cd /c/tmp/pw-test && node vacking-tests.js        -> 25/25 passed
cd /c/tmp/pw-test && node vacking-tests-s13.js    -> 12/12 passed
cd /c/tmp/pw-test && node vacking-tests-s6-s7-v2.js -> 24/24 passed
cd /c/tmp/pw-test && node vacking-tests-s14.js    -> 8/8 passed (own TCs)
```

Screenshot evidence: `c:\tmp\pw-test\s8-s12-formal-01-full-state.png` (full
page with a checked temp item, an ignored item, and the ignored panel open).
