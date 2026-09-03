# Test Plan — S30: Survive a corrupted state/ignored/deleted storage value

**STATUS: DONE — Tester's independent formal Playwright pass complete,
2026-09-03, 8/8 PASS, zero defects.** Implemented via a shared
`parseStoredObject()` helper wired into `loadState`/`loadIgnoredState`/
`loadDeletedState` (this row) and `loadPurgedState` (S31, same commit).
Full raw output + regression baseline consolidated in
`test-plans/S36-list-delete-confirm.md`'s Commands section (all 7 of this
batch share one script/run). New
story, 2026-09-03, from QA's first sweep (finding R1). AC drafted directly
in BACKLOG.md; Developer's sanity check landed clean the same day (narrowed
scope to exactly 4 vulnerable loaders, confirmed the other 5 already safe,
adopted a single shared `parseStoredObject()` helper covering both this
story and S31). Reviewed against that locked row directly.

**Story:** As a user, I want the app to survive a corrupted
`packing-ignored-items-v1`/`packing-deleted-items-v1`/`packing-state-v1`
value instead of blanking the whole page, so that a bad stored value
doesn't lock me out of my own packing lists.

**Acceptance criteria:** see BACKLOG.md S30 row for full verbatim text; key
clauses quoted inline below.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — independently confirmed directly
against the actual on-disk `script.js`: `loadState()` (line 387),
`loadIgnoredState()` (line 646), `loadDeletedState()` (line 697) all still
have the unguarded `return raw ? JSON.parse(raw) : {}` pattern; no
`parseStoredObject` function exists anywhere in the file yet.

**Tooling:** Playwright, same setup as S1-S29. No network mocking needed —
pure DOM/storage interaction.

## Testability review summary (for scrum-master / developer)

### Developer's sanity-check findings — independently re-confirmed, not just cited

- **Exactly 4 loaders are vulnerable, not 5, not 9.** Independently
  re-audited all 9 localStorage loaders in `script.js`: `loadState`,
  `loadIgnoredState`, `loadDeletedState` (this row), `loadPurgedState` (S31)
  all share the bare `return raw ? JSON.parse(raw) : {}` pattern with no
  shape check on the parsed value. `loadCustomLists`, `loadPermanentItems`,
  `loadVisibleListIds`, `loadDeletedListIds`, `loadListDeleteSweptItems`
  each already guard with their own `Array.isArray`/`typeof` check —
  confirmed directly, not assumed from the row's own claim. **Required
  regression coverage, not just the fix's own TCs:** each of these 5
  already-safe loaders needs its own TC confirming the shared
  `parseStoredObject()` helper (once built) is NOT accidentally wired into
  any of them in a way that changes their existing array-shaped fallback —
  a real risk since "make every loader use the new helper" is exactly the
  kind of over-eager refactor this review should catch if it happens.
- **Crash chain confirmed at the real line numbers.** `buildGlobalControls()`
  (line 3080, per the row) is the actual throw site — traced its call
  path directly: `buildGlobalControls()` → `isScopeFullyChecked()` →
  `isRowHidden()` → `isIgnored()`/`isDeleted()`, the first read of the
  corrupted `null` value. `buildToolsPanel()` (line 3077) runs and
  successfully appends into `<header>` *before* this throw — confirmed by
  reading `init()`'s own call order, not assumed from the row's "Tools
  stays reachable" claim.

### Clear enough to test as-is

- **Fix shape: one shared `parseStoredObject(raw)` helper**, returning `{}`
  for `null`, an array, a number, a string, or anything else JSON-valid-
  but-wrong-shaped, called from all 4 vulnerable loaders. Explicit,
  directly testable per-key.
- **Repro is exact and mechanical:** `localStorage.setItem(key, "null")`
  then reload, per key. Same technique QA's own adversarial script already
  used (scenarios A1/A2/A3) — re-derived independently here, not copied.
- **Zero page-blank guarantee:** after the fix, all 11 `details.packing-list`
  sections must render normally on a reload with any one of the 3 keys
  corrupted this way.

### One thing this review adds beyond the row's own text — a stronger, more precise assertion

- **The row's own AC only requires "falls back to `{}`."** A weaker
  implementation could technically satisfy that by swallowing the
  exception with a `try`/`catch` around the *read site* instead of fixing
  the *loader*, which would still leave `ignoredState`/`deletedState`/
  `state` as `null` in memory and defer the same crash to the next
  read that isn't wrapped. TC30.1-30.3 below assert on the loaded value's
  actual shape (an object, not `null`) directly via a fresh page evaluate,
  not just "the page didn't crash this one time" — the stronger, correct
  reading, confirmed against the row's own "loader must validate" wording
  rather than a symptom-only check that could pass either way.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC30.1 | `packing-state-v1 = "null"` recovers cleanly | Before load, `localStorage.setItem('packing-state-v1', 'null')`; reload | Zero console/pageerror; all 11 `details.packing-list` sections render normally; a fresh in-page read confirms the loaded state is a plain object (e.g. `{}`), not `null` |
| TC30.2 | `packing-ignored-items-v1 = "null"` recovers cleanly | Same, for the ignored-items key | Same guarantees as TC30.1, applied to this key |
| TC30.3 | `packing-deleted-items-v1 = "null"` recovers cleanly | Same, for the deleted-items key | Same guarantees as TC30.1, applied to this key |
| TC30.4 | Corrupted value as an array (not just literal `null`) also recovers | `localStorage.setItem('packing-state-v1', '[1,2,3]')`; reload | Same guarantees as TC30.1 — an array is JSON-valid but the wrong shape, must also fall back to `{}`, not just the literal `null` case |
| TC30.5 | Corrupted value as a bare number/string also recovers | `localStorage.setItem('packing-ignored-items-v1', '42')`, reload; separately `'"oops"'`, reload | Both cases: zero console/pageerror, all sections render, loaded value is a plain object |
| TC30.6 | A *valid* stored value for all 3 keys is completely unaffected by the new guard | Check an item, ignore a different item, delete a third item (writing valid entries into all 3 keys), reload | All 3 pieces of state survive the reload exactly as before — the new shape-check is provably a no-op for already-correct data, not just "probably fine" |
| TC30.7 | The 5 already-safe loaders are not accidentally affected by the new shared helper | Seed `packing-visible-lists-v1`, `packing-deleted-lists-v1`, `packing-list-delete-swept-items-v1` each with a corrupted non-array value (e.g. `"null"`); separately seed `packing-custom-lists-v1`/`packing-permanent-items-v1` the same way; reload each case | Each of these 5 keys' own already-existing fallback behavior (documented in their own stories' test plans) is completely unchanged — confirms `parseStoredObject()` was wired into exactly the 4 intended loaders, not accidentally into any of these 5 |
| TC30.8 | No console/pageerror across every scenario above exercised in one session | Exercise TC30.1-30.6's setups in one session | None |

## Results (executed 2026-09-03)

| AC # | Test Case | Expected | Actual | Pass/Fail |
|------|-----------|----------|--------|-----------|
| - | TC30.1 | `packing-state-v1="null"`: 11 sections, 0 new errors | confirmed | PASS |
| - | TC30.2 | Same for `packing-ignored-items-v1` | confirmed | PASS |
| - | TC30.3 | Same for `packing-deleted-items-v1` | confirmed | PASS |
| - | TC30.4 | Array value (`"[1,2,3]"`) also recovers | confirmed | PASS |
| - | TC30.5 | Bare number/string also recover | confirmed | PASS |
| - | TC30.6 | Valid state/ignored/deleted values survive reload unaffected | confirmed | PASS |
| - | TC30.7 | 5 already-safe loaders unaffected by the shared helper | confirmed | PASS |
| - | TC30.8 | 0 console/pageerror across all scenarios | none | PASS |

**Result: 8/8 PASS, zero defects.** Independent script:
`c:\tmp\pw-test\vacking-tests-tester-s30-s36-formal.js` (written
independently — selectors/values re-derived directly from `script.js`'s
`parseStoredObject()`, Developer's own `vacking-tests-s30-s36.js` read for
reference only). Confirms the loader substitutes `{}` in memory for every
corrupted shape tested (null, array, number, string) without ever
rewriting the corrupted value in storage, and that the 5 already-safe
loaders are genuinely untouched by the new shared helper. Ready for `Done`.
Full raw output + regression baseline in
`test-plans/S36-list-delete-confirm.md`'s Commands section.

## Commands run and output

See `test-plans/S36-list-delete-confirm.md`'s Commands section (all 7
stories in this batch share one script/run).
