# Test Plan — S12: Unignore an item

**STATUS: DONE — formally executed 2026-08-26, PASS (7/7 test cases), zero
functional defects.** [Doc-sync correction, 2026-09-03, QA finding R9:
frozen at "formal Playwright execution not yet run" despite a completed,
passing Results table below — fixed to match the real state.] All open items
resolved.

**Story:** As a user, I want to unignore an item, so that it returns to its
normal list.

**Acceptance criteria (verbatim, BACKLOG.md):** From the ignored-items view
(S11), user can unignore an item; item returns to its original list in its
prior checked/unchecked state; persists via localStorage.

**Deliverable under test:** `index.html`/`script.js`, opened via `file://` URL.
Not yet implemented. Depends on S10/S11.

**Tooling:** Playwright, same setup as S1-S14.

## Testability review summary (for scrum-master)

**All items resolved — confirmed against developer's implementation report
(2026-08-26):**
1. **Unignore control confirmed:** each `.ignored-items li` entry has a
   `.item-action` button with text "Unignore".
2. **Position-preservation confirmed for free, not just "should work":** the
   original `<li>` is never removed/moved — ignoring only ever toggled
   `hidden`. Unignoring just clears `hidden`; the checkbox's correct prior
   value was never at risk since the node never left the DOM. Applies
   identically to PO, permanent, and temp items. Developer's own test
   confirmed via an index-in-list check, not just visual inspection — same
   rigor I'd have wanted.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC12.1 | Unignore control: `.item-action` "Unignore" in the S11 panel | Ignore an item, open `details.ignored-panel` | A `.item-action` button with text "Unignore" exists on its entry |
| TC12.2 | Returns to normal list view, no reload | Click "Unignore" | Its original `<li>` (never removed, only `hidden`) has `hidden` cleared and reappears in its list's normal rendered items immediately |
| TC12.3 | Prior checked/unchecked state restored exactly | Check an item, ignore it, unignore it | Its checked/unchecked state matches exactly what it was before ignoring (the checkbox never moved, so nothing needed restoring) |
| TC12.4 | Persists via `packing-ignored-items-v1` | Unignore an item, reload | Item still present in normal view, correct state, after reload; its entry is gone from `packing-ignored-items-v1` |
| TC12.5 | Original position preserved exactly (regression check against S1) | Ignore an original PO item from the *middle* of its list (not first/last), unignore it | Item is at its original index in the DOM — confirmed via index-in-list check, not just "looks right" |
| TC12.6 | Removed from the S11 panel immediately | Unignore an item while the panel is open | It disappears from `.ignored-items` without needing to reopen the panel |
| TC12.7 | No console/pageerror during unignore flow | Unignore several items | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC12.1 | `node vacking-tests-s8-s12-formal.js` (see below) | `.item-action` "Unignore" on the panel entry | Present, count 1 | Pass |
| 2 | TC12.2 | same run | `hidden` cleared, reappears immediately, no reload | true->false, visible right after click | Pass |
| 2 | TC12.3 | same run | Prior checked state restored exactly | true before ignore, true after unignore | Pass |
| 3 | TC12.4 | same run | Persists via `packing-ignored-items-v1`, survives reload | Item visible after reload; entry functionally not-ignored (see note below) | Pass, with a documentation note |
| 2 | TC12.5 | same run | Original position preserved exactly (middle item, index check) | Index 3 of 7 before and after, full order array identical | Pass |
| 2 | TC12.6 | same run | Disappears from panel immediately, no reopen needed | Count 0 right after click, panel stayed open throughout | Pass |
| - | TC12.7 | same run | Zero console/pageerror | `[]` | Pass |

**Overall verdict: PASS (7/7 test cases).** Executed 2026-08-26 via
Playwright (Edge, channel `msedge`, headless) against the actual
`index.html`/`script.js` on disk. Zero functional defects — every
user-visible guarantee in the AC holds. Full regression baseline re-run
clean: S1-S4 25/25, S13 12/12, S6/S7 v2 24/24, S14 8/8.

**Documentation note on TC12.4 (not a functional defect):** the AC/test-plan
wording says an unignored item's entry is "gone from
`packing-ignored-items-v1`." Reading `script.js`'s `setIgnored()` directly:
unignoring calls `setIgnored(listId, itemId, false)`, which sets
`ignoredState[listId][itemId] = false` — it does **not** delete the key.
Confirmed empirically: after unignore+reload, the raw stored value for
`phone-charger` is `false` (present, not absent). Functionally this is
correct and safe — `isIgnored()` uses `!!(...)` truthiness, so a `false`
value is indistinguishable from a missing one for every behavior the app
exposes (item is not hidden, doesn't appear in the ignored panel, TC12.2/
TC12.6 both confirm this). This is flagged only because the test plan's
literal wording ("gone from") doesn't match the literal storage mechanics
("value flipped to false, key retained") — worth a heads-up to Scrum Master
for AC-wording precision, not a behavior bug, so scored Pass rather than
Fail. No action needed unless the team wants the key itself pruned for
storage-hygiene reasons (same family of concern as S8's TC8.5 defect, but
here it doesn't grow unboundedly since unignore always targets a real,
finite-cardinality key that already existed — not a new orphan per action).

## Commands run and output

Script: `c:\tmp\pw-test\vacking-tests-s8-s12-formal.js` (covers S8-S12 in one
run), executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s8-s12-formal.js
```

Raw output (S12 portion):

```
[PASS] TC12.1 - .ignored-items entry for "shirts" has .item-action "Unignore" count=1 (expect 1)
[PASS] TC12.2 - "shirts" hidden before Unignore=true (expect true); after clicking Unignore (no reload)=false (expect false, reappears immediately)
[PASS] TC12.6 - "shirts" entry count in .ignored-items after Unignore, panel still open, no reopen: 0 (expect 0)
[PASS] TC12.3 - "soap" checked before ignoring=true (expect true); checked after unignoring=true (expect true, exact match)
[PASS] TC12.4 - after unignoring + reload: "phone charger" row hidden=false (expect false, visible in normal view); packing-ignored-items-v1 electronics entry right after unignore={"phone-charger":false}, after reload={"phone-charger":false} - entry value for "phone-charger" is false (functionally not-ignored via isIgnored()'s truthiness check; NOTE: code sets the value to false rather than deleting the key - see report)
[PASS] TC12.5 - "pants" index before ignore/unignore=3 (expect 3, middle of 7); index after=3 (expect still 3); full order before=["underwear","socks","shirts","pants","shorts","hoodie","shoes"], after=["underwear","socks","shirts","pants","shorts","hoodie","shoes"] (expect identical)
[PASS] TC12.7 - console/pageerror across all S12 scenarios: [] (expect none)
```

Full regression baseline re-run (unmodified prior scripts), all clean:

```
cd /c/tmp/pw-test && node vacking-tests.js        -> 25/25 passed
cd /c/tmp/pw-test && node vacking-tests-s13.js    -> 12/12 passed
cd /c/tmp/pw-test && node vacking-tests-s6-s7-v2.js -> 24/24 passed
cd /c/tmp/pw-test && node vacking-tests-s14.js    -> 8/8 passed (own TCs)
```

Screenshot evidence: `c:\tmp\pw-test\s8-s12-formal-01-full-state.png`.
