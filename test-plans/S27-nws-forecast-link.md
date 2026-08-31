# Test Plan — S27: Link to the real NWS forecast page

**STATUS: DRAFT — testability review only, pending developer sanity check +
implementation.** Sprint 12, alongside S26 but deliberately kept as its own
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

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC27.1-TC27.8 | Pending — not yet implemented | | | |

**Overall verdict:** Not yet executed — testability review only, intentionally
light per the story's own small/low-weight scoping. No ambiguities found
needing escalation; one AC clause (link-clears-on-failure-even-after-a-prior-
success) is precisely worded already, just given its own TC (TC27.5) rather
than assumed, since it's the one place a plausible alternate reading (stale
link persists) could otherwise slip through unnoticed. No blockers to
starting developer sanity check.

## Commands run and output

(To be filled in at execution time — no build exists yet.)
