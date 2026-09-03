# Test Plan — S34: `loadCustomLists()` must guard against id collisions too

**STATUS: DONE — Tester's independent formal Playwright pass complete,
2026-09-03, 7/7 PASS, zero defects.** Implemented as a per-entry collision
check inside `loadCustomLists()`'s own merge loop, exactly the required
shape. Open product question resolved (main's ruling): a skipped entry's
own stored data is left completely untouched. Full raw output + regression
baseline consolidated in `test-plans/S36-list-delete-confirm.md`'s
Commands section. New
story, 2026-09-03, from QA's first sweep (finding R3). AC drafted directly
in BACKLOG.md; Developer's sanity check landed clean the same day, with one
required implementation-shape finding (per-entry-inside-the-loop, not a
two-pass shape) and one open product question flagged for main/PO (not
blocking this testability check).

**Story:** As a user, I want a custom list's id to never silently collide
with a built-in list's id on reload, so that my custom list can't get
orphaned by (or accidentally orphan) one of the app's own hardcoded lists.

**Acceptance criteria:** see BACKLOG.md S34 row for full verbatim text.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — confirmed directly: `loadCustomLists()`
(lines 304-326) still does an unconditional `LISTS.push(...)` per stored
entry, with no collision check against `LISTS`; `buildCreateListForm`'s own
create-time guard (`LISTS.some(...)`) is confirmed present and untouched,
correctly out of this story's own scope.

**Tooling:** Playwright, same setup as S1-S33.

## Testability review summary (for scrum-master / developer)

### Developer's sanity-check findings — independently re-confirmed, not just cited

- **Required implementation shape: per-entry-inside-the-loop, confirmed as
  load-bearing, not a style preference.** Re-derived the reasoning
  independently before accepting it: a "check-all-entries-then-push-all"
  two-pass shape would check each entry only against the *original*
  `LISTS` (built-ins), never against *other entries in the same stored
  array being loaded this same pass* — so two colliding custom entries
  seeded in the same `packing-custom-lists-v1` array would both pass a
  two-pass check (neither collides with a built-in) and both get pushed,
  silently reproducing the exact duplicate-id bug this story exists to
  fix, just between two custom lists instead of a custom list and a
  built-in one. The required per-entry-inside-the-loop shape (check
  against `LISTS` INCLUDING every already-processed entry from earlier in
  this same loop, then push, then advance) closes this for free. TC34.4
  below is written specifically to prove this distinction empirically, not
  just to cite the reasoning.
- **Confirmed the create-time guard itself needs no change.**
  `buildCreateListForm`'s handler (`LISTS.some(l => l.id === id)`) already
  covers the live-creation path correctly — re-confirmed directly, this
  story is scoped to the reload path only.

### Deliberately left open — a real product question, not guessed at

- **What happens to a *skipped* colliding entry's own stored data?** The
  row itself flags this as a genuine, if narrow, product call (silently
  drop it from storage going forward vs. leave the stored entry in place
  but permanently unloadable while it collides) and recommends the latter
  without deciding it unilaterally. **Not blocking this testability
  review** — TC34.1 below asserts on the behavior that holds either way
  (zero duplicate DOM ids, the colliding entry doesn't render), and TC34.5
  is written with the recommended-but-not-yet-ratified reading (storage
  entry left untouched) explicitly flagged as pending confirmation, same
  handling as S32's open wording item — not asserted as if already
  decided.

### Clear enough to test as-is

- **QA's own exact repro is mechanical and reusable directly:** seed
  `packing-custom-lists-v1` with `[{id:'clothes', name:'Evil Clothes'}]`,
  reload, confirm the collision is caught (not the pre-fix duplicate-DOM-id
  outcome).
- **Non-colliding entries in the same array must still load normally** —
  explicit in the row's own testability ask, directly testable as a
  regression-safety check that the fix isn't scoped so broadly it drops
  everything.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC34.1 | QA's exact repro: a custom entry colliding with a built-in list id | Before load, seed `packing-custom-lists-v1` with `[{"id":"clothes","name":"Evil Clothes"}]`; reload | Exactly 1 `details.packing-list[data-list-id="clothes"]` section (the real 9-item Clothes list); zero duplicate DOM ids anywhere; no "Evil Clothes" section rendered; zero console/pageerror |
| TC34.2 | Non-colliding custom lists in the same stored array are unaffected | Seed `packing-custom-lists-v1` with one colliding entry (`id:'clothes'`) AND one genuinely new, non-colliding entry (`id:'road-trip'`) in the same array; reload | The colliding entry is skipped (per TC34.1); the non-colliding "road-trip" list loads and renders completely normally — confirms the fix doesn't over-broadly drop the whole array |
| TC34.3 | Collision against a weather-triggered or activity list's id, not just an essentials one | Seed `packing-custom-lists-v1` with `[{"id":"rain","name":"Fake Rain"}]`; reload | Same guarantee as TC34.1, applied to a `weatherTriggered` list's id — confirms the check is against the full `LISTS` array, not just the 3 essentials |
| TC34.4 `[proves the required per-entry-inside-the-loop shape, not just cites it]` | Two custom entries in the same stored array that collide with EACH OTHER, not a built-in | Seed `packing-custom-lists-v1` with `[{"id":"road-trip","name":"Road Trip"},{"id":"road-trip","name":"Road Trip Take 2"}]`; reload | The first entry loads and renders normally; the second is skipped (zero duplicate DOM id); confirms the collision check considers already-processed entries from the SAME load pass, not just the original built-in `LISTS` |
| TC34.5 `[resolved 2026-09-03, main's ruling]` | A skipped colliding entry's own stored data is left untouched, not silently dropped | After TC34.1's setup and reload, inspect `packing-custom-lists-v1` directly | The stored entry for the skipped "Evil Clothes" list is still physically present in `packing-custom-lists-v1`, byte-identical to what was seeded — confirms the "leave storage untouched, skip only the in-memory push" reading, per main's ruling |
| TC34.6 | Factory Reset still clears the whole custom-lists key regardless of any skipped/colliding entries | With TC34.1's colliding seed still present, run Factory Reset | `packing-custom-lists-v1` is null/absent after the resulting reload — the collision-skip logic doesn't interact with or block the existing, unrelated Factory Reset teardown |
| TC34.7 | No console/pageerror across all seeding/collision scenarios above in one session | Exercise TC34.1-34.4 in one session | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC34.1-TC34.7 | Pending — not yet implemented; TC34.5 additionally pending the open product-question ruling | | | |

**Overall verdict:** Not yet executed — testability review complete. 6 of 7
test cases have firm, unambiguous expected values. TC34.5 is deliberately
flagged as pending the one open product question this row itself
surfaced (what happens to a skipped entry's own storage) — not guessed at,
written to record whichever answer lands. Developer's required
implementation-shape finding (per-entry-inside-the-loop) is independently
proven by its own dedicated TC (TC34.4), not just cited from the report. No
blockers to implementation starting on the mechanical fix; TC34.5's exact
expected value needs a one-line confirmation once main/PO rules on the
open question.

## Commands run and output

(To be filled in at execution time — no build exists yet.)
