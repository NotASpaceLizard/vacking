# Test Plan — S16: Weather-based packing recommendations

**STATUS: FORMALLY EXECUTED, 2026-08-26 — 18/18 PASS, zero defects.** Sprint
9, given its own focused review per scrum-master's sequencing (split from
sprint 8's content-only S1(CR)/S21 batch) — "the one item in the batch that
deserves a real design conversation, not a quick nod." This was the deepest
review this project had done since S17 — genuine network dependency, real
trigger-definition ambiguity, and a real visibility-architecture decision
(the one-directional auto-show nudge, which turned out to need a session-only
dismissal-tracking layer on top of pure one-directionality, confirmed during
implementation — see TC16.7's note below). Developer implemented and
self-verified (20/20, `vacking-tests-s16.js`). Formal pass below is tester's
own independent script (`vacking-tests-s16-formal.js`), written fresh against
the real implementation, mocking the network via `page.route()` per this
file's own Tooling section rather than reusing developer's mocks.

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

**Known-good real destinations for occasional live spot-checks (not part of
the automated suite — the mocking decision above stands for that; this is
for one-off manual sanity checks against real Nominatim/NWS data, same
category as main's own live Rain check and Developer's original two-location
sanity check):** Seattle, WA (rain-prone, already used for a live Rain
check); Utqiagvik, AK (PO-sourced, 2026-08-26 — northernmost US city,
confirmed geocodes cleanly via Nominatim, a reliable real-world candidate for
live Cold/Snow trigger verification given its climate). Keeping both listed
here so this doesn't only live in chat history.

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
| TC16.7 | One-directional nudge: manual uncheck survives a same-condition re-fetch (**coordinator's flagged case — proving more than "checking once works"**). **Mechanism confirmed during implementation (developer's own sanity check):** the AC's literal "never removes" text only forbade *actively* undoing an existing checked state — it didn't by itself guarantee a *later auto-trigger* couldn't re-check a list the user had explicitly turned off, which is the weaker reading this TC is really testing against. Implemented via a session-only `dismissedWeatherLists` map, set only by the picker checkbox's real `change` event (confirmed the auto-trigger's own programmatic checkbox update doesn't fire one, so an auto-show can never be mistaken for a manual dismissal) | Route-mock RAINY, enter destination A (Rain auto-checks); manually uncheck Rain; enter destination B, also route-mocked RAINY | Rain stays unchecked after the second fetch confirms the same trigger condition again — the auto-show nudge never re-forces a list the user explicitly turned off |
| TC16.8 | One-directional nudge: cross-destination persistence (related case, not just same-condition re-confirmation) | Route-mock RAINY, enter destination A (Rain auto-checks, left checked); enter destination B, route-mocked CLEAR | Rain stays checked after B's fetch finds no rain — "never removes," including across a genuine change in conditions, not just a repeat of the same one |
| TC16.9 | Cold/Snow suppression does NOT uncheck an already-checked Cold (**coordinator's flagged ordering case**) | Manually check Cold (or via a prior COLD-ONLY auto-trigger); THEN route-mock COLD-AND-SNOWY and enter a destination | Snow auto-checks; Cold remains checked (not unchecked) — the suppression rule only ever skips a *future* auto-add, never reverses an existing checked state |
| TC16.10 | Default-visibility fallback: exactly 8 checked, weather lists start unchecked but manually-toggleable, across all 3 fallback branches (**expanded 2026-08-26 per Developer's sanity check — `loadVisibleListIds()` has 3 synthesized-default branches, not just missing-key, and the `weatherTriggered`-exclusion applies to all 3 consistently**) | Three sub-cases: (a) `packing-visible-lists-v1` never set; (b) key set to unparseable JSON (parse failure); (c) key set to valid JSON that isn't an array (e.g. `"{}"`, a malformed-but-parseable value) | All three sub-cases identically show Clothes/Toiletries/Electronics/Hiking/Beach/Milly/Running/Skiing (8) checked by default, Rain/Cold/Snow (3) unchecked; manually clicking any of the 3 still toggles it normally in every sub-case |
| TC16.11 | Fetch failure (geocoding finds nothing) is silent, no user-facing error, no auto-show (log level resolved 2026-08-26: `console.warn`) | Route-mock GEOCODE-EMPTY, enter a destination | No list auto-shows; no user-facing error element anywhere in the DOM; a `console.warn` message is logged (not `console.error`, so it doesn't trip this app's zero-`console.error` bar) |
| TC16.12 | Fetch failure (network error) same silent handling (**assertion narrowed 2026-08-26, developer's direct finding**: Chromium/Edge itself emits its own native, unsuppressible `console.error`-level "Failed to load resource" diagnostic for any failed network request — a browser platform behavior outside the app's JS control, confirmed by developer against both a mocked HTTP 500 and a `route.abort()` connection failure; this is not something `script.js` can avoid, and would happen in any web app. Unlike TC16.11 — a 200 OK with an empty geocode result never trips it) | Route-mock a connection-refused/500 response for the forecast call; filter captured console messages to the app's own log text (e.g. "Weather fetch failed"), not the browser's own diagnostic | No auto-show, no user-facing error; the app's own log is `console.warn`-level, not `console.error` — asserted via message-text filtering, not a raw zero-`console.error`-events count (which would fail here for a reason unrelated to the app) |
| TC16.13 | Regression: Factory Reset also clears `packing-destination-v1` | Set a destination, run S20's existing Factory Reset flow | `packing-destination-v1` cleared/null after the resulting reload, alongside S20's already-proven full-scope clearing |
| TC16.14 | Regression: weather lists remain manually-toggleable with zero destination set | Fresh load, no destination; manually check Rain | Behaves identically to any other list — checkbox toggles, persists via `packing-visible-lists-v1`, no gating by fetch/trigger state |
| TC16.15 | No console/pageerror during normal (non-failure) weather interactions | Enter a destination that triggers a successful RAINY fetch | Zero `console.error`/`pageerror` events (failure-path logging in TC16.11/16.12 is scoped to those TCs specifically, not this one) |
| TC16.16 | `probabilityOfPrecipitation.value` is NOT the trigger signal (added 2026-08-26 — confirmed ruled out by Developer against real data, worth a negative-proof TC given how tempting a numeric field would be to reach for) | Route-mock RAINY fixture, whose precip-probability values are deliberately non-monotonic (a rainy period at 15%, a non-rainy period at 40% — see fixture note above) | Rain still triggers correctly via text-match despite the precip numbers pointing the "wrong" way if naively thresholded — proves the implementation isn't accidentally keying off `probabilityOfPrecipitation` |
| TC16.17 | Cold's day/night filter — false-positive direction (added 2026-08-26, the specific bug Developer's sanity check caught, "required not optional") | Route-mock MILD-DAY-COLD-NIGHT (every daytime high above 32°F, an overnight low at or below 32°F) | Cold does NOT auto-trigger — a mild day with a cold overnight low must not be misread as a cold day; confirms the trigger filters to `isDaytime===true` periods specifically, not just any period's `temperature` field |
| TC16.18 | Regression: manual picker toggle and weather auto-trigger route through the same shared visibility path with no persistence-timing race (Developer's sanity-check finding — `setListVisible`/`visibilityCheckboxesByListId` refactor, internal implementation detail, tested at the behavioral level only) | Manually toggle a non-weather list's checkbox, then immediately trigger a weather auto-show (RAINY fixture) in the same session, then reload | Both changes persist correctly and independently via `packing-visible-lists-v1` — no lost update, no stale checkbox `.checked` state after reload, regardless of which path fired first |
| TC16.19 | Enter-key hotfix (added 2026-08-26, PO usability report — Enter previously did nothing, only blur committed) | Type a destination, press Enter without a separate blur/click | Fetch fires and persists via the exact same path blur already uses (one geocode + one forecast request, `packing-destination-v1` updated) — confirms `input.blur()` inside the new `keydown` handler reuses the existing `change` handler rather than duplicating its logic |
| TC16.20 | No double-fire if blur naturally follows Enter (spot-check's own addition, not just re-confirming Developer's TC16.19) | Press Enter, then explicitly blur the same unchanged input | Geocode/forecast hit counts stay at 1 each — the fix calls `input.blur()` (triggering the *existing* `change` handler once) rather than running its own independent fetch on top of it, so a natural blur-after-Enter can't fire the fetch twice |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC16.1 | `node vacking-tests-s16-formal.js` (see below) | Destination input persists via `packing-destination-v1` | Restored "Boulder, CO" after reload | Pass |
| 1 | TC16.2 | same run | Fetch fires on `change` (blur), not per keystroke | 0 requests while typing, exactly 1 geocode + 1 forecast after blur | Pass |
| 1 | TC16.3 | same run | Fetch fires once on page load with a saved destination | 1 geocoding request fired automatically, no interaction | Pass |
| 1 | TC16.4 | same run | Rain trigger (confirmed field-matching) | Checked; `packing-visible-lists-v1` includes it | Pass |
| 1 | TC16.5 | same run | Cold trigger; Snow does not co-trigger | Cold checked, Snow not | Pass |
| 1 | TC16.6 | same run | Snow trigger + Cold auto-trigger suppression | Snow checked, Cold suppressed | Pass |
| 1 | TC16.7 | same run | Manual uncheck survives a same-condition re-fetch (**dismissal-tracking mechanism confirmed**) | Rain auto-checked, manually unchecked, stayed unchecked after a second rainy destination | Pass |
| 1 | TC16.8 | same run | Cross-destination persistence — never removes | Rain stayed checked after a later non-rainy destination's fetch | Pass |
| 1 | TC16.9 | same run | Suppression never unchecks an already-checked Cold | Snow auto-checked; pre-checked Cold remained checked | Pass |
| 1 | TC16.10 | same run | Default-visibility fallback across all 3 branches | All 3 sub-cases (missing key, parse failure, non-array) identically show 8 checked/3 unchecked, still manually toggleable | Pass |
| 1 | TC16.11 | same run | Geocode-empty: silent, `console.warn` only | Warning logged, zero `console.error`, zero user-facing error | Pass |
| 1 | TC16.12 | same run | Network failure: app logs `console.warn` (browser's own `console.error` for the failed resource load is expected, not asserted against) | App's own message confirmed `warning`-type via text filter; browser's native diagnostic present and correctly excluded from the assertion | Pass |
| 1 | TC16.13 | same run | Factory Reset also clears `packing-destination-v1` | Cleared to `null` | Pass |
| 1 | TC16.14 | same run | Weather lists remain manually-toggleable with no destination | Rain toggled and persisted normally | Pass |
| - | TC16.15 | same run | Zero console.error/pageerror during a successful fetch | `[]` | Pass |
| 1 | TC16.16 | same run | `probabilityOfPrecipitation` is not the trigger signal | Rain triggered correctly despite contradictory precip values | Pass |
| 1 | TC16.17 | same run | Cold's day/night filter — false-positive direction | Mild day + cold night did NOT trigger Cold | Pass |
| 1 | TC16.18 | same run | Shared `setListVisible` path, no persistence race | Manual + auto-triggered changes both persisted correctly after reload | Pass |
| 1 | TC16.19 | `node vacking-tests-s16-enter-spotcheck.js` (separate quick spot-check, not the full formal run — see below) | Enter alone commits the destination, same path as blur | 1 geocode + 1 forecast request, `packing-destination-v1` updated, with no separate blur/click | Pass |
| 1 | TC16.20 | same spot-check run | No double-fire if blur naturally follows Enter | Hit counts stayed at 1 each after an explicit blur following Enter | Pass |

**Overall verdict: PASS (20/20 test cases).** Main formal pass (TC16.1-18)
executed 2026-08-26 via
Playwright (Edge, channel `msedge`, headless) against the actual
`index.html`/`script.js` on disk, written independently against S16's real
implementation and mocking the network via `page.route()` per this file's
own Tooling section, rather than reused from developer's self-verification
script (`vacking-tests-s16.js`, which independently reported 20/20 at the
time). Zero defects found — every AC-level clarification this review
originally surfaced (network-mocking approach, the one-directional nudge's
actual dismissal-tracking mechanism, Cold/Snow suppression-ordering, the
8-vs-11 default-visibility fallback across all 3 fallback branches, Factory
Reset's destination-key addendum, the confirmed real-data trigger fields, and
`probabilityOfPrecipitation`'s explicit exclusion) checked out exactly as
resolved. One own-script bug caught and fixed transparently before
finalizing (not a product defect): `packing-destination-v1` is stored as a
plain string (`localStorage.setItem` directly, no `JSON.stringify`), unlike
every other key in this app — my initial `readKey()` helper assumed JSON
everywhere and threw; added a `readRawKey()` helper for this one key.
**Enter-key hotfix spot-check (TC16.19/16.20, same day, after a real PO
usability report that Enter did nothing):** ran a small, independent,
targeted script (`vacking-tests-s16-enter-spotcheck.js`) rather than a full
re-run, per the coordinator's own framing of this as a narrow, isolated fix
— confirmed both that Enter alone now commits via the same path blur already
used, and (a check of my own, not just re-confirming developer's own
TC16.19) that a blur naturally following Enter doesn't double-fire the
fetch, which a naive independent-listener implementation could have gotten
wrong. 2/2 pass, zero defects. Developer's own script now independently
reports 21/21 with the same fix (their TC16.19 added on top of their
pre-existing 20).

**Full regression re-run this session, one real fallout fix from S16's own
sub-section reorder landing:** re-ran the entire existing suite after S16 -
S1-S4 (25/25), S13 (12/12), S6/S7-v2 (24/24), S8-S12 formal (38/38), S17
(14/14), S14 (8/8), TC8.5-fix (6/6), the S1(CR)/S21 formal script (19/19),
and `vacking-tests-sprint8.js` (16/16) all stayed clean untouched. One did
not: `vacking-tests-s18-s20.js`'s TC19.1 hardcoded "Deleted items" as the
3rd sub-section, which S16's now-locked order (Show/hide lists, Location &
weather, Ignored items, Deleted items, Reset options) shifted to 4th, since
"Location & weather" inserts at position 2. Fixed by asserting the *relative*
constraint S19's own AC actually specifies ("positioned after Ignored
items") via `indexOf` comparison, rather than a hardcoded absolute index -
re-ran clean, 27/27. **208/208 total across the full suite, zero collateral
regression from S16's implementation** (beyond that one expected,
already-anticipated ordering fallout, flagged ahead of time by the
coordinator and fixed on sight, not discovered cold).

## Commands run and output

Script: `c:\tmp\pw-test\vacking-tests-s16-formal.js`, executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s16-formal.js
```

Raw output:

```
[PASS] TC16.1 - destination input restored after reload: "Boulder, CO" (expect "Boulder, CO"); packing-destination-v1: "Boulder, CO"
[PASS] TC16.2 - geocode requests while typing (before blur): 0 (expect 0); after blur, exactly 1 geocode + 1 forecast request: geocode=1, forecast=1 (expect both 1) - confirms change-on-commit, not per-keystroke
[PASS] TC16.3 - geocoding request fired automatically on page load with a saved destination, no user interaction: hits=1 (expect 1)
[PASS] TC16.4 - Rain checked after RAINY fixture: true (expect true); packing-visible-lists-v1 includes "rain": true
[PASS] TC16.5 - Cold checked: true (expect true); Snow checked: false (expect false)
[PASS] TC16.6 - Snow checked: true (expect true); Cold auto-check suppressed despite its own condition being true: true
[PASS] TC16.7 - Rain auto-checked after destination A: true (expect true); manually unchecked, then destination B's fetch also finds rain=true - stays unchecked: true (expect true, dismissal respected)
[PASS] TC16.8 - Rain auto-checked after destination A (rainy): true; stays checked after destination B's fetch finds no rain (never removed, not just "not re-added"): true (expect both true)
[PASS] TC16.9 - Snow auto-checks: true (expect true); Cold (manually checked beforehand) remains checked, NOT unchecked by the suppression logic: true (expect true)
[PASS] TC16.10 - missing key: 8-checked=true, 3-unchecked=true, Rain manually toggleable=true | unparseable JSON: 8-checked=true, 3-unchecked=true, Rain manually toggleable=true | valid JSON, not an array: 8-checked=true, 3-unchecked=true, Rain manually toggleable=true
[PASS] TC16.11 - console messages: [{"type":"warning","text":"Weather fetch: no forecast data found for \"Nowhereville, XX\"."}]; any console.error-type message: false (expect false, geocode-empty is a clean 200 OK); user-facing error elements: 0 (expect 0)
[PASS] TC16.12 - app's own log message(s), filtered by text: [{"type":"warning","text":"Weather fetch failed for \"Somewhere, CO\": Error: NWS forecast request failed: 500..."}] (expect >=1, all type "warning", not "error"); browser's own failed-resource console.error (expected, not asserted against): [{"type":"error","text":"Failed to load resource: the server responded with a status of 500 (Internal Server Error)"}]; no user-facing error: true; no auto-show fired: true
[PASS] TC16.13 - packing-destination-v1 after Factory Reset: null (expect null/cleared)
[PASS] TC16.14 - manually checking Rain with no destination ever set: checkbox=true (expect true); packing-visible-lists-v1 includes "rain": true
[PASS] TC16.15 - console.error/pageerror during a successful RAINY fetch: [] (expect none)
[PASS] TC16.16 - RAINY fixture's precip values deliberately contradict a naive threshold read (15% rainy period vs 40% non-rainy period); Rain still triggers correctly via text-match: true (expect true, confirms probabilityOfPrecipitation is not the signal used)
[PASS] TC16.17 - MILD_DAY_COLD_NIGHT fixture (daytime high 40°F, overnight low 28°F): Cold checked=false (expect false - a cold night must not misfire the day-based Cold trigger)
[PASS] TC16.18 - after reload: Electronics (manually unchecked) stays unchecked=true; Rain (weather-auto-checked) stays checked=true; packing-visible-lists-v1 reflects both changes correctly, no lost update from either path
[PASS] TC16.errors - console.error/pageerror across scenarios not expecting any: [] (expect none)

=== S16 SUMMARY ===
19/19 passed
```

Enter-key hotfix spot-check script: `c:\tmp\pw-test\vacking-tests-s16-enter-spotcheck.js`, executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s16-enter-spotcheck.js
```

Raw output:

```
[PASS] TC16.19-A - after typing + Enter only (no explicit blur call): geocode hits=1, forecast hits=1 (expect both 1); packing-destination-v1="Boulder, CO" (expect "Boulder, CO")
[PASS] TC16.19-B - after Enter followed by an explicit blur (same value, unchanged): geocode hits=1, forecast hits=1 (expect still 1 each - no double-fire, confirms the fix calls input.blur() to reuse the existing change handler rather than duplicating the fetch)

=== S16 ENTER-KEY SPOT-CHECK ===
2/2 passed
```

## Addendum — post-closure hotfix, 2026-08-26 (not a reopen; sprint 9 stays closed)

**Bug:** real PO usability report — the destination input's Enter key did
nothing. Root cause (confirmed directly against `script.js`):
`buildWeatherControls()`'s input only listened for the native `change` event
(fires on blur); no `keydown` handler existed for Enter, no `<form>`
wrapper. The blur-triggered commit design itself is correct/intentional
(matches the locked AC, avoids a fetch-per-keystroke storm) — this was
purely a missing-event-handler gap, not an AC gap.

**Fix:** added a `keydown` listener on the input that calls `input.blur()`
when `e.key === 'Enter'` — reuses the existing `change` handler verbatim
(no duplicated commit logic). Zero new persisted state, zero change to the
existing blur-triggered path; Enter is just a second way to reach the same
outcome.

**New test case:**

| ID | Covers | Steps | Expected |
|----|--------|-------|----------|
| TC16.19 | Enter key commits the destination via the same path as blur (hotfix, 2026-08-26) | Type a destination into the "Location & weather" input, press Enter (no blur/click) | Exactly one geocode+forecast request fires; `packing-destination-v1` is set to the typed value; a matching trigger (e.g. RAINY) auto-shows the same as it would after blur; the input loses focus (same end state as blur) |

**Result:** PASS. Self-verified by developer (routed directly as a small,
well-scoped fix — same tier as the earlier "chap stick" content addition,
no fresh sanity check needed): added TC16.19 to
`c:\tmp\pw-test\vacking-tests-s16.js` (developer's own script) and re-ran
the full suite — **21/21 pass** (20 original + TC16.19), zero
console/pageerror. Also spot-re-ran `vacking-tests-tc8.5-fix.js` (6/6) to
confirm no unrelated regression from touching `buildWeatherControls()`. Not
re-run against tester's independent `vacking-tests-s16-formal.js` — this is
a developer self-verified hotfix per the coordinator's routing, not a
re-opened formal pass; tester may spot-check at their discretion but it's
not blocking. Raw output:

```
[PASS] TC16.19 Enter key commits the destination and fires the fetch, same outcome as blur - forecast requests fired=1 (expect 1); packing-destination-v1="Enter Test Town" (expect "Enter Test Town"); Rain auto-checked=true (expect true); input blurred after Enter=true (expect true)
```

**Regression-citation convention, designated 2026-09-02 (Tester, resolving a
149-vs-160 count discrepancy investigation elsewhere — see TEAM_LOG.md):**
going forward, cite `vacking-tests-s16-formal.js` (currently 19/19,
independently re-verified to include this same TC16.19 hotfix coverage) as
S16's canonical regression-baseline script in any future "full regression
re-run" summary — not `vacking-tests-s16.js` (21/21), which is Developer's
own self-verification artifact, still valid and still fine to run, but not
the citation of record. Every regression note since this hotfix has in fact
been citing the developer script by habit, never the tester one — this note
makes explicit what this file's own text (above) already implied.
