# Test Plan — S33: Weather effects must never apply a stale destination's result

**STATUS: DONE — Tester's independent formal Playwright pass complete,
2026-09-03, 7/7 PASS, zero defects.** Implemented via a module-level
`weatherFetchGeneration` counter, threaded through `geocodeDestination()`
and checked again in `runWeatherFetch()`'s own final `.then()`/`.catch()`
before either the link-update or the trigger-evaluation side effect. Full
raw output + regression baseline consolidated in
`test-plans/S36-list-delete-confirm.md`'s Commands section. New
story, 2026-09-03, from QA's first sweep (finding R6). AC drafted directly
in BACKLOG.md, then genuinely **widened by Developer's sanity check** the
same day — see "Scope widening" below, reviewed against the widened row
directly, not the original narrower text.

**Story:** As a user, I want every weather-driven effect (the NWS forecast
link, auto-show toasts, the removal-prompt) to always reflect my actual
current destination, so that a quick correction/retype never leaves any of
them showing a stale city's result.

**Acceptance criteria:** see BACKLOG.md S33 row for full verbatim text —
note the row's own title/story text was updated in place to reflect the
widened scope, with the original narrower framing marked superseded, not
deleted.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL, network-mocked via `page.route()`. Not yet implemented —
confirmed directly: `geocodeDestination()` (line 2377) still writes
`lastGeocodedCoords` unconditionally in its own `.then()` (line 2391), no
request-identity/generation field exists anywhere in `runWeatherFetch()`
(line 2631) or its callees.

**Tooling:** Playwright with `page.route()` mocking Nominatim/
`api.weather.gov`, same real-API-verified fixture shapes S16's own test
plan already established (delayed vs. instant response timing via
`route.fulfill()` after an explicit `setTimeout`).

## Testability review summary (for scrum-master / developer)

### Scope widening — independently re-confirmed, not just cited

- **The row's original text scoped this to the forecast link alone; QA's
  own live repro (adversarial scenario E1) only exercised the link too.**
  Developer's sanity check found the same root cause reaches further:
  `runWeatherFetch()` has zero generation/identity tracking of its own, so
  a *stale* destination's trigger evaluation (`applyWeatherTriggers()` —
  the S26 toast, the S16 auto-show, the S26 removal-prompt) can land on top
  of an already-applied *fresher* one, not just the link ending up wrong.
  Independently traced the actual call chain to confirm this before writing
  any TC: `runWeatherFetch()`'s own `.then()` is the ONLY caller of
  `applyWeatherTriggers()`, and today has no way to know if a *later* call
  to `runWeatherFetch()` (from a subsequent destination commit) has already
  resolved and applied its own, fresher result by the time this one's
  response arrives.
- **Required fix location confirmed as described, not just taken on
  faith:** the guard belongs at `runWeatherFetch()`'s own entry/completion,
  gating both `updateForecastLink()` and `applyWeatherTriggers()` from one
  place — a narrower guard inside `geocodeDestination()` alone (fixing only
  the link) would leave the trigger-evaluation half of this bug
  unfixed. Confirmed by reading the current call structure: today,
  `updateForecastLink()` fires from *inside* `geocodeDestination()`'s own
  `.then()`, before the full forecast-periods fetch (which
  `applyWeatherTriggers()` needs) even resolves — the fix's required
  restructuring (both calls gated together from `runWeatherFetch()`'s own
  final `.then()`) is a real, if small, timing change worth its own TC
  (TC33.5 below), not just an implementation detail to gloss over.
- **Confirmed zero interaction with S16's Cold/Snow mutual-suppression** —
  independently re-checked, not re-taken on the row's word: that logic is
  pure data evaluation over whichever forecast periods it's handed, with no
  timing dependency of its own.

### Clear enough to test as-is

- **The exact race repro is mechanical and already has a proven pattern**
  to reuse: a slow-then-fast pair of destinations via `page.route()` with
  an explicit delay differential, same technique S16's own test plan
  already established for its own fetch-ordering tests.
- **The correctness guarantee is an END-STATE guarantee, not a specific
  intermediate-timing guarantee** — the AC requires that a stale response
  never overwrites a fresher one's already-applied result; it does not
  dictate exactly when mid-flight the link/toast must update. TCs below
  assert on final state after both requests have settled, not on an
  intermediate snapshot mid-race, to avoid overspecifying an
  implementation detail the AC itself leaves open.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC33.1 | Original QA repro: forecast link never lands on a stale destination | Mock Seattle's geocode with an 800ms delay, Miami's with an instant response; type "Seattle, WA" then immediately retype "Miami, FL" before Seattle's request resolves | Once both requests have settled: destination input, `packing-destination-v1`, and the forecast link's `href` all reflect Miami's coordinates — none reflect Seattle's |
| TC33.2 | Widened scope: a stale fetch's toast/auto-show doesn't land after a fresher one's | Same delayed/instant pairing as TC33.1, but mock Seattle as RAINY and Miami as CLEAR | Once both requests have settled: Rain list is NOT auto-shown (Miami's CLEAR result is the one that actually applies); no toast claiming rain for Seattle appears after Miami's own (correct, non-rainy) result has already applied |
| TC33.3 | Widened scope: a stale fetch's removal-prompt doesn't fire after a fresher one's | Auto-show Rain via an initial destination, then trigger the delayed/instant race with the delayed one still RAINY (should re-confirm, no prompt) and the instant one CLEAR (should prompt for removal) | The removal-prompt (if any) reflects only the fresher (instant/CLEAR) result — a stale RAINY re-confirmation arriving after the fact must not suppress or duplicate the correct prompt |
| TC33.4 | A genuinely slow single geocode (no race) still resolves and updates everything normally | Mock a single destination with a 1200ms delay, no second destination typed | After the delay, the link, toast (if applicable), and any auto-show all reflect that one destination correctly — confirms the fix's guard doesn't accidentally block or delay a normal, non-racing fetch |
| TC33.5 `[implementation-timing observation, not a strict requirement — see testability review]` | Post-fix, the link and trigger-evaluation update together, gated by one guard | Mock a single destination with a delay; observe whether the link updates at geocode-resolution time or only once the full forecast fetch resolves | Either timing is acceptable per the AC's own end-state-only guarantee; this TC records which one the actual implementation does, informationally, rather than asserting a specific answer |
| TC33.6 | Regression: S16's Cold/Snow mutual-suppression is unaffected by the new guard | Mock a destination that's both cold and snowy (S16's existing suppression case) through the same fetch path this fix touches | Snow triggers, Cold is suppressed — identical to S16's own already-proven TC16.6, confirming the new guard doesn't interfere with unrelated trigger-evaluation logic |
| TC33.7 | No console/pageerror across all race/non-race scenarios above in one session | Exercise TC33.1-33.4/33.6 in one session | None |

## Results (executed 2026-09-03)

| AC # | Test Case | Expected | Actual | Pass/Fail |
|------|-----------|----------|--------|-----------|
| - | TC33.1 | Link never lands on a stale destination (slow-then-fast race) | fresher (Fastville) coords confirmed | PASS |
| - | TC33.2 | Stale auto-show doesn't land after a fresher one's | Rain correctly stays unchecked | PASS |
| - | TC33.3 | Stale removal-prompt doesn't fire after a fresher one's | exactly 1 dialog, reflecting only the fresher result | PASS |
| - | TC33.4 | Genuinely slow single fetch (no race) still resolves | link + auto-show both correct | PASS |
| - | TC33.5 `[informational]` | Link/trigger-evaluation timing | recorded, not gated | PASS |
| - | TC33.6 | Cold/Snow suppression regression | confirmed | PASS |
| - | TC33.7 | 0 console/pageerror | none | PASS |

**Result: 7/7 PASS, zero defects.** Independent script (same file as
S30-S32): `c:\tmp\pw-test\vacking-tests-tester-s30-s36-formal.js`, using a
race-safe mocking pattern (one long-lived `page.route()` per URL driven by
a mutable state object, rather than repeated `route()`/`unroute()` calls —
the latter crashed with "Route is already handled" on a still-in-flight
delayed handler, a genuine test-script bug caught and fixed before this
became the final approach, not a product issue). Covers the full widened
scope (link, toast/auto-show, removal-prompt) via 3 independent race
scenarios, plus a non-racing slow-fetch control and the Cold/Snow
suppression regression. Ready for `Done`. Full raw output + regression
baseline in `test-plans/S36-list-delete-confirm.md`'s Commands section.

## Commands run and output

See `test-plans/S36-list-delete-confirm.md`'s Commands section.
