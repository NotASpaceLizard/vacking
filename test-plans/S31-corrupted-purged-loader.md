# Test Plan — S31: Survive a corrupted purged-items storage value

**STATUS: DONE — Tester's independent formal Playwright pass complete,
2026-09-03, 7/7 PASS, zero defects.** Resolved in the same commit as S30
via the shared `parseStoredObject()` helper. Full raw output + regression
baseline consolidated in `test-plans/S36-list-delete-confirm.md`'s Commands
section. New
story, 2026-09-03, from QA's first sweep (finding R2). Deliberately kept as
its own story from S30 per the PO's explicit "queue all 7 findings"
instruction, even though the two share a root cause and a fix — see S30's
own test plan for the shared `parseStoredObject()` helper detail, not
duplicated here.

**Story:** As a user, I want the app to survive a corrupted
`packing-purged-items-v1` value instead of silently breaking Delete/
Restore/Ignore for the rest of my session, so that a bad stored value
doesn't quietly stop working without ever telling me.

**Acceptance criteria:** see BACKLOG.md S31 row for full verbatim text.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — confirmed directly: `loadPurgedState()`
(line 821) still has the unguarded pattern; `isPurged()` (line 840) is
still reached only from `refreshDeletedPanel()`, with nothing upstream
validating the loaded shape.

**Tooling:** Playwright, same setup as S1-S30. No network mocking needed.

## Testability review summary (for scrum-master / developer)

### Developer's sanity-check findings — independently re-confirmed, not just cited

- **Confirmed resolved for free by S30's shared helper, not just claimed.**
  Traced the call chain directly: once `parseStoredObject()` exists and is
  called from `loadPurgedState()` too, this story needs zero separate
  implementation. This test plan still exists and still gets its own
  formal pass (per the PO's "queue all 7 as stories" instruction), but the
  *fix* itself should land in the same commit as S30 — confirmed as the
  right expectation to test against, not a shortcut to skip testing.
- **The symptom is genuinely different from S30's, confirmed by tracing
  render order, not assumed:** `refreshDeletedPanel()` (which is the only
  caller of `isPurged()`) is never called during the initial page-load
  render sequence — it's wired to fire only after a mutating action (Delete,
  Restore, Ignore, Unignore, list-delete, list-restore, rename, trip-length
  change). This means a corrupted purge key does NOT blank the page the way
  S30's three keys do; the crash only fires on the *first* action that
  reaches `refreshDeletedPanel()`, and then on every single one after that
  for the rest of the session.

### Clear enough to test as-is

- **Repro:** `packing-purged-items-v1 = "null"`, then any action that ends
  with `refreshDeletedPanel()` — Delete is the simplest, most direct one.
- **The "confusing part" the row calls out is itself testable, not just
  narrative color:** the underlying data mutation (e.g. the deleted flag
  actually getting set) happens *before* the throwing call, so a naive test
  that only checks "did the visible row disappear" would incorrectly read
  this as working — TC31.2 below is written specifically to catch the
  exception itself (console/pageerror), not just the visible symptom.
- **Regression against S29's own valid-value behavior** is explicit in the
  row's own testability ask — directly testable by re-running a purge/
  restore round-trip with an intact (non-corrupted) key.

### One thing this review adds — a broader repro than the row's own single example

- **The row names "Delete" as the example trigger, but the AC's own text
  lists 8 different action types that all end with `refreshDeletedPanel()`.**
  Testing only Delete would leave 7 other trigger paths unverified against
  the same fix. TC31.3 below exercises a second, structurally different
  trigger (Ignore, which reaches `refreshDeletedPanel()` via a different
  call path than Delete does) specifically so the fix's correctness isn't
  being inferred from a single lucky case.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC31.1 | Corrupted purge key doesn't blank the page on load (contrast with S30) | `localStorage.setItem('packing-purged-items-v1', 'null')`; reload | Zero console/pageerror on load itself; all 11 list sections render normally — confirms this key's corruption is genuinely inert until a mutating action, unlike S30's three keys |
| TC31.2 | First action reaching `refreshDeletedPanel()` throws today, must not after the fix | With the purge key still corrupted, click "Delete" on an ordinary item | Zero console/pageerror; the item's own deleted flag is set and its row is hidden (the mutation itself, confirmed via direct storage read, not just the visible symptom) |
| TC31.3 | A second, structurally different trigger path is also covered, not just Delete | With the purge key still corrupted (fresh case), click "Ignore" on an item instead of Delete | Zero console/pageerror; the item's own ignored flag is set and its row is hidden |
| TC31.4 | The bug's own described symptom (works then silently throws underneath) is gone, not just less visible | With the purge key corrupted, perform 3 different mutating actions in sequence (Delete, then Restore on it, then Ignore a different item) | Zero console/pageerror across all 3 — not just the first one; each action's own underlying data mutation is also independently confirmed correct |
| TC31.5 | Regression: a *valid* purge key is completely unchanged by the new guard | Delete, purge, and then "Restore original items" on a PO item (S29's own already-proven round-trip) with an intact purge key | Identical result to S29's own already-passing TC29.6 — the new shape-check is a no-op for already-correct data |
| TC31.6 | The shared `parseStoredObject()` helper (built for S30) is actually exercised here too, not just assumed covered | Confirm directly (via a fresh page evaluate reading the loaded value's shape after a corrupted-then-fixed load) that `loadPurgedState()`'s own return value is a plain object | A plain object (e.g. `{}`), not `null` — same assertion style as S30's TC30.1-30.3, applied to this story's own loader |
| TC31.7 | No console/pageerror across every scenario above in one session | Exercise TC31.1-31.5's setups in one session | None |

## Results (executed 2026-09-03)

| AC # | Test Case | Expected | Actual | Pass/Fail |
|------|-----------|----------|--------|-----------|
| - | TC31.1 | Corrupted purge key doesn't blank page on load | 11 sections, 0 errors | PASS |
| - | TC31.2 | Delete on an item with corrupted purge key | 0 errors, mutation confirmed | PASS |
| - | TC31.3 | Ignore (2nd trigger path) with corrupted purge key | 0 errors, mutation confirmed | PASS |
| - | TC31.4 | 3 sequential mutating actions | 0 errors across all | PASS |
| - | TC31.5 | Valid purge key round-trip unaffected (S29 regression) | confirmed | PASS |
| - | TC31.6 | Shared `parseStoredObject()` genuinely exercised here | confirmed | PASS |
| - | TC31.7 | 0 console/pageerror | none | PASS |

**Result: 7/7 PASS, zero defects.** Independent script (same file as S30):
`c:\tmp\pw-test\vacking-tests-tester-s30-s36-formal.js`. Confirms the fix
resolves for free in the same commit as S30, via a second, structurally
different trigger (Ignore) not just Delete, and confirms S29's own
already-proven purge round-trip is completely unaffected by the new
shape-guard. Ready for `Done`. Full raw output + regression baseline in
`test-plans/S36-list-delete-confirm.md`'s Commands section.

## Commands run and output

See `test-plans/S36-list-delete-confirm.md`'s Commands section.
