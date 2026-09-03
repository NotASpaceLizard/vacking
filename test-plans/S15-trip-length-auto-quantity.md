# Test Plan — S15: Trip-length auto-quantity

**STATUS: FORMAL PASS COMPLETE, 2026-09-03 — 25/25 PASS, zero defects,
265/265 combined regression clean (240/240 across 11 pre-existing canonical
suites + this story's own 25/25). Ready for `Done`.** Sprint 15 (reopened).
Developer implemented and self-verified the redraft (25/25,
`c:\tmp\pw-test\vacking-tests-s15-redraft.js`, superseding the old
`vacking-tests-s15.js`). The one real gap this review found pre-
implementation (TC15.11/TC15.12's panel-live-update question) was flagged,
then resolved the same day it was raised — `updateScalingLabels()` ends with
the same `updateListControlButton`/`updateGlobalControlButton`/
`refreshIgnoredPanel`/`refreshDeletedPanel` calls `applyTripLength()`
already made — folded into BACKLOG.md's S15 row by Scrum Master, and
independently re-confirmed as actually implemented (not just planned) by
this pass, below.

**Supersedes this file's own v1 content (the "N individual checkable rows"
model) entirely — not a patch.** v1 was implemented, self-verified (26/26),
and formally tested by Tester (26/26 PASS, 239/239 full regression) on
2026-09-02; BACKLOG.md's S15 row records the PO's own **stop-the-line
change request**, issued the same day after watching the live app: "this
was not what i had intended with respect to multi-day packing. wanted
something more like 'underwear (7)' not 'underwear 1, underwear 2, ...,
underwear 7'." The shipped display model is explicitly rejected on sight —
not a bug in it, a real user-facing reversal. v1's `Done`-bound formal-pass
evidence (26/26, raw output, regression baseline) is **not reproduced
here** — it remains on the historical record in SPRINT_LOG.md's sprint 15
entry, TEAM_LOG.md, and git history, same "kept, not deleted" transparency
precedent as every prior supersession in this project (S1 CR, the TC8.5
design-fork correction). This file starts fresh against the redraft's own
AC, same as v1 itself replaced the even-older sprint-4/5 draft before it.

**Redraft AC, in full (BACKLOG.md's S15 row, 2026-09-02 — same day as the
CR):** exactly ONE row per scaling base name (`underwear`, `socks`) at all
times, regardless of trip length — no more `-N` suffix; id reverts to the
plain `slugify(baseName)` scheme (`underwear`, `socks`); label becomes
`baseName + ' (' + tripLength + ')'` (e.g. `"underwear (7)"`), recomputed
whenever `tripLength` changes via a new `updateScalingLabels()` — updates
`item.name` and rewrites the existing row's `.item-name` span text directly,
no DOM insertion/removal, no `list.items` splice, no regenerated row ever.
**Checked-state, PO-resolved:** option (A), all-or-nothing — the existing
boolean `isChecked` stays completely unchanged in shape; checking the one
row means "all N packed." No partial-pack counter/stepper (option B,
rejected). Ignore/Delete/Restore/Purge stay mechanically unchanged — no
partial semantics exist anywhere in this app already, so one row per base
name just means the existing boolean flag now covers the whole quantity by
construction. Every cross-story point (S18/S19, S28, S29, S23, S24/S8/S9,
S16/S21) still holds, now more simply — a scaling item is an ordinary
single item to every one of those mechanisms. Factory Reset still clears
`packing-trip-length-v1`; corrupted/missing/invalid load-time values still
fall back to the default (7) — both unchanged from v1, since only the
*display* model changed, not the trip-length value's own storage/
persistence layer. Tools placement unchanged (2nd sub-section). **Accepted,
non-blocking consequence:** reverting to plain-slugified ids orphans
whatever checked/ignored/deleted/purged state currently exists under the
shipped `underwear-1..N`/`socks-1..N` ids (real but low-stakes, one session
old) and reactivates any long-dormant pre-S15 state still sitting under the
original bare `underwear`/`socks` ids — same "PO-waived orphaning" tier as
S1 CR's own precedent.

**Story:** As a user, I want to specify my trip length in days, so that the
app can auto-calculate quantities for items that scale with trip length
(e.g. underwear, socks) — now displayed as a single row with a count in its
label, not N separate rows.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. **Redraft not yet implemented** — confirmed directly against
the actual on-disk `script.js`: `SCALING_BASE_NAMES`/`scalingItemId`/
`buildScalingItem`/`insertScalingRowsAfter`/`applyTripLength` all still
present in their **v1 (N-rows) shape** — `applyTripLength`'s grow/shrink
branches still splice `list.items`/insert-and-remove `<li>` nodes rather
than updating one row's label text; no `updateScalingLabels()` function
exists yet; item ids are still generated as `underwear-N`/`socks-N`, not
the plain `slugify(baseName)` the redraft requires. Matches Developer's own
sanity-check framing ("everything in this redraft... with nothing left
pending a PO answer... ready for Tester's testability check next, then
implementation") — not taken on that report alone.

**Tooling:** Playwright, same setup as S1-S25. No network mocking needed —
pure DOM/storage interaction.

## Testability review summary (for scrum-master / developer)

### Developer's sanity-check findings on the full redraft — independently re-confirmed, not just cited

- **(1) Single-row id/label model confirmed sound.** Directly re-grepped
  `scalesWithTripLength`/`scalingBase`/`scalingItemId` in the current
  `script.js` — no reference anywhere outside the v1 scaling machinery
  itself, confirming a clean swap-out, not a partial rework. **Required
  addition, independently re-confirmed as real, not assumed:** `createItemRow`
  sets `span.textContent = item.name` exactly once, at row-creation time
  (line ~1794), and is never called again for an existing row — so a
  trip-length change genuinely needs its own `updateScalingLabels()` that
  mutates `item.name` and finds/rewrites the *existing* row's `.item-name`
  span directly, not a rebuild. TC15.7/TC15.8 below test this precisely
  (DOM-node identity preserved, `item.name` itself updated, not just what's
  currently painted).
- **(2) Ignore/Delete/Restore/Purge confirmed to need no new AC.**
  Independently grepped every one of those four functions plus
  `deleteList`/`restoreList`/`setDeleted`/`setIgnored`/`setPurged` — none
  branches on `scalesWithTripLength` today, none needs to; a single-quantity
  boolean item is exactly what every one of those mechanisms already
  assumes for every other item in the app.
- **(3) Cross-story restatement holds, genuinely strengthened.** Confirmed
  structurally, not just by the AC's own claim: with exactly one id per base
  name, created once at `init()` and never removed, the entire
  shrink-then-regrow risk category v1 introduced (and the real S28
  `restoreList()` bug v1's own implementation exposed) cannot recur under
  this model — there is no "regrow" event left for that bug's mechanism to
  reach. v1's TC15.14/TC15.26 (which specifically exercised growing a range
  of row ids while a list was list-deleted) are **moot**, not just
  re-runnable — dropped from this file rather than carried forward
  unchanged (see the removed-TCs note below).
- **(4) Bonus, non-blocking: S6/S7's "4th recompute trigger" clause is no
  longer functionally required.** Independently confirmed by reading
  `isListFullyChecked`/`isScopeFullyChecked` directly — both read `isChecked`
  only, never `item.name`/label text, so a label-only change can't affect
  either computation. Adopted (per BACKLOG.md) as "marked non-required, not
  dropped outright" — TC15.16/TC15.17 below are written as **regression
  guards** (confirming a label change is a correctness non-event for these
  two labels), not as a "must actively recompute" requirement the way v1's
  equivalent TCs were.
- **(5) All-or-nothing costs nothing beyond finding (1).** Confirmed: no new
  persisted-state shape (`packing-state-v1`'s value for `underwear`/`socks`
  stays a plain boolean, same shape every other item already uses), no new
  UI widget. TC15.9 below confirms the shape directly, not just the visible
  checkbox.

### One real gap this review found — flagged, then resolved same day (2026-09-03)

- **Do the Ignored/Deleted panels' own displayed label text stay in sync
  with a trip-length change while the scaling row is currently sitting in
  one of them?** Traced directly against `script.js`: `refreshIgnoredPanel()`/
  `refreshDeletedPanel()` each fully wipe and rebuild their content on every
  call, building each entry's own `<span>` fresh from `item.name` **at that
  refresh's own time** — but the redraft's own required `updateScalingLabels()`
  (finding 1 above) was described only as rewriting "the existing row's
  `.item-name` span" (singular — the *main-list* row), with no mention of
  also calling `refreshIgnoredPanel()`/`refreshDeletedPanel()` itself. Flagged
  rather than guessed, same handling as TC28.16's own "pending Developer
  confirmation" tag before it was resolved. **Resolved, same day (Developer,
  folded into BACKLOG.md's S15 row by Scrum Master):** `updateScalingLabels()`
  is now required to end with the exact same four calls the currently-shipped
  (v1) `applyTripLength()` already makes —
  `updateListControlButton('clothes')`, `updateGlobalControlButton()`,
  `refreshIgnoredPanel()`, `refreshDeletedPanel()` — so an already-open
  panel's rendered text updates live, immediately, with no reload and no
  need for an unrelated action to force a rebuild first. TC15.11/TC15.12
  below are locked to this reading now, not left open.

### Clear enough to test as-is

- **Exactly one row per base name, plain-slugified id, label format
  `baseName (tripLength)`, recomputed on every trip-length change with no
  DOM insertion/removal.** Explicit, directly testable.
- **All-or-nothing checked semantics — zero new persisted shape, zero new
  UI widget.** Explicit, directly testable via a direct `packing-state-v1`
  read (still a plain boolean) plus a DOM absence check for any
  counter/stepper element.
- **Trip-length input mechanics unchanged from v1** (default 7, persists
  via `packing-trip-length-v1`, commits on blur/Enter, floor of 1 with
  silent snap-back, no hard ceiling, Factory Reset amendment, corrupted-
  value load-time fallback to 7, Tools placement 2nd sub-section). All
  already-proven in v1's own formal pass and structurally untouched by this
  redraft (only the CLOTHES *display* model changed) — carried forward as
  regression checks, not re-derived from scratch.
- **Old shipped-model ids (`underwear-1..N`/`socks-1..N`) orphaned
  harmlessly; pre-S15 bare-id state reactivates.** Explicit "accepted
  consequence" in the AC, directly testable as a no-crash + correct-
  reactivation check, same shape as S1 CR's own orphaned-key precedent
  (`vacking-tests-s1cr-s21-formal.js`'s TC1.8).

### TCs removed outright from v1, not carried forward unchanged (moot under this model)

- v1's TC15.4/15.7/15.8/15.9/15.14/15.26 all exercised **a range of row
  ids being created/destroyed** (shrink removes rows N+, grow appends new
  ones, a regrown row's `hidden` state, the S28 `restoreList()` bug that
  only that regrow mechanism could expose). None of that exists once there
  is exactly one id per base name, created once, never removed — rewriting
  these to "test the same thing under the new model" would be testing a
  scenario that can no longer occur. Replaced below with TCs for what
  actually changed instead (label-only updates, DOM-node identity,
  `item.name` mutation) plus one light regression TC (TC15.14) confirming
  the collapsed row still behaves like an ordinary single item under
  S18/S19/S28's existing (unmodified) mechanics.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC15.1 | Trip-length input exists, correctly placed (unchanged from v1) | Open Tools | "Trip length" sub-section immediately after "Show/hide lists," before "Location & weather"; plain `<input type="number">`, no inner `<details>` |
| TC15.2 | Default 7 before ever set → single labeled rows, not N rows | Fresh load, no `packing-trip-length-v1` key | Exactly one CLOTHES row with `.item-name` text `"underwear (7)"`, one with `"socks (7)"` — not 7 separate rows of either |
| TC15.3 | Persists via `packing-trip-length-v1`; label matches on reload | Set trip length to 5, reload | `packing-trip-length-v1` = `5`; both labels read `"underwear (5)"`/`"socks (5)"` after reload, still exactly one row each |
| TC15.4 | Exactly ONE row per base name at all times; plain-slugified id (no `-N` suffix), regardless of value | Set trip length to 1, then to 30, then to 7 | At every value, CLOTHES has exactly one `<li>` with `data-item-id="underwear"` and one with `data-item-id="socks"` — never more, never a `-N`-suffixed id |
| TC15.5 | Every other item stays fixed-quantity (regression) | Set trip length to several different values (1, 10, 30) | Every other CLOTHES item and every item on every other list stays exactly as specified — no scaling, no count/row change |
| TC15.6 | Commits on blur/Enter, not per-keystroke | Type a new value without blurring; then blur/press Enter | Label text unchanged while mid-typing; updates only once committed (same S16 Enter-calls-blur pattern) |
| TC15.7 | Changing trip length updates ONLY the row's label — no DOM insertion/removal, same node identity | Note the `underwear` `<li>`'s own node identity (e.g. via a DOM property tag), change trip length 3 times to different values | Same `<li>` DOM node throughout (never destroyed/recreated); `list.items` length for CLOTHES never changes; label text updates each time to match |
| TC15.8 | `updateScalingLabels()` mutates `item.name` itself, not just the painted span text | Change trip length to 9 | `.item-name` span textContent reads `"underwear (9)"`; independently, forcing a fresh render of the SAME item object elsewhere (any consumer that reads `item.name`, not `.textContent`) would also see `"underwear (9)"` — confirmed by reading the underlying data, not just the DOM paint |
| TC15.9 | All-or-nothing checked semantics — zero new persisted shape, zero new widget | Check the `underwear` row | `packing-state-v1.clothes['underwear']` is a plain `true` (same boolean shape as any other item, not a count); zero counter/stepper/progress element exists anywhere in that row's DOM |
| TC15.10 | Checked-state survives a trip-length change with no shrink/regrow risk (structurally can't be lost — the row is never removed) | Check `underwear`, change trip length to 3, then to 12 | Stays checked through both changes; label updates to `"underwear (3)"` then `"underwear (12)"` each time, checkbox never unchecks itself |
| TC15.11 `[resolved 2026-09-03 — see testability review]` | Ignored-state (S10) survives a trip-length change, Ignored panel live-updates | Ignore `underwear` (label reads `"underwear (7)"` at the time), open the Ignored panel, then change trip length to 10 | Stays ignored (hidden in main list); `item.name`/main-row span both read `"underwear (10)"`; the ALREADY-OPEN Ignored panel's own rendered text also updates live to `"underwear (10)"` with no reload and no unrelated action needed — `updateScalingLabels()` is required to end with the same `refreshIgnoredPanel()`/`refreshDeletedPanel()` calls `applyTripLength()` already makes |
| TC15.12 `[resolved 2026-09-03 — see testability review]` | Deleted-state (S18) survives a trip-length change, Deleted panel live-updates | Delete `underwear` (label reads `"underwear (7)"`), open the Deleted panel, then change trip length to 10 | Stays deleted (hidden in main list); same live-update guarantee as TC15.11, applied to the Deleted panel's own already-rendered text — updates to `"underwear (10)"` immediately, no reload needed |
| TC15.13 | Purged-state (S29) survives a trip-length change | Delete then purge `socks`, change trip length to 4 | Stays deleted AND purged (absent from the Deleted panel per S29's filter); `packing-deleted-items-v1`/`packing-purged-items-v1` entries for `socks` both still `true`; `item.name` still updates to `"socks (4)"` underneath despite being purged |
| TC15.14 | Regression: Ignore/Delete/Restore/Purge/list-delete-sweep treat the collapsed row exactly like an ordinary single item | Ignore then unignore `underwear`; delete then restore `socks`; list-delete CLOTHES (S28) with both rows present, then restore the list | Every action behaves identically to how it already behaves for a non-scaling item (e.g. `hoodie`) — no special-casing, no partial semantics, both rows swept/restored by the list-delete like every other CLOTHES item |
| TC15.15 | Old shipped-model ids orphaned harmlessly; pre-S15 bare-id state reactivates (PO-waived, non-blocking) | Before load, seed `packing-state-v1.clothes` with both an old-model entry (`{"underwear-3":true}`) and a pre-S15 bare-id entry (`{"underwear":true}`); load the page | No crash, zero console/pageerror; the new single `underwear` row is checked (the reactivated pre-S15 bare-id value); the orphaned `underwear-3` key remains physically present in storage, untouched, with no corresponding row anywhere (same "waived, not cleaned up" handling as S1 CR's orphaned "shoes" key) |
| TC15.16 | S6 per-list label — regression guard, not a required-recompute trigger (per Developer's bonus finding, adopted non-required) | Fully check CLOTHES (all fixed items + both scaling rows), then change trip length | "Select all"/"Deselect all" label stays correctly `"Deselect all"` throughout — a label-only change is a correctness non-event for this computation (confirms it does NOT need to be a required 4th trigger, since `isChecked` never changed) |
| TC15.17 | S7 global label — same regression-guard framing as TC15.16 | Same setup as TC15.16, with CLOTHES currently part of the visible scope | Global label likewise stays correct throughout — same non-event confirmation |
| TC15.18 | Floor of 1 — invalid commit snaps back to the last valid value (unchanged mechanic) | From a value of 5, commit `0`, then a negative number, then an empty value (each separately) | Each invalid commit reverts the input's displayed value back to `5`; no error UI; both labels stay at `"(5)"` throughout |
| TC15.19 | No hard ceiling enforced (unchanged) | Commit a large value (e.g. 30) | Accepted as-is — both labels read `"(30)"`, not silently capped or rejected |
| TC15.20 | Factory Reset also clears `packing-trip-length-v1` (unchanged from v1) | Set trip length to 14, run Factory Reset | `packing-trip-length-v1` absent/cleared after the resulting reload; input shows `7`; both labels read `"(7)"` |
| TC15.21 | Corrupted/invalid stored value at load time falls back to the default (unchanged from v1) | Manually set `packing-trip-length-v1` to an invalid raw value (e.g. `"-3"` or `"abc"`) via `localStorage`, then load the page | Input shows `7`; both labels read `"(7)"`; no console error |
| TC15.22 | Cross-story: `scalesWithTripLength` never applies via any non-hardcoded path | Add a temp item named "socks" to Electronics (S8); create a custom list (S24) and add an item named "underwear" to it; change trip length | Neither new item's label gains a `"(N)"` suffix or changes at all — confirms the flag is keyed to the two hardcoded CLOTHES items specifically, never a name match |
| TC15.23 | Cross-story: zero interaction with S23's bulk controls (regression) | Change trip length, then exercise S23's picker "Select all"/"Deselect all" | Bulk visibility toggle behaves identically regardless of trip length; no error, no unexpected side effect on either scaling row |
| TC15.24 | Regression: Tools sub-section order unchanged (6 sections, Trip length 2nd) | Open Tools, inspect sub-section order | Show/hide lists, Trip length, Location & weather, Ignored items, Deleted items, Reset options — in that exact order |
| TC15.25 | No console/pageerror across all trip-length interactions exercised in one session | Exercise commit/label-update/ignore/delete/purge/cross-story paths above in one session | None |

## Results (executed 2026-09-03)

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC15.1 | Open Tools, inspect order/input | Trip length 2nd, flat h2-only, `input[type=number]` | order confirmed, no inner `<details>` | PASS |
| - | TC15.2 | Fresh load | Single "underwear (7)"/"socks (7)" rows | both rows=1, labels exact | PASS |
| - | TC15.3 | Set 5, reload | Persists, labels match | stored=5, labels "(5)" after reload | PASS |
| - | TC15.4 | Trip length 1/30/7 | Exactly 1 row per base name, plain id, always | confirmed at all 3 values | PASS |
| - | TC15.5 | Change trip length 3x | Every other item unaffected | Clothes stays 11, Electronics unaffected | PASS |
| - | TC15.6 | Type then blur | No change until commit | unchanged mid-typing, updates on blur | PASS |
| - | TC15.7 | 3 trip-length changes | Same node, label-only update | node identity preserved, item count unchanged | PASS |
| - | TC15.8 | Change trip length, check Ignored panel | `item.name` itself updates | Ignored panel (independent consumer) shows new label | PASS |
| - | TC15.9 | Check the row | All-or-nothing, no new shape/widget | plain boolean, 0 counter widgets | PASS |
| - | TC15.10 | Check, change trip length twice | Checked-state survives | stayed checked through both changes | PASS |
| - | TC15.11 | Ignore, change trip length, open panel | Stays ignored, panel live-updates | confirmed, live update with no reload | PASS |
| - | TC15.12 | Delete, change trip length, open panel | Stays deleted, panel live-updates | confirmed, live update with no reload | PASS |
| - | TC15.13 | Delete+purge, change trip length | Purged-state survives, name still updates | both flags true, name updated, absent from panel | PASS |
| - | TC15.14 | Ignore/unignore, delete/restore, list-delete/restore | Behaves like an ordinary item throughout | all 6 sub-checks confirmed | PASS |
| - | TC15.15 | Seed old + pre-S15 storage entries, load | No crash; pre-S15 reactivates; old orphaned inert | confirmed, zero console/pageerror | PASS |
| - | TC15.16 | Fully check Clothes, change trip length | Label stays correct (non-event) | "Deselect all" before and after | PASS |
| - | TC15.17 | Fully check visible scope, change trip length | Global label stays correct (non-event) | "Deselect all" before and after | PASS |
| - | TC15.18 | Commit 0/-8/empty | Snaps back to last valid value | all reverted to 5, label unchanged | PASS |
| - | TC15.19 | Commit 30 | Accepted, no ceiling | labels show "(30)" | PASS |
| - | TC15.20 | Set 14, Factory Reset | Key cleared, resets to default | null, input/label both show 7 | PASS |
| - | TC15.21 | Corrupt "not-a-number"/"-3" | Falls back to 7 | both cases confirmed, no console error | PASS |
| - | TC15.22 | Temp/custom items named "socks"/"underwear" | Never gain a "(N)" label | stayed plain names through trip-length changes | PASS |
| - | TC15.23 | Change trip length, exercise S23 bulk visibility | Zero interaction | both work independently | PASS |
| - | TC15.24 | Inspect sub-section order | Exact 6-section order | matches exactly | PASS |
| - | TC15.25 | Exercise multiple paths in one session | 0 console/pageerror | none | PASS |

**Result: 25/25 PASS, zero defects.** Independent script:
`c:\tmp\pw-test\vacking-tests-tester-s15-redraft-formal.js` (written
independently — selectors/behavior re-derived directly from the current
`script.js`'s `scalingItemId`/`scalingLabel`/`buildScalingItem`/
`updateScalingLabels`/`buildTripLengthControls`, Developer's own
`vacking-tests-s15-redraft.js` read for reference only; fixtures
deliberately varied — different trip-length values, a "Gear Bag" custom
list instead of Developer's own fixture, TC15.15's dual-seeded-storage
setup — for genuinely independent coverage). Two test-script bugs caught
and fixed during execution, not product defects: TC15.16/TC15.17 initially
looked for the per-list/global toggle buttons via a `.bulk-action-btn`
class, which only exists on S23's picker/panel bulk buttons — S6's own
per-list button (`.list-controls button`) and S7's global button
(`.global-controls button`) have never carried that class, confirmed
directly against `buildListSection`/`buildGlobalControls`. Fixed, re-run
clean.

**Overall verdict:** All 25 test cases pass, zero defects. The one real
testability gap this review found pre-implementation (TC15.11/TC15.12's
panel-live-update question) is independently re-confirmed as genuinely
built, not just planned — both panels update their rendered text
immediately on a trip-length change, with no reload and no unrelated
action needed first. TC15.8's `item.name`-vs-painted-span distinction is
independently proven via the Ignored panel as a second, structurally
separate consumer of the same data, not just re-reading the same span
twice. TC15.15's accepted-consequence (old shipped-model ids orphaned,
pre-S15 bare ids reactivate) holds exactly as the AC describes, confirmed
directly via storage-key reads rather than the visible symptom alone.

**Regression-script maintenance done as part of this pass (not product
defects — the exact mirror image of the fallout S15's own v1 already
caused once, now caused again by the redraft reverting the same
underwear/socks item shape back):** fixed all 6 cases Developer's own diff
flagged, across the same 3 canonical scripts v1 had broken the other
direction — `vacking-tests.js` (TC1.4's `EXPECTED.clothes` array, TC4.1's
id-derivation for Clothes' first item, TC4.2's `totalItems` sum),
`vacking-tests-s1cr-s21-formal.js` (TC1.4's `CONTENT.clothes` array, TC1.7's
per-index id-derivation for Clothes' first two items), and
`vacking-tests-s18-s20.js` (TC20.6's hardcoded total-item count, back to
155 from 167). In every case the same root cause: a scaling row's id no
longer derives from its full display text via a generic `slugify(name)`
call (the display text now carries the trip length, e.g. "underwear (7)",
which would wrongly slugify to "underwear-7") — fixed with a small,
explicit id override for Clothes' first one or two indices rather than
changing the generic derivation every other list/index still needs
unchanged. `vacking-tests-tester-s15-formal.js` (v1's own formal-pass
script) is now fully superseded, not re-run, same handling as S6/S7's own
redesign reopen — this file's own new script is the canonical citation
going forward.

**Full regression baseline, independently re-run, all 11 pre-existing
canonical suites clean:**
```
vacking-tests.js:                              25/25
vacking-tests-s13.js:                          12/12
vacking-tests-s1cr-s21-formal.js:              19/19
vacking-tests-s16-formal.js:                   19/19
vacking-tests-s17.js:                          14/14
vacking-tests-s18-s20.js:                      27/27
vacking-tests-tc8.5-fix.js:                     6/6
vacking-tests-tester-s24-s26-s27-formal.js:    42/42 (0 N/A — TC24.13 fixed this session, see QA finding R11)
vacking-tests-tester-s28-s29-formal.js:        34/34 (0 N/A — TC28.17/18/TC29.7 fixed this session)
vacking-tests-tester-s23-formal.js:            20/20
vacking-tests-tester-s25-formal.js:            22/22
TOTAL:                                        240/240 executable, zero failures
```

Combined with this story's own 25/25: **265/265 executable, zero
collateral regression, zero defects.** No open defects. Ready for `Done`.

## Commands run and output

```
node "c:/tmp/pw-test/vacking-tests-tester-s15-redraft-formal.js"

[PASS] TC15.1 - sub-section order: ["Show/hide lists","Trip length","Location & weather","Ignored items","Deleted items","Reset options"]; input[type=number] count=1; no inner <details>=true
[PASS] TC15.2 - underwear rows=1, socks rows=1; labels="underwear (7)"/"socks (7)"
[PASS] TC15.3 - packing-trip-length-v1=5; labels after reload="underwear (5)"/"socks (5)"
[PASS] TC15.4 - at trip lengths 1/30/7: exactly 1 row per base name, plain id, every time
[PASS] TC15.5 - Clothes item count before=11, after 3 trip-length changes=11; Electronics unaffected
[PASS] TC15.6 - label mid-typing (no blur)="underwear (7)"; after blur="underwear (9)"
[PASS] TC15.7 - same DOM node throughout 3 changes; item count unchanged; final label="underwear (6)"
[PASS] TC15.8 - Ignored panel (independent consumer of item.name) shows "underwear (12)"
[PASS] TC15.9 - packing-state-v1.clothes.underwear=true (plain boolean); 0 counter/stepper widgets
[PASS] TC15.10 - stays checked through 2 changes: label "underwear (3)" then "underwear (12)"
[PASS] TC15.11 - stays ignored; Ignored panel text updates live from "(7)" to "(10)", no reload
[PASS] TC15.12 - stays deleted; Deleted panel text updates live from "(7)" to "(10)", no reload
[PASS] TC15.13 - deletedFlag=true, purgedFlag=true; name still updates to "socks (4)" underneath
[PASS] TC15.14 - ignore/unignore, delete/restore, list-delete/restore all behave like an ordinary item
[PASS] TC15.15 - pre-S15 bare id reactivated (checked=true); orphaned shipped-model id inert, no crash
[PASS] TC15.16 - fully-checked Clothes label "Deselect all" before and after a trip-length change
[PASS] TC15.17 - global label "Deselect all" before and after a trip-length change
[PASS] TC15.18 - 0/-8/empty commits all snap back to "5"; label unchanged throughout
[PASS] TC15.19 - commit 30 accepted as-is, labels show "(30)"
[PASS] TC15.20 - packing-trip-length-v1 after Factory Reset=null; input/label both reset to 7
[PASS] TC15.21 - corrupted "not-a-number"/"-3" both fall back to 7, zero console error
[PASS] TC15.22 - temp/custom items named "socks"/"underwear" never gain a "(N)" label
[PASS] TC15.23 - S23 bulk select-all/deselect-all both work regardless of trip length
[PASS] TC15.24 - sub-section order matches exactly
[PASS] TC15.25 - console/pageerror across all scenarios: [] (expect none)

===== TOTAL: 25/25 PASS =====

--- Regression baseline (11 pre-existing canonical suites, independently re-run) ---
vacking-tests.js:                              25/25
vacking-tests-s13.js:                          12/12
vacking-tests-s1cr-s21-formal.js:              19/19
vacking-tests-s16-formal.js:                   19/19
vacking-tests-s17.js:                          14/14
vacking-tests-s18-s20.js:                      27/27
vacking-tests-tc8.5-fix.js:                     6/6
vacking-tests-tester-s24-s26-s27-formal.js:    42/42
vacking-tests-tester-s28-s29-formal.js:        34/34
vacking-tests-tester-s23-formal.js:            20/20
vacking-tests-tester-s25-formal.js:            22/22

TOTAL: 240/240 executable, zero failures.
Combined with this story's own 25/25: 265/265, zero collateral regression.
```
