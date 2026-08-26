# Test Plan — S15: Trip-length auto-quantity

**STATUS: DEFERRED to sprint 6 — this is a head start, not active sprint 5
scope.** 2026-08-26: main split sprint 5 into S8-S12 only after developer's
sanity check flagged S15 as a genuinely different flavor of complexity (dynamic
row count/recalculation) on top of an already-large lift; S15 now gets its own
sprint 6 with its own sanity check + testability check. This draft is preserved
as-is for that future pass rather than rewritten now. For visibility, the
formerly-open UI-treatment question below (badge vs. N rows) has ALREADY been
resolved during the sprint 5 sanity check even though S15 itself moved out:
**N individual checkable rows, confirmed** (not a badge) — preserves
partial-progress tracking, reuses all existing per-item infrastructure at zero
marginal cost. The state-preservation risk I flagged under the "N rows" reading
is also resolved: shrink does NOT discard checked state (same non-rendered-item
tolerance as hidden/ignored items — state reappears on regrow), and growth DOES
correctly need a recompute (now spelled out in BACKLOG.md as S15's 4th
recompute trigger). Default trip length before ever set: **7 days**. See
BACKLOG.md's current S15 row for the full amended AC — this file's test cases
below still reflect the pre-resolution draft and should be rewritten against
that amended AC at sprint 6's proper testability check, not patched piecemeal
now.

**Story:** As a user, I want to specify my trip length in days, so that the app
can auto-calculate quantities for items that scale with trip length (e.g.
underwear, socks).

**Acceptance criteria (verbatim, BACKLOG.md):** User can input/select a trip
length in days somewhere in the UI; trip length persists via localStorage
across reloads (same pattern as other user state); items flagged as "scales
with trip length" display/use a quantity calculated from trip length — default
rule: underwear and socks scale at 1-per-day, all other current MVP items
(shirts, pants, shorts, hoodie, shoes; all toiletries; all electronics) remain
fixed quantity; changing trip length recalculates immediately, no reload
needed; exact UI treatment for displaying/adjusting the calculated quantity
(e.g. a quantity badge vs. multiple checkable rows) is developer's call.

**Deliverable under test:** `index.html`/`script.js`, opened via `file://`
URL. Not yet implemented. This is the biggest data-model change so far (no
quantity concept exists in the current `{id, name}` item shape).

**Tooling:** Playwright, same setup as S1-S14.

## Testability review summary (for scrum-master)

**Fully specified, testable once built:** a trip-length input exists; it
persists via localStorage across reloads; underwear/socks scale 1-per-day;
every other current item stays fixed quantity; changes recalculate immediately
with no reload.

**Open — the UI-treatment question drives everything else here:**
1. **Quantity badge vs. N individual checkable rows (already flagged by
   scrum-master, routed to developer).** This isn't just a cosmetic choice —
   it changes what's even testable and introduces a real state-preservation
   risk under one of the two readings:
   - **"Badge" reading** (one row per item, e.g. "Underwear ×5" as a label,
     still a single checkbox): quantity is informational only. Checked state
     stays exactly what S3/S4 already do today — one boolean per item, trip
     length changes never touch it. Lowest risk, smallest change to the
     existing data model.
   - **"N rows" reading** (trip length 5 literally renders 5 separate
     "Underwear" checkboxes): raises a real question with no stated answer —
     when trip length *decreases* (say 5 -> 3), what happens to the checked
     state of the now-excess rows? Are they simply removed (losing whatever
     checked state they had), or preserved somewhere in case trip length goes
     back up? And when trip length *increases*, do new rows start unchecked,
     and does an already-fully-checked list's S6 "Deselect all" label
     correctly flip back to "Select all" the instant new unchecked rows
     appear (same recompute-trigger pattern as S6/S7's sprint 4 work — a
     *fourth* event source, trip-length change, on top of the three already
     wired up)?
   I don't have a stake in which one is chosen, but I'd flag the "N rows"
   reading as meaningfully higher implementation/testing risk for a marginal
   product benefit over "badge" — worth weighing during developer's sanity
   check, not something for me to decide. TC15.6 below is written to be
   finalized once this lands; several other TCs (15.3, 15.5, 15.9) also change
   shape depending on the answer, noted inline.
2. **Default trip length before the user ever sets one.** Not specified — 0
   days? 1 day? Blank/unset? This affects what the *initial* display for
   underwear/socks looks like on a fresh load, so it needs an answer before
   TC15.7 has a firm expected value.
3. **Invalid input handling.** Negative, zero, non-integer, or absurdly large
   trip-length input — no stated validation rule. Reasonable defaults
   (clamp to >= 0 or >= 1, integers only) are guesses on my part, not
   confirmed; TC15.8 is deliberately loose ("handled gracefully, no crash")
   until a rule is confirmed.
4. **Scope of "scales with trip length" — by item id, not by name.** The AC's
   examples (underwear, socks) are specific *Clothes-list* items. If a user
   later adds (S8) a temp/permanent item elsewhere that happens to be named
   "socks" (e.g. on Electronics, as a joke), it should almost certainly *not*
   auto-scale just because the name matches — scaling should be keyed to the
   original two items' ids specifically, not a name-match rule. Low-probability
   edge case, but worth developer confirming the implementation keys off id/a
   dedicated flag, not a string comparison against the display name.
5. **Regression: doesn't disturb S1's exact-item-list assertions.** Only
   underwear/socks change how they're displayed/quantified — every other item
   across all 3 lists must remain exactly as S1 specified (name, order,
   presence). Explicit regression re-check, not just an assumption.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC15.1 | Trip-length input exists | Inspect the page | A control to input/select a trip length in days exists somewhere |
| TC15.2 | Persists via localStorage | Set a trip length, reload | Value is restored after reload (same pattern as other persisted user state) |
| TC15.3 `[shape depends on UI-treatment answer]` | Underwear/socks quantity = trip length x 1 | Set trip length to e.g. 5 | The *effective* target quantity for underwear and socks is 5, however displayed (badge text reading "5", or 5 individual rows) |
| TC15.4 | All other items stay fixed quantity (regression against S1) | Set trip length to several different values | Shirts/pants/shorts/hoodie/shoes and all toiletries/electronics items are completely unaffected — still exactly the S1-specified names/order/count, no scaling applied |
| TC15.5 `[shape depends on UI-treatment answer]` | Recalculates immediately, no reload | Change trip length live (e.g. 3 -> 7) | Underwear/socks' displayed quantity updates immediately, no reload |
| TC15.6 `[OPEN — needs UI-treatment answer]` | State preservation across a trip-length change | Check underwear (fully, under whichever treatment "fully" means), decrease trip length, then increase it back | Under "badge": trivially unaffected (single checkbox, quantity is just a label). Under "N rows": behavior needs a defined answer — do excess rows' checked state get discarded on decrease, and do new rows appear unchecked on increase? Expected value pinned down once the treatment (and any sub-rule) is decided |
| TC15.7 `[OPEN — needs a decision]` | Default trip length before ever set | Fresh load, no trip length ever set | Underwear/socks show whatever the confirmed default is (0/1/blank — TBD) |
| TC15.8 `[OPEN — needs a decision]` | Invalid input handled gracefully | Try negative, zero, non-integer, and extremely large trip-length input | No crash, no console error; some defined clamping/rejection behavior (exact rule TBD) |
| TC15.9 `[shape depends on UI-treatment answer]` | Regression: S6/S7 dynamic labels account for however quantity is represented | Fully check Clothes, then change trip length | Under "badge": no effect (still 1 row per item, nothing new to recompute). Under "N rows": label must recompute correctly if trip-length change added/removed unchecked rows — a 4th recompute trigger alongside S6/S7's existing 2-3 |
| TC15.10 | No console/pageerror during trip-length interactions | Set/change trip length repeatedly, including invalid values | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC15.1-TC15.10 | Pending — awaiting developer implementation AND the UI-treatment decision (sprint 5 just kicked off) | | | |

**Overall verdict:** Not yet executed — plan drafted from the AC; several test
cases' exact shape is pending the UI-treatment decision, not just selectors.
No build exists yet to test against.

## Commands run and output

(To be filled in at execution time.)
