# Test Plan — S27: Link to the real NWS forecast page

**STATUS: DONE — Tester's independent formal pass complete, 8/8 PASS + 1
self-authored edge case, zero defects (BACKLOG.md shows `Done`).** [Doc-sync
correction, 2026-09-03, QA finding R9: frozen at "testability review only,
pending developer sanity check + implementation" despite a completed,
passing Results table below — fixed to match the real state.] Sprint 12, alongside S26 but deliberately kept as its own
story (independently shippable, zero dependency on S26's toast/confirm
work). Scoped small/low-weight per the AC itself — "same tier as S14's
manifest/icon story" — so this review is intentionally lighter than S26's,
not a lesser effort on my part but matching the story's own actual size.

**Story:** As a user, I want a link to the real NWS forecast page for my
destination, so that I can cross-check the app's read against the original
source.

**Acceptance criteria:** see BACKLOG.md S27 row (2026-08-26) for full
verbatim text; key clauses quoted inline below.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — confirmed directly against the actual
on-disk `script.js` (no retained lat/lon variable, no forecast-page link
anywhere yet).

**Tooling:** Playwright, same network-mocking approach as S16/S26.

## Testability review summary

### Clear enough to test as-is — no ambiguities found

- **Link URL pattern:** `https://forecast.weather.gov/MapClick.php?lat=<lat>&lon=<lon>`,
  populated from the most recent successful geocode. Directly testable via
  `href` inspection against independently-known mocked coordinates.
- **Opens in a new tab, `target="_blank" rel="noopener"`.** Explicit,
  directly testable via attribute inspection.
- **In-memory only, no new persisted key — reflects only the current
  session's most recent successful lookup.** Explicit and well-reasoned
  (matches how everything else in this sub-section already depends on a
  live fetch, not stored history). Testable via a reload-clears-it check.
- **Absent whenever there's no current valid lat/lon.** Explicit, and
  explicitly names both sub-cases this covers — nothing geocoded yet this
  session, or the last attempt failed. The failure sub-case is the one
  worth being precise about (see below), but the AC itself already commits
  to a specific, testable answer: the link must go away on failure, not
  just fail to update.

### One precision check worth calling out (not an ambiguity — the AC already answers it, just worth confirming the behavior rather than assuming from the wording alone)

- **On a failed fetch *after* a previously-successful one, does the retained
  lat/lon get cleared (link disappears), or does it just not get updated
  (link stays showing the stale previous destination)?** The AC's own
  phrasing — "nothing geocoded yet this session, **or the last attempt
  failed**" — names failure as its own trigger for absence, not just
  "no successful geocode yet ever." Read literally, that means a failure
  must actively clear the retained value, even if an earlier destination in
  the same session had succeeded — leaving a stale link pointing at the
  *previous* successful destination after a subsequent failed one would
  contradict "the last attempt failed" being its own absence condition.
  TC27.5 below is written to this literal reading (clears on failure, not
  just skips updating); flag if a stale-link-on-failure behavior was
  actually intended instead.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC27.1 | Link absent before any destination is ever entered | Fresh load, no destination | No forecast-page link element present (or present but hidden — either way, not visible/actionable) |
| TC27.2 | Link appears after a successful geocode, correct URL | Route-mock a successful geocode+forecast for a known lat/lon, enter a destination | Link's `href` is exactly `https://forecast.weather.gov/MapClick.php?lat=<lat>&lon=<lon>` for the mocked coordinates |
| TC27.3 | Link opens in a new tab, `rel="noopener"` | Inspect the link element | `target="_blank"`, `rel` includes `noopener` |
| TC27.4 | Link updates to the new destination's coordinates on a subsequent successful geocode | Enter destination A (successful), then destination B (successful, different mocked coordinates) | `href` reflects B's coordinates, not A's — no stale leftover |
| TC27.5 | Link disappears after a failed fetch, even following an earlier success in the same session (**the one precision check above**) | Enter a destination that geocodes successfully (link appears); then enter a destination that fails (route-mock GEOCODE-EMPTY or a network failure) | Link is gone/hidden again — not left pointing at the earlier successful destination |
| TC27.6 | In-memory only — does not persist across reload | Successfully geocode a destination, reload (destination itself re-fetches per S16's existing on-load behavior, but check the moment right after reload before that re-fetch resolves, if observable, or via a context that clears storage) | No new `localStorage` key introduced for this feature; the link's presence after reload is a consequence of S16's existing on-load re-fetch succeeding again, not of anything being persisted for S27's own sake |
| TC27.7 | Regression: link also appears from S16's existing on-load auto-fetch, not just an interactive entry | Save a destination, reload with a route-mock in place for a successful geocode | Link appears without any interactive re-entry, confirming it hooks into the same retained-coordinate path regardless of which of S16's two fetch triggers ran |
| TC27.8 | No console/pageerror from this feature | Exercise success, failure, and destination-change paths | None beyond whatever S16 already established for those same paths |

## Results

**Formal Playwright pass executed 2026-09-02 (Tester), independently written
script — `c:\tmp\pw-test\vacking-tests-tester-s24-s26-s27-formal.js` — not
copied from Developer's own self-verification script
(`vacking-tests-s26-s27.js`); selectors/behavior confirmed directly against
the on-disk `script.js` before writing assertions. Network mocked via
`page.route()` against the real Nominatim/api.weather.gov URL patterns, same
approach as S16/S26.**

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| TC27.1 | Link absent before any destination is ever entered | `node vacking-tests-tester-s24-s26-s27-formal.js` | not visible/actionable | `linkVisible=false`, `hidden=true` | PASS |
| TC27.2 | Link appears after a successful geocode, correct URL | same | exact `MapClick.php?lat=<lat>&lon=<lon>` | `href="https://forecast.weather.gov/MapClick.php?lat=47.6062&lon=-122.3321"` for the mocked Seattle coordinates | PASS |
| TC27.3 | Opens in a new tab, `rel="noopener"` | same | `target="_blank"`, `rel` includes `noopener` | `target="_blank"`, `rel="noopener"` | PASS |
| TC27.4 | Link updates to a new destination's coordinates | same | reflects the newer destination, no stale leftover | `hrefA` (10.0/20.0) differs from `hrefB` (30.0/40.0); `hrefB` correctly reflects the second destination | PASS |
| TC27.5 | Link disappears after a failed fetch, even following an earlier success | same | link gone, not left pointing at the earlier destination | `visibleAfterSuccess=true` → `visibleAfterSubsequentFailure=false`, `hidden=true` | PASS |
| TC27.5b `[extra, self-authored, not one of the original 8]` | A *downstream* NWS-forecast-endpoint failure (geocode succeeded) must NOT clear the link, per `geocodeDestination()`'s own documented reasoning | same | link stays showing the successfully-geocoded destination | link stayed visible with the correct `href` after a forced `api.weather.gov/points` 500 following a good geocode | PASS |
| TC27.6 | In-memory only, no new persisted key | same | no new localStorage key for this feature | only new key introduced across the session was `packing-destination-v1` (already S16's, not new for S27) | PASS |
| TC27.7 | Regression: link also appears via S16's on-load auto-fetch, not just an interactive entry | same | link appears without re-entry after reload | after reload, `href` and visibility both correct with zero interactive re-entry (Tools reopened to check, since Tools itself closes again on any fresh load — same as it does for a first-ever load) | PASS |
| TC27.8 | No console/pageerror from this feature | same | none | 0 console errors, 0 page errors across success/failure/change-destination paths | PASS |

**Overall verdict: 8/8 test cases PASS, zero defects** (plus one extra
self-authored case, TC27.5b, also PASS, confirming the AC's own
geocode-level-vs-downstream-failure distinction holds in practice, not just
in the code comment). The one precision check flagged during the
testability review (TC27.5's literal "clears on failure, not just stale"
reading) is confirmed correct as implemented — `geocodeDestination()` clears
`lastGeocodedCoords` on a geocode-level miss/failure specifically, and only
there. **BACKLOG.md's S27 row is clear to move from `In Review` to
`Done`** on this evidence — reported to Scrum Master.

## Commands run and output

```
cd c:\tmp\pw-test
node vacking-tests-tester-s24-s26-s27-formal.js
```

Full raw console output (S27 portion; full script also covers S24/S26, see
those test plans for the rest):

```
[PASS] TC27.1 - linkVisible=false linkHiddenAttr=true
[PASS] TC27.2 - href="https://forecast.weather.gov/MapClick.php?lat=47.6062&lon=-122.3321"
[PASS] TC27.3 - target="_blank" rel="noopener"
[PASS] TC27.4 - hrefA="https://forecast.weather.gov/MapClick.php?lat=10.0&lon=20.0" hrefB="https://forecast.weather.gov/MapClick.php?lat=30.0&lon=40.0"
[PASS] TC27.5 - visibleAfterSuccess=true visibleAfterSubsequentFailure=false hiddenAttr=true
[PASS] TC27.5b - (extra, not in original 8 TCs) linkVisible=true href="https://forecast.weather.gov/MapClick.php?lat=15.0&lon=25.0" — confirms a downstream NWS-level failure leaves the link untouched, only a geocode-level failure clears it
[PASS] TC27.6 - newKeysIntroduced=["packing-destination-v1"] (only packing-destination-v1 from S16 is expected, nothing new for S27)
[PASS] TC27.7 - href="https://forecast.weather.gov/MapClick.php?lat=10.0&lon=20.0" visible=true
[PASS] TC27.8 - consoleErrors=[] pageErrors=[]
```

**Regression-citation convention, designated 2026-09-02 (Tester, resolving a
149-vs-160 regression-count discrepancy investigation — see TEAM_LOG.md):**
`vacking-tests-tester-s24-s26-s27-formal.js` (this file's own script) is the
canonical regression-baseline citation for S27 going forward — supersedes
Developer's own self-verification script (`vacking-tests-s26-s27.js`,
23/23, shared with S26) as the citation of record in future "full
regression re-run" summaries, same convention now applied to S16/S24/S26.
```
