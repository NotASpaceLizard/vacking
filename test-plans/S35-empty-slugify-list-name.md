# Test Plan — S35: An unusable (all-symbol) list name must give a visible error

**STATUS: DONE — Tester's independent formal Playwright pass complete,
2026-09-03, 6/6 PASS, zero defects.** Implemented via a `showToast()` call
right after `slugify()` at both call sites (creation, rename), rejecting
the first empty-after-slugify attempt outright, not just a later colliding
one. Full raw output + regression baseline consolidated in
`test-plans/S36-list-delete-confirm.md`'s Commands section. New
story, 2026-09-03, from QA's first sweep (finding R5). QA itself flagged
this finding as "manual code trace — not yet re-verified live," explicitly
asking Tester to close that gap before this row locks. **Done as part of
this review, not deferred** — see "Live pre-verification" below, run
directly against the current, unfixed app before writing any test case.

**Story:** As a user, I want a clear error if my custom list's name can't
produce a usable id, so that "Create list" never silently does nothing with
no explanation.

**Acceptance criteria:** see BACKLOG.md S35 row for full verbatim text —
note the row contains a same-day self-correction (Developer's sanity check)
narrowing an original overstated claim about S25's rename path; reviewed
against the corrected text, not the original.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — confirmed directly: no
`showToast()` call exists anywhere near `buildCreateListForm`'s submit
handler or `commitRename()`; `slugify()` (lines 186-192) is unchanged.

**Tooling:** Playwright, same setup as S1-S34.

## Live pre-verification (done directly against the current, unfixed app — closes QA's own flagged gap)

Ran two small, disposable scripts directly against the on-disk app before
writing any test case, specifically to confirm QA's trace live rather than
take the manual code-read on faith (QA's own explicit ask):

- **Creation repro, confirmed exactly as described.** Fresh load, created a
  list named entirely in emoji (🎉🎊🎈): succeeded — `packing-custom-lists-v1`
  now holds `[{"id":"","name":"🎉🎊🎈"}]`, and the list actually renders (12
  total sections, up from 11). Then created a SECOND, different all-emoji
  name (🚀🫰): **silent no-op** — `packing-custom-lists-v1` unchanged (still
  only the first entry), section count still 12 (no new section), the
  input retained the typed text, **zero console/pageerror** — exactly the
  "looks like nothing happened, no explanation anywhere" symptom the row
  describes. Confirms QA's trace was accurate, not overstated.
- **Rename repro, confirms the row's own same-day correction (not the
  original overstated claim).** Created an ordinary list ("Road Trip," id
  `road-trip`), then renamed it to the same all-emoji string (🎉🎊🎈) with
  NO other empty-id list existing yet to collide against: the rename
  **succeeded silently** — stored entry became `{"id":"road-trip","name":
  "🎉🎊🎈"}` (name changed, id frozen exactly as S25's own design
  guarantees), the section is still reachable via the original `road-trip`
  id, zero console/pageerror. Confirms the corrected understanding exactly:
  this is NOT currently a bug for rename in isolation — it only becomes
  the same silent-no-op failure mode once a prior empty-id list already
  exists to collide against.

## Testability review summary (for scrum-master / developer)

### Developer's sanity-check findings — independently re-confirmed, not just cited

- **The required fix rejects an empty-after-slugify name outright, at
  BOTH creation and rename time — not just when it happens to collide.**
  Read the row's own "Required fix" text carefully: "reject an
  empty-after-slugify name at creation/rename time," treating an all-symbol
  name the same as an empty/whitespace name for messaging purposes. This
  is a real behavior change for the *first* emoji-only list too, not just
  the second — today's first attempt silently succeeds (confirmed live,
  above); post-fix, it must be rejected with a toast just like the second
  one, since the check is "does this slugify to nothing," not "does this
  collide." TC35.1 below is written to this reading explicitly, flagged as
  the one place a plausible-but-narrower fix (only reject on collision, not
  on emptiness itself) could slip through un-caught.
- **`showToast()` reuse confirmed as the right, already-proven vehicle** —
  the same component S26 built, already generic/auto-dismissing/wired into
  the page. No new UI pattern needs inventing or testing from scratch.
- **Two call sites, same message, confirmed as the right count.**
  Creation (`buildCreateListForm`'s handler) and rename (`commitRename()`,
  line 2117's own collision check is the fix point) each need their own
  call to the toast — not a shared code path necessarily, but the same
  user-facing string.

### Clear enough to test as-is

- **Ordinary (Latin-character) names are completely unaffected** — explicit
  regression ask in the row's own text, directly testable.
- **Item names never go through `slugify()` for user-entered text** — this
  story is scoped to list names only (S24 create, S25 rename); explicitly
  NOT applicable to temp/permanent item names on any list. Given a light
  regression TC (TC35.5) confirming an emoji-only *item* name is unaffected,
  since it's cheap to confirm now that the distinction exists.

### Deliberately out of scope — confirmed, not overlooked

- **Part (2) of the row's own "required fix" (a `slugify()` fallback so an
  emoji/non-Latin name could actually be used, e.g. an incrementing
  suffix) is explicitly flagged as a separate, future, not-currently-
  requested consideration** — no TC written against it; this story ships
  part (1) alone (reject with a visible reason), confirmed as the correct,
  deliberately narrower scope.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC35.1 | The FIRST empty-after-slugify creation attempt is now rejected outright, not allowed through | Attempt to create a list named entirely in emoji (e.g. "🎉🎊🎈") — the very first such attempt this session, nothing to collide with yet | A toast appears with a message conveying the name can't be used (e.g. "needs at least one letter or number"); no `packing-custom-lists-v1` entry is created; no new list section renders; input retains the typed text |
| TC35.2 | A SECOND, different empty-after-slugify name gets the identical treatment | Immediately after TC35.1, attempt a second, visually different all-emoji name (e.g. "🚀🫰") | Same toast, same no-op — behaviorally identical to the first attempt now, not a different (worse) silent failure the way it is pre-fix |
| TC35.3 | Rename to an empty-after-slugify name is rejected the same way, even with nothing to collide against | Create an ordinary list ("Road Trip"), then attempt to rename it to an all-emoji name | Same toast appears; the rename does not commit — name stays "Road Trip," id stays `road-trip`; this is a behavior CHANGE from today's confirmed-live silent success (see "Live pre-verification" above), not a continuation of it |
| TC35.4 | Ordinary (Latin-character) create/rename is completely unaffected (regression) | Create a list named "Business Trip"; separately rename an existing custom list to "Coastal Trip" | Both succeed exactly as before, zero toast, identical to S24's/S25's own already-proven behavior |
| TC35.5 | Regression: item names are never affected, even emoji-only ones | Add a temp item named entirely in emoji to any list | Succeeds normally as an ordinary temp item — `slugify()` is never applied to item display; no toast, no rejection |
| TC35.6 | No console/pageerror across every scenario above in one session | Exercise TC35.1-35.5 in one session | None |

## Results (executed 2026-09-03)

| AC # | Test Case | Expected | Actual | Pass/Fail |
|------|-----------|----------|--------|-----------|
| - | TC35.1 | FIRST empty-slugify create attempt rejected outright | toast shown, no list created | PASS |
| - | TC35.2 | SECOND, different empty-slugify name, identical treatment | toast shown, still no list | PASS |
| - | TC35.3 | Rename to empty-slugify name rejected even with nothing to collide | toast shown, real behavior change from pre-fix | PASS |
| - | TC35.4 | Ordinary Latin-character create/rename unaffected | both succeed, zero toast | PASS |
| - | TC35.5 | Item names never affected, even emoji-only | temp item succeeds unchanged | PASS |
| - | TC35.6 | 0 console/pageerror | none | PASS |

**Result: 6/6 PASS, zero defects.** Independent script (same file as
S30-S34): `c:\tmp\pw-test\vacking-tests-tester-s30-s36-formal.js`.
Confirms the one easy-to-miss reading this review flagged in advance
(TC35.1: the FIRST empty-after-slugify attempt is now rejected outright,
not just a later colliding one) is genuinely built, not just planned — a
narrower "only catch the collision" fix would have let this specific case
slip through. QA's own flagged live-verification gap (pre-fix baseline)
was independently closed during the testability review, before any fix
existed; this pass confirms the post-fix behavior on top of that. Ready
for `Done`. Full raw output + regression baseline in
`test-plans/S36-list-delete-confirm.md`'s Commands section.

## Commands run and output

Formal-pass (post-fix) raw output + regression baseline: see
`test-plans/S36-list-delete-confirm.md`'s Commands section.

Live pre-verification scripts (disposable, run BEFORE the fix existed —
kept here as the historical pre-fix baseline record, not superseded):

```
node "c:/tmp/pw-test/qa-s35-check.js"
After 1st emoji-only create: stored= [{"id":"","name":"🎉🎊🎈"}] sections= 12 inputValueAfter=
After 2nd emoji-only create (different emoji): stored= [{"id":"","name":"🎉🎊🎈"}] sections= 12 inputValueAfter= 🚀🫰
errors: []

node "c:/tmp/pw-test/qa-s35-rename-check.js"
id before rename: road-trip
stored entry after rename attempt: {"id":"road-trip","name":"🎉🎊🎈"}
section still reachable via original id: 1
errors: []
```
