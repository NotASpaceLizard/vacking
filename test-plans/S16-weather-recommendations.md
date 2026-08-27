# Test Plan — S16: Weather-based packing recommendations

**STATUS: AC clarifications resolved (main, 2026-08-26) — test cases now fully
specified; still pending developer sanity check + implementation, no build
exists to execute against yet.** Sprint 9, given its own focused review per
scrum-master's sequencing (split from sprint 8's content-only S1(CR)/S21
batch) — "the one item in the batch that deserves a real design
conversation, not a quick nod." This is the deepest review this project has
done since S17 — genuine network dependency, real trigger-definition
ambiguity Developer needs to resolve against live data, and a real
visibility-architecture decision (the one-directional auto-show nudge). Two
open questions this review surfaced were resolved directly by main the same
day (implementation/UX-detail authority, no PO escalation) — see "Resolved
by main's direct decision" below and QUESTIONS.md.

**Story:** As a user, I want weather-based packing recommendations, so that I
get list suggestions relevant to my destination's weather.

**Acceptance criteria:** see BACKLOG.md S16 row (2026-08-26) for full
verbatim text; key clauses quoted inline below where relevant to a specific
finding.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — depends on S17 (Tools panel, Done) for
the "Location & weather" sub-section's container, and on S1(CR)/S21 for
Rain/Cold/Snow to exist as real `LISTS` entries with real content.

## Testability review summary (for scrum-master / developer)

### Tooling decision — mock the network, don't hit live APIs (resolved directly, flagging for visibility)

Checked whether `veather` (the sibling project this reuses the fetch pattern
from) has an existing automated-test precedent to follow, per the
coordinator's own suggestion. It doesn't — `veather/DEVELOPMENT.md`'s
"testing" section is a manual checklist of specific cities to click through
by hand (Miami for heat index, Anchorage for cold, etc.), no Playwright/CI
script exists anywhere in that project. So there's no precedent constraining
this decision either way; deciding fresh:

**Decision: mock via Playwright's `page.route()` interception against canned
fixture JSON, not the real Nominatim/NWS endpoints.** Rationale: this app's
entire prior test history (154+ assertions across S1-S20) has been
zero-network, deterministic, and fast — hitting real weather APIs would
introduce all three failure modes this project has specifically avoided so
far: flakiness (network conditions), non-determinism (today's actual
forecast for a real city will differ run to run — "does Rain show for
Seattle" is not a stable assertion over time), and speed/rate-limit risk
(Nominatim's usage policy is explicit about not hammering it with automated
traffic). `page.route()` intercepting the exact Nominatim/NWS URLs still
exercises the *real* fetch-call/JSON-parse/trigger-classification code path
end-to-end — only the actual network hop is faked — which is a meaningfully
stronger test than monkey-patching the "get forecast for destination"
abstraction function itself in-page (that would bypass testing the parsing
logic entirely). Confirmed real field names to fixture against by reading
`veather/veather.html` directly (not guessing): `shortForecast` (text,
matched against keywords like `/rain/i`/`/snow/i`), `probabilityOfPrecipitation.value`
(numeric %, veather's actual precip-check field), `temperature` (number,
paired with `isDaytime` to distinguish day-highs from night-lows), `isDaytime`
(boolean — veather explicitly branches on this for day/night). These are
strong candidates for Developer's sanity check to confirm against a live
response once, not something I'm asserting as settled AC.

### Clear enough to test as-is

- **List content, `weatherTriggered` flag, Cold's exact trigger definition.**
  Rain/Cold/Snow's literal item arrays are fully specified (see
  test-plans/S21-new-activity-lists.md's dedup-arithmetic spot-check, which
  covers Snow's flattened content too). "Cold day: any forecast day whose
  high temperature is 32°F or below" is fully specified, no ambiguity in the
  *threshold* — testable as a straight numeric comparison against mocked
  `temperature` values.
- **Destination input lives in S17's "Location & weather" sub-section,
  persists via `packing-destination-v1`.** Concrete, same storage pattern as
  every prior key. Follows the established flat-`<h2>`-only sub-section
  pattern (like "Show/hide lists"/"Reset options," not the disclosure-needing
  "Ignored items"/"Deleted items") since there's no per-item list to hide
  here — just a text input — worth confirming as a developer choice, same
  non-blocking tier as prior heading-pattern notes, not escalated.
- **Fetch runs on destination change AND once on page load if already
  saved.** Both triggers are named explicitly. Testable via mocked routes on
  both a fresh navigation-with-saved-destination and a live destination-entry
  interaction.
- **Silent failure, no user-facing error UI.** Explicit, consistent with the
  app's existing minimal-messaging precedent (S8's empty-name no-op). The
  *logging level* of the "logged to console for debugging" clause is now
  resolved to `console.warn` — see "Resolved by main's direct decision"
  below.
- **Auto-show reuses S5's exact visibility mechanism, zero new architecture.**
  Concrete and mechanically simple to test: after a mocked trigger, read
  `packing-visible-lists-v1` and the picker's own checkbox state, same
  assertions as S5/S17's existing TCs, just driven by a fetch instead of a
  click.
- **One-directional nudge — mirrors S17's `anyIgnored`/`anyDeleted` precedent
  exactly.** Already a proven pattern in this codebase (TC17.7/TC19.6's
  auto-expand, one-directional-only). Testable the same way; see TC16.7/16.8
  below, expanded per the coordinator's specific ask (not just "checking it
  once works" — a *second* trigger confirmation must not re-force a
  manually-unchecked list back on).
- **Cold/Snow mutual-suppression, scoped to the auto-trigger step only.**
  Explicit and precisely worded in the AC — "this only ever suppresses the
  *auto-trigger*, never touches Cold's checkbox if it's already checked for
  any reason." Testable exactly as worded; see TC16.9 below.
- **Default-visibility fallback excludes `weatherTriggered` lists.** Explicit
  architecture consequence, not optional, per the AC's own framing. Testable
  as a straight count/membership check on a fresh load with no destination
  ever set.
- **Factory Reset (S20) addendum: also clears `packing-destination-v1`.**
  Small, explicit, same cross-reference pattern S10 used against S6/S7.
  Testable as one additional assertion folded into a re-run of S20's existing
  Factory Reset scenario, not a reopening of S20's own test plan.
- **Weather lists remain always manually-toggleable regardless of
  fetch/trigger state.** Explicit — a user can check Rain with zero
  destination set, for planning purposes. Testable as a plain regression
  check that Rain/Cold/Snow's checkboxes behave identically to any other
  list's when clicked manually, independent of the weather engine entirely.

### Resolved by Developer's sanity check against real live payloads (2026-08-26)

Both items previously deferred here are now confirmed, not guessed — checked
against real live `api.weather.gov` responses from two locations, per the
PO's own instruction not to guess field names. Folded directly into
BACKLOG.md's S16 AC; TCs below updated to match exactly, no more "pending
Developer confirmation" hedging.

- **Rain/snow field-matching, confirmed.** Text-match
  `(period.shortForecast + ' ' + period.detailedForecast).toLowerCase()`
  against `/rain|shower/i` (rain) and `/snow|flurr|blizzard/i` (snow) —
  exactly what veather's own shipped code does for this classification.
  Checked across every period regardless of `isDaytime` (Developer's own
  call, adopted as non-blocking — day and night precipitation both
  reasonably answer "should I pack rain/snow gear").
  **`probabilityOfPrecipitation.value` is explicitly ruled out as the
  trigger signal** — verified against real data that it doesn't cleanly
  separate rain from non-rain days (a "Mostly Sunny" day showed 4-14%, a
  "Slight Chance Rain Showers" night showed exactly 15%, a "Chance Showers
  And Thunderstorms" day showed 40% — no clean threshold exists). Fine to
  still surface the number for display purposes if Developer wants, just
  never as the boolean trigger — worth a TC confirming this negative
  (TC16.16 below), since a naive/tempting implementation might reach for
  precip-probability thresholding as the "obvious" numeric signal instead of
  a text match.
- **Cold's day/night filter — a genuine load-bearing catch, not a minor
  nuance.** Confirmed exactly as I'd flagged it could be an issue: NWS
  periods alternate day/night (e.g. "Thursday" then "Thursday Night",
  distinguished by `isDaytime: true/false`), and a night period's
  `temperature` field is that night's LOW, not a day's high. Cold's trigger
  MUST filter to `isDaytime === true` periods specifically, or a mild day
  with a cold overnight low could incorrectly trigger Cold (or a genuinely
  cold day gets missed if a night period's low happens to be read instead).
  This is important enough to get its own dedicated TC (TC16.17 below) which
  specifically covers the false-positive direction — a day whose *daytime*
  high stays above 32°F but whose *night* low drops to or below 32°F must
  NOT trigger Cold — since that's the concrete bug this catch prevents.

### Resolved by main's direct decision (2026-08-26)

Both ratified exactly as inferred — no TC rewrites needed.

1. **"Whenever the destination changes" — resolved to change-on-commit.**
   Fires on the input's `change` event (blur/Enter, once the value settles),
   not per keystroke. Rationale (main): matches every other control in the
   app, and avoids hammering a rate-limited keyless API on every character
   typed. TC16.1/16.2 already written to this reading — no change needed.
2. **Fetch-failure console logging level — resolved to `console.warn`.**
   Rationale (main): a network/API failure is an expected, recoverable
   external condition, not an application defect, so `console.warn` is the
   semantically correct choice on its own merits — it also happens to avoid
   being the first-ever exception to this project's 154+ clean
   zero-`console.error` assertions, but that's a secondary benefit, not the
   primary reason. TC16.11/16.12 already written to this reading — no
   change needed.

## Test cases

Mock fixtures referenced below (to be written as literal JSON once
implementation lands, shaped per the now-confirmed matching approach —
Developer's sanity check against real live payloads, not guessed):
- **Fixture RAINY:** a 7-day (14-period) NWS forecast with >=1 period (any
  `isDaytime`) whose `shortForecast`/`detailedForecast` text matches
  `/rain|shower/i`; every period's `probabilityOfPrecipitation.value` set to
  a deliberately *unhelpful*, non-monotonic mix (e.g. a rainy period at 15%,
  a non-rainy period at 40%) so a test accidentally asserting against precip
  probability instead of text-match would fail loudly, not silently pass by
  coincidence; no cold days.
- **Fixture COLD-ONLY:** >=1 `isDaytime:true` period with `temperature <= 32`;
  every `isDaytime:false` (night) period's `temperature` set *above* 32 (a
  mild night) — isolates the day-side signal cleanly; no rain/snow text
  matches anywhere.
- **Fixture MILD-DAY-COLD-NIGHT (new, for TC16.17):** every `isDaytime:true`
  period's `temperature` is above 32 (e.g. 40°F); >=1 `isDaytime:false`
  (night) period's `temperature` is at or below 32 (e.g. 28°F) — a
  cold-overnight-low, mild-day forecast, purpose-built to catch the
  day/night filter bug: any implementation that reads temperature without
  filtering to `isDaytime===true` would incorrectly trigger Cold on this
  fixture.
- **Fixture COLD-AND-SNOWY:** >=1 cold day (as COLD-ONLY) AND >=1 period
  (any `isDaytime`) whose forecast text matches `/snow|flurr|blizzard/i`.
- **Fixture CLEAR:** no rain/cold/snow text matches anywhere in the 14
  periods; all `isDaytime:true` temperatures above 32.
- **Fixture GEOCODE-EMPTY:** Nominatim search returns `[]` (destination not
  found).

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC16.1 | Destination input exists, persists via `packing-destination-v1` | Type a destination, blur the input, reload | Value restored after reload |
| TC16.2 | Fetch fires on destination change (`change`-event semantics, resolved 2026-08-26) | Route-mock Nominatim+NWS; type a destination and blur (or press Enter) | Exactly one geocoding request + one forecast request fire after the value settles — not one per keystroke |
| TC16.3 | Fetch fires once on page load if destination already saved | Save a destination (TC16.1), route-mock CLEAR fixture, reload | Geocoding+forecast requests fire automatically on load, no user interaction needed |
| TC16.4 | Rain trigger, confirmed field-matching (`/rain\|shower/i` against `shortForecast`+`detailedForecast`, resolved 2026-08-26) | Route-mock RAINY, enter a destination | Rain becomes checked/visible in the picker; `packing-visible-lists-v1` includes it |
| TC16.5 | Cold trigger (threshold fully specified — 32°F or below; day/night filter confirmed 2026-08-26, see TC16.17 for the specific bug it prevents) | Route-mock COLD-ONLY, enter a destination | Cold becomes checked/visible; Snow does NOT |
| TC16.6 | Snow trigger + Cold suppression at the trigger step, confirmed field-matching (`/snow\|flurr\|blizzard/i`, resolved 2026-08-26) | Route-mock COLD-AND-SNOWY, enter a destination (Cold not previously checked) | Snow becomes checked/visible; Cold does NOT auto-check (suppressed) despite its own condition also being true |
| TC16.7 | One-directional nudge: manual uncheck survives a same-condition re-fetch (**coordinator's flagged case — proving more than "checking once works"**) | Route-mock RAINY, enter destination A (Rain auto-checks); manually uncheck Rain; enter destination B, also route-mocked RAINY | Rain stays unchecked after the second fetch confirms the same trigger condition again — the auto-show nudge never re-forces a list the user explicitly turned off |
| TC16.8 | One-directional nudge: cross-destination persistence (related case, not just same-condition re-confirmation) | Route-mock RAINY, enter destination A (Rain auto-checks, left checked); enter destination B, route-mocked CLEAR | Rain stays checked after B's fetch finds no rain — "never removes," including across a genuine change in conditions, not just a repeat of the same one |
| TC16.9 | Cold/Snow suppression does NOT uncheck an already-checked Cold (**coordinator's flagged ordering case**) | Manually check Cold (or via a prior COLD-ONLY auto-trigger); THEN route-mock COLD-AND-SNOWY and enter a destination | Snow auto-checks; Cold remains checked (not unchecked) — the suppression rule only ever skips a *future* auto-add, never reverses an existing checked state |
| TC16.10 | Default-visibility fallback: exactly 8 checked, weather lists start unchecked but manually-toggleable, across all 3 fallback branches (**expanded 2026-08-26 per Developer's sanity check — `loadVisibleListIds()` has 3 synthesized-default branches, not just missing-key, and the `weatherTriggered`-exclusion applies to all 3 consistently**) | Three sub-cases: (a) `packing-visible-lists-v1` never set; (b) key set to unparseable JSON (parse failure); (c) key set to valid JSON that isn't an array (e.g. `"{}"`, a malformed-but-parseable value) | All three sub-cases identically show Clothes/Toiletries/Electronics/Hiking/Beach/Milly/Running/Skiing (8) checked by default, Rain/Cold/Snow (3) unchecked; manually clicking any of the 3 still toggles it normally in every sub-case |
| TC16.11 | Fetch failure (geocoding finds nothing) is silent, no user-facing error, no auto-show (log level resolved 2026-08-26: `console.warn`) | Route-mock GEOCODE-EMPTY, enter a destination | No list auto-shows; no user-facing error element anywhere in the DOM; a `console.warn` message is logged (not `console.error`, so it doesn't trip this app's zero-`console.error` bar) |
| TC16.12 | Fetch failure (network error) same silent handling | Route-mock a connection-refused/500 response for the forecast call | Same as TC16.11 — no auto-show, no user-facing error, non-`error`-level console log only |
| TC16.13 | Regression: Factory Reset also clears `packing-destination-v1` | Set a destination, run S20's existing Factory Reset flow | `packing-destination-v1` cleared/null after the resulting reload, alongside S20's already-proven full-scope clearing |
| TC16.14 | Regression: weather lists remain manually-toggleable with zero destination set | Fresh load, no destination; manually check Rain | Behaves identically to any other list — checkbox toggles, persists via `packing-visible-lists-v1`, no gating by fetch/trigger state |
| TC16.15 | No console/pageerror during normal (non-failure) weather interactions | Enter a destination that triggers a successful RAINY fetch | Zero `console.error`/`pageerror` events (failure-path logging in TC16.11/16.12 is scoped to those TCs specifically, not this one) |
| TC16.16 | `probabilityOfPrecipitation.value` is NOT the trigger signal (added 2026-08-26 — confirmed ruled out by Developer against real data, worth a negative-proof TC given how tempting a numeric field would be to reach for) | Route-mock RAINY fixture, whose precip-probability values are deliberately non-monotonic (a rainy period at 15%, a non-rainy period at 40% — see fixture note above) | Rain still triggers correctly via text-match despite the precip numbers pointing the "wrong" way if naively thresholded — proves the implementation isn't accidentally keying off `probabilityOfPrecipitation` |
| TC16.17 | Cold's day/night filter — false-positive direction (added 2026-08-26, the specific bug Developer's sanity check caught, "required not optional") | Route-mock MILD-DAY-COLD-NIGHT (every daytime high above 32°F, an overnight low at or below 32°F) | Cold does NOT auto-trigger — a mild day with a cold overnight low must not be misread as a cold day; confirms the trigger filters to `isDaytime===true` periods specifically, not just any period's `temperature` field |
| TC16.18 | Regression: manual picker toggle and weather auto-trigger route through the same shared visibility path with no persistence-timing race (Developer's sanity-check finding — `setListVisible`/`visibilityCheckboxesByListId` refactor, internal implementation detail, tested at the behavioral level only) | Manually toggle a non-weather list's checkbox, then immediately trigger a weather auto-show (RAINY fixture) in the same session, then reload | Both changes persist correctly and independently via `packing-visible-lists-v1` — no lost update, no stale checkbox `.checked` state after reload, regardless of which path fired first |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC16.1-TC16.18 | Pending — not yet implemented | | | |

**Overall verdict: fully locked, 18 test cases, zero open items.** All
AC-level clarifications this review surfaced are now resolved — the two
main ratified directly (destination-change event semantics; fetch-failure
log level, see "Resolved by main's direct decision" above and
QUESTIONS.md) and the two Developer confirmed against real live payloads
(rain/snow field-matching; Cold's day/night filter, see "Resolved by
Developer's sanity check" above, now folded into BACKLOG.md's AC directly).
Three test cases added past the original 15 once those real-data findings
landed: TC16.16 (proves the implementation isn't accidentally keying off
`probabilityOfPrecipitation`, which Developer's own data showed doesn't
cleanly separate rain from non-rain days), TC16.17 (the specific
false-positive Cold's day/night filter exists to prevent — a mild day with a
cold overnight low), and TC16.18 (a light regression check on the new shared
`setListVisible` path both the manual picker and the weather auto-trigger
now funnel through, tested behaviorally rather than by internal function
name). TC16.10 also expanded from 1 sub-case to 3, matching Developer's
generalization of the `weatherTriggered`-exclusion to all three of
`loadVisibleListIds()`'s fallback branches, not just the missing-key one.
All five items the coordinator originally asked to be scrutinized remain
covered: network-mocking approach decided and justified (Tooling section);
one-directional nudge gets two TCs (TC16.7/16.8); Cold/Snow
suppression-ordering has its own dedicated TC (TC16.9); default-visibility
fallback is TC16.10; Factory Reset's addendum is TC16.13. Also caught and
fixed the Toiletries item-count drift (28 -> 29, "canker sore patches")
before it could go stale in test-plans/S1-render-fixed-lists.md — see that
file's own updated STATUS note. No blockers remain, nothing deferred to
implementation time — ready for developer sanity check with every mocked
fixture already shaped to the confirmed real-data field names.

## Commands run and output

(To be filled in at execution time — no build exists yet. Note for whoever
executes this: will need Playwright's `page.route()` for the Nominatim/NWS
URL patterns and `page.on('dialog')` is NOT needed here — S16 has no
confirm-gated actions, unlike S20.)
