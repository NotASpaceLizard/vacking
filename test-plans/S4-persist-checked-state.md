# Test Plan — S4: Persist checked state across reloads

**Story:** As a user, I want my checked/unchecked state remembered, so that I don't
lose progress when I close or reload the browser.

**Acceptance criteria (verbatim, BACKLOG.md):** Checked state for every item on every
list persists via localStorage; reload restores exact prior state; state is scoped to
this browser/device only — NOT synced across devices/browsers even though code is
shared via git (confirmed non-goal for MVP per PO).

**Testability agreement (scrum-master, 2026-08-24):** Two isolated Playwright browser
contexts are accepted as equivalent evidence to two separate physical
devices/browsers for the "not synced" clause.

**Deliverable under test:** `index.html`/`script.js`, opened via `file://` URL. Per
code review, state is stored under `localStorage` key `packing-state-v1` as
`{ [listId]: { [itemId]: boolean } }`, written on every checkbox `change` event and
read back on script init.

**Tooling:** Playwright, `page.evaluate` for direct localStorage inspection,
`page.reload()`, and a second isolated `browser.newContext()` for the cross-device
check.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC4.1 | Writes to localStorage | Check 1 item per list (3 total); read `localStorage.getItem('packing-state-v1')` via `page.evaluate` | JSON contains `true` for each of the 3 checked item ids under their list id |
| TC4.2 | Full-state persistence, all items | Check every item across all 3 lists (34 items total: 7+17+10); `page.reload()`; re-read DOM checkbox states for every item | All 34 checkboxes are checked after reload, matching pre-reload state exactly |
| TC4.3 | Full-state persistence, mixed | From all-checked state, uncheck a distinct subset per list (e.g. first and last item of each list); reload; verify | Only the unchecked subset is unchecked after reload; all others remain checked — exact state match, not just "some persistence" |
| TC4.4 | Reload restores nothing extra | Start fresh (clear localStorage), reload with no interaction | All items unchecked (default), confirming no stray/leftover state |
| TC4.5 | Scoped to browser/device, not synced | In Context A: check a known set of items, confirm via TC4.1-style read. Open the same `index.html` file fresh in an independent Context B (separate `localStorage` origin/profile) | Context B shows all items unchecked (its own default state) — it does NOT see Context A's checked items, confirming no cross-device/cross-browser sync mechanism exists |
| TC4.6 | Persistence survives a full close+reopen, not just reload | Close the page/context entirely after checking items, then open a brand-new page against the same profile/`file://` path (simulating "close browser" from the story) | State from before closing is restored, matching TC4.2 expectations for reload |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 (persists via localStorage) | TC4.1 | `node vacking-tests.js` (see below) | State written per item | Checked 1st item/list; `localStorage["packing-state-v1"]` = `{"clothes":{"underwear":true},"toiletries":{"soap":true},"electronics":{"steam-deck":true}}` — matches independently-computed slugified ids | Pass |
| 2 (reload restores exact state) | TC4.2 | same run | All 34 items match after reload | Checked all 34 items across 3 lists, reloaded; `34/34` checked after reload | Pass |
| 2 (exact state, mixed) | TC4.3 | same run | Exact subset match after reload | Unchecked first+last item of each list (6 of 34), reloaded; exactly those 6 unchecked, other 28 checked — verified per-index for all 34 | Pass |
| 2 (no stray state) | TC4.4 | same run | Fresh load = all unchecked | New isolated browser context/profile, no interaction; all items unchecked | Pass |
| 3 (not synced across devices) | TC4.5 | same run | Context B unaffected by Context A | Context A had checked items at time of check; isolated Context B still showed zero checked items | Pass |
| 2 (survives close, not just reload) | TC4.6 | same run | State restored after full close+reopen | Closed the page entirely, opened a brand-new page in the same context; mixed state from TC4.3 matched exactly | Pass |

**Overall verdict: PASS (6/6 test cases).** Executed 2026-08-24 via Playwright (Edge, channel `msedge`, headless).

## Commands run and output

Ran as part of the combined script `c:\tmp\pw-test\vacking-tests.js` (`cd /c/tmp/pw-test && node vacking-tests.js`). Relevant raw output for S4:

```
[PASS] TC4.1 - localStorage after checking 1st item/list: {"clothes":{"underwear":true},"toiletries":{"soap":true},"electronics":{"steam-deck":true}}, expected true for [{"list":"clothes","item":"underwear"},{"list":"toiletries","item":"soap"},{"list":"electronics","item":"steam-deck"}]
[PASS] TC4.2 - checked 34/34 items after reload (expect all 34 checked)
[PASS] TC4.3 - clothes[0]=false(expect false), clothes[1]=true(expect true), clothes[2]=true(expect true), clothes[3]=true(expect true), clothes[4]=true(expect true), clothes[5]=true(expect true), clothes[6]=false(expect false), toiletries[0]=false(expect false), toiletries[1..15]=true (all), toiletries[16]=false(expect false), electronics[0]=false(expect false), electronics[1..8]=true (all), electronics[9]=false(expect false)
[PASS] TC4.4 - fresh context/profile, all items unchecked: true
[PASS] TC4.5 - context A has checked items (true); isolated context B shows zero checked items (true) -> no cross-context/device sync
[PASS] TC4.6 - state after closing+reopening page in same context matches pre-close mixed state: true
```

Screenshot evidence: `c:\tmp\pw-test\s4-01-after-reload-all-checked.png` (all 34 items checked, confirmed after a full page reload).

Notes:
- Item ids were independently re-derived in the test script using the same slugify rule developer described (lowercase, non-alphanumeric runs -> single hyphen, trim edges) rather than trusted as-given, and matched the actual localStorage keys (e.g. `steam-deck`) — confirms the id scheme is applied consistently, not just as described.
- "Not synced across devices/browsers" (AC clause 3) was verified using two isolated Playwright browser contexts as the agreed stand-in for separate devices, per scrum-master's approval.
