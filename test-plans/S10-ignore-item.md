# Test Plan — S10: Ignore an item

**STATUS: DONE — formally executed 2026-08-26, PASS (8/8 test cases), zero
functional defects.** [Doc-sync correction, 2026-09-03, QA finding R9:
frozen at "formal Playwright execution not yet run" despite a completed,
passing Results table below — fixed to match the real state.] TC10.6's
exclusion question is answered (cross-story requirement, in BACKLOG.md's S10
AC); all other items resolved too.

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
2. **Ignore control confirmed:** a `.item-action` button with text "Ignore" on
   every item row (po/temp/permanent alike).
3. **Storage key confirmed:** `packing-ignored-items-v1`, shape `{listId:
   {itemId: true}}` — parallel to `packing-state-v1`, not nested inside it.
4. **Hide mechanism confirmed:** clicking "Ignore" sets `li.hidden = true` — the
   row STAYS in the DOM, just hidden. Tests must verify via `.isHidden()`, NOT
   via element-count/absence checks (which would be the wrong assertion here —
   contrast with S8's temp items, which really do get removed from the DOM on
   reload).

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
| TC10.1 | "Ignore" text button exists per item | Inspect an item row (any provenance) | A `.item-action` button with text "Ignore" exists on the row |
| TC10.2 | Removed from normal view immediately, in place | Click "Ignore" on an item | Its `<li>` is hidden immediately (`.isHidden() === true`; the node stays in the DOM, `hidden` attribute set, no full-list rebuild) |
| TC10.3 | Persists via `packing-ignored-items-v1` | Ignore an item, reload | `packing-ignored-items-v1` contains `{listId: {itemId: true}}` for it; item's row still hidden after reload |
| TC10.4 | Ignoring does not touch checked state (confirmed via S12's AC) | Check an item, ignore it; read `packing-state-v1` directly | Checked-state entry for that item in `packing-state-v1` is byte-identical before and after ignoring — `packing-ignored-items-v1` and `packing-state-v1` are and remain independent |
| TC10.5 | Works for all three provenances | Ignore one original (PO) item, one temp item (S8), one permanent item (S9) | All three disappear correctly from normal view |
| TC10.6 | Ignored items excluded from S6/S7 label computation and force-actions | In a list with exactly one unchecked item, ignore that item; read the list's S6 control label; then click the list's S6 control | Label reads "Deselect all" (ignored item excluded from "is everything checked"); clicking it does NOT change the ignored item's checked state in `packing-state-v1` (force-action skips ignored items) |
| TC10.7 | Independence | Ignore one item | Other items in the same list, and other lists entirely, are unaffected |
| TC10.8 | No console/pageerror during ignore flow | Ignore several items across lists/provenances | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC10.1 | `node vacking-tests-s8-s12-formal.js` (see below) | "Ignore" button on every row regardless of provenance | Present (count 1) on po/temp/permanent | Pass |
| 1 | TC10.2 | same run | Hidden immediately in place, node stays in DOM | `isHidden()` false->true; DOM count still 1 | Pass |
| 2 | TC10.3 | same run | Persists via `packing-ignored-items-v1`, survives reload | `{socks:true}` before and after reload; row still hidden | Pass |
| 2 | TC10.4 | same run | Checked-state untouched by ignoring | `packing-state-v1` byte-identical before/after | Pass |
| 1 | TC10.5 | same run | Works for all 3 provenances | All 3 hidden correctly | Pass |
| 3 | TC10.6 | same run | Ignored items excluded from S6 label computation AND force-actions | Label "Select all"->"Deselect all" on ignoring the one unchecked item (proves exclusion from computation); force-click left the ignored item's state entry unchanged (`undefined` before and after) while the other 6 correctly force-deselected | Pass |
| 2 | TC10.7 | same run | Independence — other items/lists unaffected | Other Clothes items' hidden state unchanged; Toiletries/Electronics counts unchanged | Pass |
| - | TC10.8 | same run | Zero console/pageerror | `[]` | Pass |

**Overall verdict: PASS (8/8 test cases).** Executed 2026-08-26 via
Playwright (Edge, channel `msedge`, headless) against the actual
`index.html`/`script.js` on disk. Zero defects in S10's own numbered test
cases. Full regression baseline re-run clean: S1-S4 25/25, S13 12/12, S6/S7
v2 24/24, S14 8/8.

**Follow-up on the "still open" testability-review item (ignoring a temp
item, then reload — orphan risk):** checked for real, as an extra
(non-numbered) assertion in the same script run. Confirmed the orphan DOES
occur: `packing-ignored-items-v1` retains a `true` entry keyed by the temp
item's id after reload, even though the item itself is correctly gone.
This is the same root cause already reported as a defect against TC8.5
(`packing-state-v1`'s equivalent orphan for checked temp items) — see
test-plans/S8-add-temp-item.md's defect writeup for full detail; not
duplicating the full report here since it's one underlying gap, not two
separate ones. No orphan-related test case in S10's own AC failed (TC10.1-
TC10.8 above all pass on their own terms), so this is called out as an
additional finding folded into S8's defect report rather than a fail here.

**Re-verification (2026-08-26, same day) — orphan fixed, confirmed.**
Developer's TC8.5 fix (keeping temp items' checked/ignored values on the
in-memory item object, never touching `packing-ignored-items-v1` at all)
resolves this finding too, by the same mechanism. Re-ran
`vacking-tests-s8-s12-formal.js` unmodified: the same non-numbered check now
reads `ignored-state entry before reload: undefined; AFTER reload:
undefined` — orphan gone. Full detail and independent corroboration (a
second, developer-authored script, 6/6 pass) recorded in
test-plans/S8-add-temp-item.md's own "Re-verification" section rather than
duplicated here, consistent with how the original finding was handled. One
caveat carried over from that same section, not specific to this finding:
the full regression baseline (S13, S6/S7-v2) is not currently reproducible
clean, due to S17's already-landed relocation of `.list-picker` breaking
those scripts' selectors — unrelated to this fix, flagged there in full.

## Commands run and output

Script: `c:\tmp\pw-test\vacking-tests-s8-s12-formal.js` (covers S8-S12 in one
run), executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s8-s12-formal.js
```

Raw output (S10 portion):

```
[PASS] TC10.1 - "Ignore" button present: po item=1, temp item=1, permanent item=1 (all expect 1)
[PASS] TC10.2 - PO item "socks" hidden before=false (expect false), after clicking Ignore=true (expect true); row still in DOM count=1 (expect 1, not removed)
[PASS] TC10.5 - all 3 provenances hidden after Ignore: po=true, temp=true, permanent=true (all expect true)
[PASS] TC10.3 - packing-ignored-items-v1 before reload: {"socks":true}; after reload: {"socks":true} (both expect {socks:true}); row hidden after reload=true (expect true)
[PASS] TC10.4 - packing-state-v1 before ignoring="underwear": {"clothes":{"underwear":true}}; after: {"clothes":{"underwear":true}} (expect byte-identical)
[PASS] TC10.6 - label with "shoes" unchecked (6/7 checked): "Select all" (expect "Select all"); after ignoring "shoes" (excluded from computation): "Deselect all" (expect "Deselect all"); clicking control - "shoes" packing-state-v1 entry before=undefined, after=undefined (expect unchanged, force-action skips ignored items); other 6 items all unchecked after force-deselect=true
[PASS] TC10.7 - other Clothes items hidden state unaffected by ignoring "pants": before=[false,false,false,false,false,false], after=[false,false,false,false,false,false] (both expect all false); Toiletries count 17->17, Electronics count 10->10 (both expect unchanged)
[INFO] Extra check (S10 testability-review open item) - temp item id "temp-1787752646310-1" ignored-state entry before reload: true; AFTER reload (item itself is gone per S8): true
[PASS] TC10.8 - console/pageerror across all S10 scenarios: [] (expect none)
```

Full regression baseline re-run (unmodified prior scripts), all clean:

```
cd /c/tmp/pw-test && node vacking-tests.js        -> 25/25 passed
cd /c/tmp/pw-test && node vacking-tests-s13.js    -> 12/12 passed
cd /c/tmp/pw-test && node vacking-tests-s6-s7-v2.js -> 24/24 passed
cd /c/tmp/pw-test && node vacking-tests-s14.js    -> 8/8 passed (own TCs)
```

Screenshot evidence: `c:\tmp\pw-test\s8-s12-formal-01-full-state.png`.
