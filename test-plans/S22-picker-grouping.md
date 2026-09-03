# Test Plan — S22: Group the "Show/hide lists" picker by category

**STATUS: DONE — Tester's independent formal Playwright pass complete,
2026-09-02.** Sprint 16. AC drafted directly by scrum-master, 2026-09-02,
PO's explicit go-ahead relayed by main. Developer's sanity check landed
clean the same day (two confirmations, one required implementation-shape
finding) — reviewed against that locked row directly. Implemented and
self-verified by Developer (18/18, `c:\tmp\pw-test\vacking-tests-s22.js`).
Tester's own independent formal pass (below) re-confirms all 18 TCs clean —
zero defects.

**Story:** As a user, I want the "Show/hide lists" picker to stay easy to
scan even with many lists, so that adding activity/weather lists doesn't
make the picker unwieldy.

**Acceptance criteria:** see BACKLOG.md S22 row (2026-09-02) for full
verbatim text; key clauses quoted inline below.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — independently confirmed directly
against the actual on-disk `script.js`: zero `category` field on any `LISTS`
entry; `buildListPickerOptions()` still returns one flat `<ul>` today.

**Tooling:** Playwright, same setup as S1-S25. No network mocking needed —
pure DOM/storage interaction.

## Testability review summary (for scrum-master / developer)

### Developer's sanity-check findings — independently re-confirmed, not just cited

- **(a) `buildListPickerOptions()` is the only picker-structure builder,
  called exactly once.** Confirmed directly: called once, from
  `buildToolsPanel()` (`var listPickerUl = buildListPickerOptions();`).
  `buildListPickerOption()` (the per-row builder, unaffected by this story)
  is called from exactly two places — the initial `forEach` inside
  `buildListPickerOptions()`, and `buildCreateListForm`'s submit handler.
  Restructuring confined to `buildListPickerOptions()` alone is safe.
- **(b) Required implementation shape: `buildListPickerOptions()` returns a
  container of `<h3>`+`<ul>` pairs, not one flat `<ul>`; a new
  `getOrCreateCustomListsGroupUl()` helper is the only new logic needed.**
  Confirmed the current flat-`<ul>` pass-through
  (`listsSection.appendChild(listPickerUl); listsSection.appendChild(
  buildCreateListForm(listPickerUl));`) this restructuring replaces.
  `buildListPickerOption`'s own internals (checkbox/Rename/Delete wiring,
  `visibilityCheckboxesByListId`/`listPickerRowsByListId` population) are
  untouched by this story — confirmed by design, not just assumed; TC22.8
  below re-proves this behaviorally.

### Clear enough to test as-is

- **Four categories, fixed order** (Trip essentials, Activities, Weather,
  Custom lists), each with its own `<h3>` + `<ul class="list-picker-options">`
  (existing class kept so existing row CSS keeps applying with no new
  rules), order within a group unchanged from each list's existing relative
  order. Explicit, directly testable via DOM inspection — and happens to
  align with `LISTS`' own existing contiguous array ordering (essentials,
  then all 5 activities, then all 3 weather lists already sit in exactly
  that block order today), so grouping doesn't even require a re-sort to
  reproduce visually, just partitioning.
- **Categorization mechanism** (`list.custom ? 'custom' : list.weatherTriggered
  ? 'weather' : list.category`, with a new hardcoded `category` field only on
  the 8 non-weather static lists). Explicit, directly testable by creating a
  custom list and confirming it lands in "Custom lists" regardless of any
  other property, and confirming weather lists land in "Weather" via their
  existing `weatherTriggered` flag, no redundant field needed there.
- **"Custom lists" hidden entirely (no heading, no empty `<ul>`) when zero
  custom lists exist; built lazily on first creation; appends to the
  existing group on subsequent creations.** Explicit, directly testable as
  a DOM-absence check (not just a `hidden` attribute), then a build-once
  check.
- **Regression guarantees (1)-(3), (5)-(6)** — S23's global bulk control
  blind to grouping, `visibilityCheckboxesByListId`/`listPickerRowsByListId`
  population unaffected, S24's create-list form position (now after the
  last category), Factory Reset needing no new logic, no new
  collapse/disclosure state. All explicit, all directly testable as
  regression confirmations against already-shipped mechanics.
- **No new colors.** Explicit, directly testable via computed-style checks
  against S13's approved palette, same technique as TC13.11.

### One real, easy-to-miss distinction the AC's regression guarantee (4) already resolves — given its own dedicated TC, not left implicit

- **"Custom lists" group empty-state is about whether any custom list has
  *ever been created*, not about whether all currently-existing ones happen
  to be individually hidden right now.** Regression guarantee (4) states a
  list-deleted (S28) list's row stays in its category's `<ul>`, just
  individually `hidden` — and explicitly limits the "can legitimately be
  empty" rule to the Custom-lists group's own zero-ever-created case, not to
  "all current members happen to be hidden." Concretely: create one custom
  list, then immediately list-delete it (S28) — the "Custom lists" heading
  and `<ul>` must both **stay in the DOM** (with that one row hidden inside
  it), not disappear as if the group were empty. This is genuinely easy to
  get wrong if "hide the group when empty" is implemented as a live
  "0 currently-visible rows" check instead of "0 rows ever built" — TC22.11
  below is written specifically to catch that wrong implementation, not
  just to confirm the AC's own stated intent.

### Proactive test-staleness heads-up, not a defect

- **S22 will restructure the DOM one level deeper than several already-shipped
  formal-pass scripts assume.** Concretely: `vacking-tests-tester-s23-formal.js`'s
  TC23.1 asserts `Array.from(subsection.children)` shows
  `UL.list-picker-options` as a **direct child** of the "Show/hide lists"
  `.tools-subsection` (positioned after the bulk button) — under grouping,
  that `<ul>` becomes nested one level deeper inside the new grouping
  container, so a direct-children scan would no longer find it there.
  Every selector built on the `.list-picker-options` *class* alone (the vast
  majority — `pickerRow`, `pickerCheckbox`, `pickerDeleteBtn`, `renameBtn`,
  etc., used throughout the S23/S24/S25/S28 formal-pass scripts) is
  unaffected, since Playwright's class selector matches globally across
  however many `<ul class="list-picker-options">` elements now exist, not
  assuming exactly one. Only the small number of assertions that specifically
  walk `.tools-subsection`'s own **direct children** (TC23.1's own check;
  `document.querySelector('.list-picker-options')` picking the *first* match
  is harmless here since `.closest('.tools-subsection')` still resolves
  correctly either way) need updating. Flagging now so whoever runs S22's own
  formal pass expects it and fixes the one real spot, not surprised mid-run.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC22.1 | Four categories exist in fixed order, each with a correctly-nested `<h3>` + own `<ul>` | Open Tools, expand "Show/hide lists," create one custom list first (so all 4 groups exist) | Group order: Trip essentials, Activities, Weather, Custom lists; each has a `<h3>` heading (nested under the sub-section's `<h2>`, no level skip) immediately followed by its own `<ul class="list-picker-options">` |
| TC22.2 | "Trip essentials" contains exactly Clothes/Toiletries/Electronics, existing order | Inspect the "Trip essentials" group | Exactly those 3 lists, in that relative order, no others |
| TC22.3 | "Activities" contains exactly Hiking/Beach/Milly/Running/Skiing, existing order | Inspect the "Activities" group | Exactly those 5 lists, in that relative order, no others |
| TC22.4 | "Weather" contains exactly Rain/Cold/Snow, derived from `weatherTriggered`, not a separate field | Inspect the "Weather" group | Exactly those 3 lists, in that relative order; confirmed derived (no redundant `category` field needed on weather-triggered entries) |
| TC22.5 | "Custom lists" entirely absent (no heading, no empty `<ul>`) when zero custom lists exist | Fresh load, no custom lists ever created | Only 3 category groups exist in the DOM; zero elements match a "Custom lists" heading or an associated `<ul>` |
| TC22.6 | "Custom lists" group built lazily on first creation, appended last | Create the first custom list | A new "Custom lists" `<h3>`+`<ul>` pair appears, positioned after "Weather," containing exactly that one list |
| TC22.7 | Second+ custom list creation appends to the existing group, no duplicate heading | Create a second custom list | Exactly one "Custom lists" heading still exists (not two); its `<ul>` now contains both lists, second appended after the first |
| TC22.8 | Zero change to `buildListPickerOption` itself — per-row mechanics work identically under grouping (regression) | For a grouped custom-list row: toggle its visibility checkbox, click "Rename," commit a new name, click "Delete," then "Restore list" | All behave identically to their already-proven un-grouped equivalents (S23/S24/S25/S28) — visibility toggle persists, rename commits, delete/restore hide-and-reveal in place |
| TC22.9 | S23's global bulk visibility control unaffected by grouping | From a mixed cross-category state, click the "Select all"/"Deselect all" bulk button | Every list across all categories (including any custom ones) forced to the same end state in one action, exactly as before grouping — computation blind to which group a list is in |
| TC22.10 | List-deleting (S28) every list in a hardcoded category does NOT hide that category's own heading | List-delete every list in "Activities" (all 5) | The "Activities" `<h3>` and `<ul>` both remain in the DOM (each row individually hidden inside it) — only "Custom lists" can ever legitimately vanish, and only per TC22.5's zero-ever-created rule, not this one |
| TC22.11 `[distinguishes "never created" from "currently hidden" — see testability review]` | "Custom lists" group persists once built, even if its only member is currently list-deleted | Create one custom list, then immediately list-delete it (S28) | The "Custom lists" `<h3>` and `<ul>` both **stay in the DOM** — the group does NOT revert to the "entirely absent" state TC22.5 describes, since a custom list has been created at least once; the row itself stays present inside the `<ul>`, just individually hidden |
| TC22.12 | "Create list" form position — sibling after the full grouped structure, not nested in any single group's `<ul>` | Inspect the "Show/hide lists" sub-section's DOM order with all 4 groups present | The create-list `<input>`+button form is a sibling after the last category group (Custom lists), not a child of any individual group's `<ul>` |
| TC22.13 | Factory Reset needs no special-casing — full reload rebuilds the picker fresh, correctly re-omitting an empty "Custom lists" group | Create a custom list, run Factory Reset | After the resulting reload: only 3 category groups exist again (Custom lists entirely absent, per TC22.5's rule, since none survive the reset) |
| TC22.14 | No new `window.confirm()`/collapse state introduced by grouping itself | Open/inspect the grouped picker, create/delete/restore a custom list | Zero dialog events attributable to grouping itself (S28's own delete/restore already has none, S24's create already has none — confirms grouping adds nothing new); no new `<details>` element wraps any category |
| TC22.15 | No new colors — every element stays within S13's approved palette | Inspect computed color/background/border of a `<h3>` category heading and a grouped row | All values within the existing 6-hex palette (or transparent/hover-overlay), same check as TC13.11 |
| TC22.16 | Regression: S24's create-list collision/empty-name handling unaffected by grouping | Attempt to create a list with a colliding name (e.g. "Clothes") and an empty/whitespace name, under the new grouped picker | Both remain silent no-ops, identical to S24's own already-proven behavior |
| TC22.17 | Regression: S25's Rename control still appears only on custom-list rows under the new grouped structure | Inspect a PO row, an activity row, a weather row, and a custom row, each within its own group | Rename present only on the custom row's group entry, absent from every other group's rows |
| TC22.18 | No console/pageerror across all grouping-related interactions in one session | Exercise create/delete/restore/rename/bulk-toggle across multiple categories in one session | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC22.1 | 4 categories, fixed order, each own h3+ul | order+structure correct | confirmed | PASS |
| - | TC22.2 | "Trip essentials" contents | Clothes/Toiletries/Electronics, in order | confirmed | PASS |
| - | TC22.3 | "Activities" contents | Hiking/Beach/Milly/Running/Skiing, in order | confirmed | PASS |
| - | TC22.4 | "Weather" contents, derived not a field | Rain/Cold/Snow, in order | confirmed | PASS |
| - | TC22.5 | Zero custom lists ever created | "Custom lists" entirely absent | confirmed | PASS |
| - | TC22.6 | Create first custom list | Group built lazily, appended last | confirmed | PASS |
| - | TC22.7 | Create second custom list | Appends to same group, one heading | confirmed | PASS |
| - | TC22.8 | Toggle/rename/delete/restore a grouped custom row | Identical to un-grouped equivalents | confirmed | PASS |
| - | TC22.9 | S23 bulk button from a mixed cross-category state | Forces every list, all categories, uniformly | confirmed | PASS |
| - | TC22.10 | List-delete every list in a category (Weather, varied from AC's Activities example) | Category heading/ul stay in DOM | confirmed | PASS |
| - | TC22.11 | Create + list-delete a custom list | "Custom lists" group stays in DOM, not reverted to absent | confirmed | PASS |
| - | TC22.12 | Create-list form position | Sibling after full grouped structure | confirmed | PASS |
| - | TC22.13 | Factory Reset with custom lists present | Only 3 groups after reload, Custom lists absent | confirmed | PASS |
| - | TC22.14 | Create/delete/restore a custom list | 0 dialogs, no new `<details>` wrapper | confirmed | PASS |
| - | TC22.15 | Computed colors on heading/row/action button | All within approved palette | confirmed | PASS |
| - | TC22.16 | Collision ("Milly") + empty/whitespace create attempts | Both silent no-ops, same as S24 | confirmed | PASS |
| - | TC22.17 | Rename control across essentials/activity/weather/custom rows | Present only on custom row | confirmed | PASS |
| - | TC22.18 | Exercise create/delete/restore/rename/bulk-toggle in one session | 0 console/pageerror | none | PASS |

**Result: 18/18 PASS, zero defects.** Independent script:
`c:\tmp\pw-test\vacking-tests-tester-s22-formal.js` (written independently —
selectors/behavior re-derived directly from the current `script.js`
(`listCategory`, `PICKER_CATEGORIES`, `getOrCreateCustomListsGroupUl`,
`buildListPickerOptions`, `buildListPickerOption`, `buildCreateListForm`),
not copied from Developer's own `vacking-tests-s22.js` self-verification
script, though read for selector reference. Fixtures/technique deliberately
varied for genuinely independent coverage: different custom-list names
throughout; TC22.10 exercises the "Weather" category (Rain/Cold/Snow, a
*derived* category) instead of the AC's own literal "Activities" example, a
case the AC's text doesn't itself walk through; TC22.9 uses two custom
lists instead of one; TC22.16's collision probe targets "Milly" (an
activity list) instead of "Clothes"; group-membership lookups use
Playwright's own `xpath=following-sibling::ul[1]` traversal rather than a
`page.evaluate()` DOM walk. Zero test-script bugs hit during execution —
clean on the first run.

**Overall verdict:** All 18 test cases pass, zero defects — independently
re-confirms Developer's own 18/18 self-verification rather than taking it
on trust. Both testability-review-flagged items hold exactly as specified:
the four fixed categories partition `LISTS` correctly with weather/custom
lists genuinely deriving their category from existing flags (confirmed
directly against `listCategory()` — the `weatherTriggered` branch returns
before ever consulting `list.category`, so no redundant field exists on
Rain/Cold/Snow), and the one easy-to-get-wrong distinction (TC22.11 —
"never created" vs. "currently all hidden") is independently re-proven, not
just cited. The proactively-flagged test-staleness item (S22's grouping
restructure nesting the picker's `<ul>` one level deeper, breaking exactly
one direct-children DOM-scan assertion each in
`vacking-tests-tester-s23-formal.js`'s TC23.1 and
`vacking-tests-tester-s24-s26-s27-formal.js`'s TC24.1) was already found and
fixed during this session's earlier S15 formal pass (see
`test-plans/S15-trip-length-auto-quantity.md`'s own entry) — independently
re-confirmed clean here as part of the regression re-run below, not
re-broken.

**Regression-baseline gap found and closed, not silently patched:** while
assembling the full regression re-run, confirmed that
`vacking-tests-tester-s25-formal.js` (S25's own canonical Tester formal-pass
script, 22/22) was never folded into the canonical-suite citation list after
S25 closed — `test-plans/S15-trip-length-auto-quantity.md`'s own 11-suite,
239/239 citation (the most recent one on record) omits it entirely,
apparently substituting S15's own new script into that slot instead of
adding it alongside. This is the same *flavor* of citation-bookkeeping slip
as the earlier 149-vs-160 discrepancy (see TEAM_LOG.md) — nothing was ever
actually broken or unverified, S25's script simply dropped out of the
"what do I re-run" list for one cycle. Re-ran it directly against the
current, post-S15/post-S22 `script.js`: still clean, 22/22, no staleness
from either story. Folded back in below as the 12th canonical suite,
alongside this story's own new script as the 13th going forward.

Full regression baseline, independently re-run, all 12 pre-existing
canonical suites clean (S22's own new script, run separately above, is the
main event of this pass, not part of "regression"):

```
vacking-tests.js:                              25/25
vacking-tests-s13.js:                          12/12
vacking-tests-s1cr-s21-formal.js:              19/19
vacking-tests-s16-formal.js:                   19/19
vacking-tests-s17.js:                          14/14
vacking-tests-s18-s20.js:                      27/27
vacking-tests-tc8.5-fix.js:                     6/6
vacking-tests-tester-s24-s26-s27-formal.js:    40/40 (1 N/A)
vacking-tests-tester-s28-s29-formal.js:        31/31 (3 N/A)
vacking-tests-tester-s23-formal.js:            20/20
vacking-tests-tester-s15-formal.js:            26/26
vacking-tests-tester-s25-formal.js:            22/22  <- restored citation (see gap note above)
TOTAL:                                        261/261 executable, zero failures
```

Adding this story's own new citation (`vacking-tests-tester-s22-formal.js`,
18/18) for a grand combined total this session: **279/279 executable, zero
failures, zero collateral regression.** No open defects. Ready for `Done`.

## Commands run and output

```
node "c:/tmp/pw-test/vacking-tests-tester-s22-formal.js"

[PASS] TC22.1 - group heading order: ["Trip essentials","Activities","Weather","Custom lists"]; every heading immediately followed by its own <ul class="list-picker-options">: true
[PASS] TC22.2 - "Trip essentials" members: ["Clothes","Toiletries","Electronics"]
[PASS] TC22.3 - "Activities" members: ["Hiking","Beach","Milly","Running","Skiing"]
[PASS] TC22.4 - "Weather" members: ["Rain","Cold","Snow"]; derivation confirmed directly against script.js's listCategory()
[PASS] TC22.5 - category count with zero custom lists ever created: 3; "Custom lists" heading count: 0
[PASS] TC22.6 - "Custom lists" appears last after the first creation: full order=["Trip essentials","Activities","Weather","Custom lists"]; contains exactly the one new list: ["Backpacking Loop"]
[PASS] TC22.7 - "Custom lists" heading count after a 2nd creation: 1 (not 2); its <ul> now holds both: ["Backpacking Loop","Coastal Weekend"]
[PASS] TC22.8 - visibility toggle off=true/on=true; rename commits (group now shows ["Canyon Loop"]); delete hides row (true); restore un-hides it (true)
[PASS] TC22.9 - allChecked=true, total checkboxes counted=13 (11 static/weather + 2 custom)
[PASS] TC22.10 - "Weather" heading still present after list-deleting every member (Rain/Cold/Snow): true; its own <ul> still exists: true; all 3 rows remain, individually hidden: true
[PASS] TC22.11 - "Custom lists" heading stays in the DOM (count=1) though its only member is now list-deleted; row still present=["Solo Camping"]; individually hidden=true
[PASS] TC22.12 - sub-section child order: ["H2","BUTTON.bulk-action-btn","DIV.list-picker-groups","FORM.create-list-form"]; form nested inside some group's own <ul>: false
[PASS] TC22.13 - after Factory Reset + reload: groups=["Trip essentials","Activities","Weather"] (Custom lists absent again)
[PASS] TC22.14 - dialog events: 0; no new <details> wraps any category heading beyond the pre-existing Tools dropdown: true
[PASS] TC22.15 - computed color/background/border across a category heading, a PO row, and a custom row's own action button: all within approved palette, unapproved=[]
[PASS] TC22.16 - collision attempt ("Milly") result: null (silent no-op); empty/whitespace attempt result: null
[PASS] TC22.17 - Rename present only on the custom row: essentials=0, activity=0, weather=0 (all expect 0); custom=1
[PASS] TC22.18 - console/pageerror events across all S22 scenarios in this run: [] (expect none)

===== TOTAL: 18/18 PASS =====

--- Regression baseline (12 canonical suites, independently re-run) ---
vacking-tests.js:                              25/25
vacking-tests-s13.js:                          12/12
vacking-tests-s1cr-s21-formal.js:              19/19
vacking-tests-s16-formal.js:                   19/19
vacking-tests-s17.js:                          14/14
vacking-tests-s18-s20.js:                      27/27
vacking-tests-tc8.5-fix.js:                     6/6
vacking-tests-tester-s24-s26-s27-formal.js:    40/40 (1 N/A) [corrected 2026-09-03, QA finding R10 - this line had reverted to a mislabeled "41/41" despite the pre-sum breakdown above already correctly using 40; TC24.13 has since been fixed too, making the script's CURRENT total 42/42 (0 N/A) - see test-plans/S24-custom-lists.md]
vacking-tests-tester-s28-s29-formal.js:        31/31 (3 N/A)
vacking-tests-tester-s23-formal.js:            20/20
vacking-tests-tester-s15-formal.js:            26/26
vacking-tests-tester-s25-formal.js:            22/22

TOTAL: 261/261 executable, zero failures.
Combined with this story's own 18/18: 279/279, zero collateral regression.
```
