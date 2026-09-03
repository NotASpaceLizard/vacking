# Test Plan — S25: Rename a custom list I created

**STATUS: DONE — Tester's independent formal pass complete, 22/22 PASS, zero
defects, 213/213 regression clean at the time (BACKLOG.md shows `Done`).**
[Doc-sync correction, 2026-09-03, QA finding R9: frozen at "Tester's formal
pass in progress" despite this file's own Results table already showing a
completed, passing run — fixed to match the real state.] Sprint
14, implemented after S23 shipped. AC drafted directly by scrum-master. This
story's one identified architectural risk (does any code re-derive a list's
`id` from its current `name`, which would break the frozen-id design) was
closed via Developer's direct answer to Scrum Master — independently
re-confirmed here too, not taken on either report alone (see "Sanity-check
gate" below). The one genuine under-specification this review surfaced
(collision-no-op's exact edit-mode behavior) was resolved directly by Scrum
Master, folded into BACKLOG.md's S25 row (see "One item flagged for
confirmation" below). **Pre-execution sync, 2026-09-02 (two changes before
running the formal pass):** (1) **TC25.20** flipped from N/A to executable —
S23 shipped since this TC was drafted; independently re-confirmed directly
against `script.js` that `isEverythingVisible`/`setAllListsVisible`/
`unignoreAll`/`restoreAll` key everything by `list.id`/`item.id`, never
`list.name`, so a rename can't affect them (matches Developer's own
self-verification finding). (2) Added **TC25.22** for a real bug Developer
found and fixed during implementation, not anticipated by the original AC:
clicking Save/Cancel while the rename `<input>` has focus fires the input's
own `blur` handler *before* the button's `click` handler (blur always
precedes click when focus moves to a newly-clicked element) — a naive
implementation would revert the edit out from under its own pending commit.
Fixed with `e.preventDefault()` on both buttons' `mousedown` (blocks the
focus-shift itself, not the click). Confirmed directly in `script.js` before
writing the TC.

**Story:** As a user, I want to rename a custom list I created, so that I
can fix a typo. (Narrowed 2026-08-31 — "or delete" removed from the story
statement itself; S28's generic list-delete now covers that half.)

**Acceptance criteria:** see BACKLOG.md S25 row (2026-09-02) for full
verbatim text; key clauses quoted inline below.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Implemented (`renameCustomList`, `enterRenameEditMode`/
`exitRenameEditMode`/`commitRename`/`revertRename` inside
`buildListPickerOption`) and self-verified by Developer — confirmed directly
against the actual on-disk `script.js` before writing this pass's script.

**Tooling:** Playwright, same setup as S1-S29. No network mocking needed —
pure DOM/storage interaction, same tier as S23/S24.

## Testability review summary (for scrum-master / developer)

### Sanity-check gate — independently re-confirmed, not just cited

- **The frozen-`id`-on-rename design's one real risk (does anything re-derive
  a list's `id` from its current `name` at render/lookup time?) is closed.**
  Developer's sanity check already found only two `slugify()` call sites in
  `script.js`. Re-confirmed directly here, same two sites and nothing else:
  (1) PO-item load time (`list.items.map(...)`, generates *item* ids from
  item names — a different concern, list-level ids are untouched by this
  site entirely); (2) custom-list *creation* time, inside the create-list
  form's submit handler (`var id = slugify(name);`), which runs exactly once
  per list, at creation, never again. Every other read/lookup site in the
  codebase keys off the already-assigned `list.id` property directly, never
  a fresh `slugify(list.name)` recomputation. The frozen-id architecture is
  safe to build and test against as specified.

### Previously-flagged cross-story item, now independently closed (not just deferred)

- **Cross-story point (1) — "S28's delete/restore leaves the
  `packing-custom-lists-v1` record (including any prior rename) completely
  untouched."** The AC's own text flagged this as pending confirmation "once
  S28 is built" — S28 has since shipped (`Done`, formally verified
  2026-09-02). Rather than leave this open for whenever S25 itself gets
  implemented, checked it directly against the current `script.js` now:
  `CUSTOM_LISTS_KEY`/`packing-custom-lists-v1` has exactly three references
  in the whole file (load, save-on-create, and Factory Reset's
  `removeItem`) — `deleteList()` and `restoreList()` (S28's own functions)
  reference neither the key nor the `customLists` array anywhere. Confirmed
  safe by direct inspection, not assumption. TC25.17 below still exercises
  this behaviorally (not just structurally), same "prove the actual
  behavior, not just the absence of a red flag" discipline this project
  applies everywhere else.

### Clear enough to test as-is

- **"Rename" button placement and row order** (checkbox, name, Rename,
  Delete; custom lists only, never PO/activity/weather-triggered rows).
  Explicit, directly testable via DOM order + a `list.custom` conditional
  check across list types.
- **Inline-input-plus-button interaction model** (click "Rename" → label
  swaps for a pre-filled text input + "Save"/"Cancel", mutate-in-place, same
  DOM node — this app's established S8/S24 vocabulary, not a modal or
  `window.prompt()`). Explicit and directly testable.
- **Enter commits / Escape reverts / plain blur also reverts** (deliberately
  the *opposite* of S16's blur-commits destination-input precedent — no
  other state to protect here, so an accidental click-away shouldn't
  silently commit). All three explicit, all directly testable via distinct
  interaction paths landing at distinct outcomes.
- **Frozen `id`, only `.name` changes** in both `packing-custom-lists-v1` and
  the in-memory `LISTS` entry. Explicit, directly testable via a before/after
  storage + in-memory diff.
- **Collision-check must exclude the list's own current id from its
  comparison set.** Explicit, and the AC names the exact failure mode
  avoided (a trivial case/whitespace-only self-rename would otherwise
  incorrectly self-collide) — directly testable.
- **Empty/whitespace-name commit is a no-op that stays in edit mode with the
  invalid content untouched** (explicitly *not* silently reverting, unlike
  Escape/Cancel/blur — the AC calls this out as a deliberate contrast so the
  user can see and fix what they typed). Explicit, directly testable.
- **No `window.confirm()` anywhere in the rename flow.** Explicit, same
  reasoning tier as S23/S24's own no-confirm calls.
- **On success: main section heading + picker row label both update in
  place (same DOM node), and both `refreshIgnoredPanel()`/
  `refreshDeletedPanel()` fire even though neither's underlying data
  changed** (purely so a currently-displayed entry grouped by list name
  doesn't show a stale name). All explicit, all directly testable.
- **Cross-story items (2)-(3)-(4) — S20's Factory Reset (already amended by
  S24), S20's "Restore original items" (never touches custom-list content),
  and S23's bulk controls (don't reference list names)** — first two are
  regression confirmations against already-shipped code, directly testable
  now; the third needs S23 to exist first (see below).

### Deliberately not given a dedicated TC (confirmed non-issue by construction, same tier as S28's own testability review handling this pattern)

- **Cross-story point (5) — S29 (purge) is item-level, orthogonal to a
  list's name/rename mechanics.** No plausible interaction exists to test —
  purging reads/writes `packing-purged-items-v1` keyed by `listId`+`itemId`,
  never touches list *name* at all, rename never touches deleted/purged
  state at all. Confirmed as a non-issue by inspection, not given a
  standalone TC, consistent with how S28's own testability review handled
  its analogous "purge and list-delete are orthogonal layers" point.

### One item flagged for confirmation — resolved 2026-09-02 (Scrum Master, same day)

- **Collision-no-op's exact behavior was under-specified relative to the
  empty/whitespace case.** The AC stated the empty/whitespace no-op
  *specifically* "remains in edit mode with the input's current (invalid)
  content untouched... rather than silently reverting" — a deliberate,
  explicitly-called-out contrast with Escape/Cancel/blur's revert behavior.
  For the *collision* no-op, the AC only said "silent no-op, identical
  precedent to S24's creation-time collision handling" without restating
  which side of that contrast it fell on. **Resolved: groups with the
  empty/whitespace no-op, NOT with Escape/Cancel/blur** — stays in edit
  mode with the colliding text still shown, rather than reverting. Scrum
  Master's own reasoning (folded into BACKLOG.md's S25 row directly, not
  left as narrative only): S24's creation-time collision handling was
  itself explicitly modeled on S8's "input keeps whatever was typed"
  behavior, and a collision is a failed *commit attempt* (the user typed a
  real, non-empty value and tried to save it) — same category as an
  empty/whitespace commit attempt, not the same category as an explicit
  abandon-the-edit gesture. This matches the reading this review had already
  proposed, grounded in the same S24 precedent — TC25.8 below needed no
  change as a result.

### One item depends on S23, confirmed not yet implemented, marked N/A rather than guessed

- Cross-story point (4) — "none of S23's three bulk controls reference list
  *names* in their own logic" — S23 is confirmed not yet implemented
  anywhere in `script.js` (same check already run for S24's TC24.13 and
  S28/S29's TC28.17/18/TC29.7). Gets a TC, marked N/A for this pass; re-run
  once S23 ships.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC25.1 | "Rename" button exists only on custom-list picker rows, correct row order | Open Tools, expand "Show/hide lists"; inspect a custom list's row and a PO list's row | Custom list row order is checkbox, name, Rename, Delete; PO list row has Delete but no Rename anywhere; same check confirms no Rename on an activity/weather-triggered row either |
| TC25.2 | Click "Rename" swaps the label for a pre-filled input + Save/Cancel, mutate-in-place | Click "Rename" on a custom list | Name label replaced by a text `<input>` whose value equals the current name, plus visible "Save" and "Cancel" buttons; same picker `<li>` DOM node (not rebuilt) |
| TC25.3 | Enter commits | Rename via input + Enter | `packing-custom-lists-v1` entry's `name` updates; in-memory `LISTS` entry's `.name` updates; `.id` byte-for-byte unchanged; display mode restored showing new name |
| TC25.4 | "Save" button commits identically to Enter | Rename via input + click "Save" | Identical outcome to TC25.3 |
| TC25.5 | Escape reverts | Open edit mode, type a new name, press Escape | Storage/in-memory name unchanged; display mode restored showing the ORIGINAL name, not the typed one |
| TC25.6 | "Cancel" button reverts identically to Escape | Open edit mode, type a new name, click "Cancel" | Identical outcome to TC25.5 |
| TC25.7 | Plain blur (no Enter/Escape/Save/Cancel) also reverts — opposite of S16's blur-commits precedent | Open edit mode, type a new name, click elsewhere on the page (not Save/Cancel) | Same revert outcome as TC25.5/25.6 — storage/in-memory name unchanged, display mode restored with the original name |
| TC25.8 `[reading confirmed 2026-09-02 — see testability review]` | Collision-no-op: renaming to a name whose `slugify()` form matches another existing list's id is a silent no-op | Rename a custom list to a name that slugifies to an existing PO/activity/weather-triggered list's id (e.g. "Clothes") | No rename occurs (`packing-custom-lists-v1` unchanged); stays in edit mode with the colliding text still shown (same treatment as TC25.10's empty/whitespace case, confirmed by Scrum Master, folded into BACKLOG.md's S25 row) |
| TC25.9 | Collision check excludes the list's own current id from the comparison set | Rename a custom list to a trivial case/whitespace variant of its OWN current name (e.g. "Ski Trip" → "SKI TRIP", same slugified id) | Rename succeeds (not treated as a self-collision); `.name` updates to the new casing, `.id` stays exactly as it was |
| TC25.10 | Empty/whitespace commit is a no-op that stays in edit mode with the invalid content untouched | Open edit mode, clear the input (or fill with only spaces), press Enter or click "Save" | No rename occurs; input remains visible in edit mode showing the empty/whitespace content typed — does NOT silently revert to display mode |
| TC25.11 | Frozen id: every id-keyed storage entry for a list with real state stays correctly associated after rename | Create a custom list, check one item, ignore another, delete a third, ensure the list itself is in `packing-visible-lists-v1`; then rename the list; reload | All four kinds of state (checked/ignored/deleted/visible) still correctly apply to the SAME list after rename+reload — nothing orphaned, keyed by the unchanged `id` throughout |
| TC25.12 | Successful rename updates the main list section's own heading text in place | Rename a custom list | That list's `<summary>`/heading text updates to the new name; same `<section data-list-id="...">` DOM node (not rebuilt — `data-list-id` unchanged) |
| TC25.13 | Successful rename updates the picker row's own label in place | Rename a custom list | Picker row's name `<span>` text updates to the new name; same `<li>` DOM node |
| TC25.14 | Successful rename refreshes both the Ignored and Deleted panels so any of that list's entries reflect the new name immediately | Ignore one item and delete another (different item) in a custom list, so both panels show entries grouped under that list's current name; rename the list without reopening either panel first | Both panels' grouping headings for that list already show the NEW name immediately after rename, with no additional user action needed to refresh them |
| TC25.15 | No `window.confirm()` anywhere in the rename flow | Exercise commit (Enter/Save), revert (Escape/Cancel/blur), collision, and empty-name paths while listening for `dialog` events | Zero dialog events across all of them |
| TC25.16 | Regression/cross-story: a list-deleted (S28) custom list's Rename control is unreachable until restored | Delete a custom list (S28), inspect its picker row | Entire picker `<li>` (including any Rename control) is hidden — not just reachable-but-disabled; restoring the list (S28's "Restore list") makes Rename reachable again |
| TC25.17 | Regression/cross-story: S28 delete+restore leaves `packing-custom-lists-v1` (including a prior rename) completely untouched — behavioral proof, not just the structural absence already confirmed in this review | Rename a custom list, then delete the whole list (S28), then restore it (S28) | The list's name is still the RENAMED name after restore, not reverted to its original creation-time name; `packing-custom-lists-v1`'s entry for it is byte-for-byte the same before the delete and after the restore |
| TC25.18 | Regression/cross-story: Factory Reset clears a renamed custom list exactly like any custom list (no new code needed — S24's existing amendment) | Create and rename a custom list, run Factory Reset | List vanishes entirely (both from `packing-custom-lists-v1` and from the rendered page) after the resulting reload — same as an un-renamed custom list already does |
| TC25.19 | Regression/cross-story: "Restore original items" (S20) never touches custom-list names/content | Rename a custom list, delete one of its items, run "Restore original items" | The custom list's name is unaffected; the deleted item stays deleted (S20's action only restores currently-`source:'po'` items, and no custom-list item can ever have that source) |
| TC25.20 `[flipped from N/A to executable, 2026-09-02 — S23 shipped]` | S23's bulk controls don't reference list names in their own logic, so renaming a custom list doesn't affect them | Rename a custom list, then exercise S23's "Select all"/"Deselect all" (picker), "Unignore all", and "Restore all" against it (e.g. ignore/delete one of its items first, then bulk-restore/unignore) | All three bulk controls behave identically before and after the rename — keyed by `list.id`/`item.id` throughout, no name-based lookup anywhere to break |
| TC25.21 `[added 2026-09-02, pre-execution sync — real bug Developer found/fixed, not anticipated by the original AC]` | Clicking Save/Cancel while the rename input has focus does not incorrectly revert the edit via a blur-before-click race | Open edit mode, type a new name, click "Save" with a single real mouse click (not separately dispatching blur first) — mirrored for "Cancel" after typing a different new name | "Save": rename commits successfully (the click's own `mousedown` doesn't shift focus/fire `blur` before the click's own handler runs, per the `preventDefault()` fix). "Cancel": reverts cleanly to the original name with no double-revert or race artifact — same fix path, opposite outcome |
| TC25.22 | No console/pageerror across all rename flows exercised in one session | Exercise commit, revert (all three paths), collision, empty-name, the blur-vs-click race, and the S28/S20/S23 cross-story paths above in one session | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC25.1 | Inspect a custom, a PO, and a weather-triggered picker row | Rename only on custom row, correct order | order confirmed, PO/weather have no Rename | PASS |
| - | TC25.2 | Click "Rename" | Label swaps for pre-filled input + Save/Cancel, same `<li>` | all confirmed | PASS |
| - | TC25.3 | Rename via Enter | Storage+in-memory name updates, id frozen | confirmed | PASS |
| - | TC25.4 | Rename via "Save" click | Identical to Enter | confirmed | PASS |
| - | TC25.5 | Type new name, press Escape | Reverts, original name shown | confirmed | PASS |
| - | TC25.6 | Type new name, click "Cancel" | Identical to Escape | confirmed | PASS |
| - | TC25.7 | Type new name, click elsewhere (plain blur) | Reverts (opposite of S16) | confirmed | PASS |
| - | TC25.8 | Rename to a name colliding with another list's id | Silent no-op, stays in edit mode with colliding text shown | confirmed | PASS |
| - | TC25.9 | Rename to a case/whitespace variant of its own name | Succeeds, not a self-collision | confirmed | PASS |
| - | TC25.10 | Commit empty/whitespace-only name | No-op, stays in edit mode with invalid content shown | confirmed | PASS |
| - | TC25.11 | Check/ignore/delete 3 promoted items, rename, reload | All 4 kinds of state stay correctly associated by frozen id | confirmed | PASS |
| - | TC25.12 | Rename | Main section heading updates in place, same section node | confirmed | PASS |
| - | TC25.13 | Rename | Picker row label updates in place, same `<li>` node | confirmed | PASS |
| - | TC25.14 | Ignore+delete items, rename without opening either panel | Both panels already show new name | confirmed | PASS |
| - | TC25.15 | Exercise commit/revert/collision/empty paths | 0 dialogs | 0 | PASS |
| - | TC25.16 | Delete (S28) a custom list, then restore it | Rename control unreachable while deleted, reachable after restore | confirmed | PASS |
| - | TC25.17 | Rename, delete whole list (S28), restore it | Renamed name persists, storage byte-identical before/after | confirmed | PASS |
| - | TC25.18 | Rename, run Factory Reset | List vanishes entirely, same as unrenamed | confirmed | PASS |
| - | TC25.19 | Rename, delete a promoted item, run "Restore original items" | Name unaffected, item stays deleted | confirmed | PASS |
| - | TC25.20 `[flipped from N/A, 2026-09-02]` | Rename, then exercise S23's 3 bulk controls against it | All behave identically, keyed by id not name | confirmed | PASS |
| - | TC25.21 `[added pre-execution]` | Real `.click()` on Save and Cancel while input focused | Save actually commits (not silently lost to blur-revert); Cancel reverts cleanly | both confirmed | PASS |
| - | TC25.22 | Exercise all rename flows in one session | 0 console/pageerror | none | PASS |

**Result: 22/22 PASS, zero defects.** Independent script:
`c:\tmp\pw-test\vacking-tests-tester-s25-formal.js` (written independently —
selectors/behavior re-derived directly from current `script.js`, not copied
from Developer's own `vacking-tests-s25.js`, though read for reference;
fixtures deliberately varied — "Beach Getaway"/"Coastal Trip" and
sunscreen/flip-flops/cooler items — for genuinely independent coverage). One
tester-script bug caught and fixed during execution, not a product defect:
TC25.20's first draft used the post-rename display name ("coastal-trip") as
the list id for `listSection`/`itemRow` lookups — the id is frozen at
creation and stays "beach-getaway" regardless of rename, per this story's
own core guarantee; fixed by using the original id throughout. Full raw
output below.

**Overall verdict:** All 22 test cases pass, zero defects. The story's one
real architectural risk (frozen-id design) holds exactly as specified —
independently re-proven via TC25.11's reload round-trip across all 4 kinds
of state. TC25.20 (flipped from N/A now that S23 shipped) and TC25.21 (the
Save/Cancel blur-vs-click race Developer found and fixed) both confirmed
clean via a real `.click()` exercising genuine browser event ordering, not
a synthetic shortcut. Full regression baseline independently re-run: all 10
canonical suites clean — `vacking-tests.js` 25/25, `vacking-tests-s13.js`
12/12, `vacking-tests-s1cr-s21-formal.js` 19/19, `vacking-tests-s16-formal.js`
19/19, `vacking-tests-s17.js` 14/14, `vacking-tests-s18-s20.js` 27/27,
`vacking-tests-tc8.5-fix.js` 6/6,
`vacking-tests-tester-s24-s26-s27-formal.js` 40/40 (1 N/A) [corrected 2026-09-03 from a mislabeled "41/41" - QA finding R10; the sum here already used 40, only the label text was wrong - see test-plans/S24-custom-lists.md for the full reconciliation, incl. the since-landed TC24.13 fix that makes the script's CURRENT total 42/42],
`vacking-tests-tester-s28-s29-formal.js` 31/31 (3 N/A),
`vacking-tests-tester-s23-formal.js` 20/20 — **213/213 total, zero
collateral regression.** No open defects. Ready for `Done`.

## Commands run and output

```
node "c:/tmp/pw-test/vacking-tests-tester-s25-formal.js"

[PASS] TC25.1 - custom-list row order="Rename,Save,Cancel,Delete"; PO row (Milly) Rename=0,Delete=1; weather row (Cold) Rename=0
[PASS] TC25.2 - input pre-filled="Beach Getaway"; Save/Cancel visible=true/true; same <li> node=true
[PASS] TC25.3 - stored={"id":"beach-getaway","name":"Coastal Trip"}; display="Coastal Trip"; section reachable via original id=true
[PASS] TC25.4 - via "Save" click: {"id":"beach-getaway","name":"Coastal Trip"}, display="Coastal Trip"
[PASS] TC25.5 - after Escape: name="Beach Getaway" display="Beach Getaway" backInDisplayMode=true
[PASS] TC25.6 - via "Cancel" click: name="Beach Getaway" display="Beach Getaway"
[PASS] TC25.7 - after plain blur: name="Beach Getaway" display="Beach Getaway" backInDisplayMode=true
[PASS] TC25.8 - collision attempt ("Milly"): unchanged name="Beach Getaway"; stays in edit mode=true; colliding text shown="Milly"
[PASS] TC25.9 - self-collision variant succeeds: name="BEACH GETAWAY" id="beach-getaway"; display="BEACH GETAWAY"
[PASS] TC25.10 - whitespace-only attempt: unchanged name="Beach Getaway"; stays in edit mode=true; invalid content shown="  "
[PASS] TC25.11 - after rename+reload: checked=true, visible=true, name="Coastal Trip"; "flip flops" still ignored=true; "cooler" still deleted=true
[PASS] TC25.12 - section heading updated in place="Coastal Trip"; same section via unchanged id=true
[PASS] TC25.13 - picker label updated in place="Coastal Trip"; same <li> node=true
[PASS] TC25.14 - Ignored panel headings=["Coastal Trip"]; Deleted panel headings=["Coastal Trip"]
[PASS] TC25.15 - dialogs across commit/revert/collision/empty-name=0
[PASS] TC25.16 - wholeRowHiddenAfterDelete=true, inLayout=false; RestoreListControl=true; afterRestore hiddenAgain=false, renameReachable=true
[PASS] TC25.17 - name after list-delete+restore="Coastal Trip"; byte-identical before/after=true
[PASS] TC25.18 - after Factory Reset: customListsKey=null; sectionGone=true; pickerRowGone=true
[PASS] TC25.19 - custom list name unaffected="Coastal Trip"; promoted-then-deleted item stays deleted=true
[PASS] TC25.20 - S23's bulk handlers correctly key by id, unaffected by rename: bulk visibility toggled=true, "Unignore all" un-hid item=true, "Restore all" un-hid item=true
[PASS] TC25.21 - Save-click race: rename actually committed to "Coastal Trip"=true; Cancel-click race: reverted cleanly=true, back in display mode=true
[PASS] TC25.22 - consoleErrors=[] pageErrors=[]

===== TOTAL: 22/22 PASS =====

--- Regression baseline (10 canonical suites, independently re-run) ---
vacking-tests.js:                              25/25
vacking-tests-s13.js:                           12/12
vacking-tests-s1cr-s21-formal.js:               19/19
vacking-tests-s16-formal.js:                    19/19
vacking-tests-s17.js:                           14/14
vacking-tests-s18-s20.js:                       27/27
vacking-tests-tc8.5-fix.js:                      6/6
vacking-tests-tester-s24-s26-s27-formal.js:     40/40 (1 N/A) [corrected 2026-09-03 from a mislabeled "41/41" - QA finding R10; the sum here already used 40, only the label text was wrong - see test-plans/S24-custom-lists.md for the full reconciliation, incl. the since-landed TC24.13 fix that makes the script's CURRENT total 42/42]
vacking-tests-tester-s28-s29-formal.js:         31/31 (3 N/A)
vacking-tests-tester-s23-formal.js:             20/20
TOTAL:                                         213/213, zero failures
```

**Citation-list correction, 2026-09-02 (Tester, found during S22's formal
pass, not silently patched):** this file's own script,
`vacking-tests-tester-s25-formal.js` (22/22, above), was never folded into
the canonical regression-baseline citation list for any *later* story's
full-suite re-run — `test-plans/S15-trip-length-auto-quantity.md`'s own
11-suite/239-total citation (the next one chronologically after this file)
omits it entirely. Same flavor of bookkeeping slip as the earlier
149-vs-160 discrepancy (TEAM_LOG.md) — nothing was ever actually left
unverified, this script simply dropped out of the "what to re-run" list for
one cycle. Re-run directly against the current, post-S15/post-S22
`script.js` during S22's formal pass: still clean, 22/22, zero staleness.
Restored as a canonical citation going forward — see
`test-plans/S22-picker-grouping.md`'s own regression section for the
corrected 12-suite list.

## Commands run and output

(To be filled in at execution time — no build exists yet.)
