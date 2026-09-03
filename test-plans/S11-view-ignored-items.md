# Test Plan — S11: View ignored items

**STATUS: DONE — formally executed 2026-08-26, PASS (6/6 test cases), zero
defects.** [Doc-sync correction, 2026-09-03, QA finding R9: frozen at
"formal Playwright execution not yet run" despite a completed, passing
Results table below — fixed to match the real state.] All open items
resolved.

**Story:** As a user, I want to view all items I've ignored, so that I can
review or reconsider them later.

**Acceptance criteria (verbatim, BACKLOG.md):** Dedicated view/section lists
every currently-ignored item, grouped by list; accessible from main UI without
leaving the page; reflects current ignored state accurately.

**Deliverable under test:** `index.html`/`script.js`, opened via `file://` URL.
Not yet implemented. Depends on S10.

**Tooling:** Playwright, same setup as S1-S14.

## Testability review summary (for scrum-master)

**All items resolved — confirmed against developer's implementation report
(2026-08-26):**
1. **UI treatment confirmed:** `details.ignored-panel`, collapsed by default
   (`open === false`) — the one panel that does NOT default open, unlike the
   main lists (S2) or the S5/S13 pattern elsewhere. Reachable without
   navigating away (just a `<details>`, same architectural family as S5's
   picker).
2. **S5-visibility question resolved as recommended:** shows regardless of a
   list's current S5 visibility — an ignored item appears here even if its
   list is currently hidden.
3. **Grouping confirmed:** `.ignored-group h3` (list name heading) +
   `.ignored-items li` entries underneath.
4. **Empty state confirmed, but a different class from S5's:**
   `.ignored-empty-state` with text "No ignored items." — deliberately a
   SEPARATE class from S5's `.empty-state`, so any test/selector assuming
   `.empty-state` is unique on the page needs to account for two distinct
   empty-state elements now (S5's "no lists selected" vs. this one).

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC11.1 | Panel exists, collapsed by default, no navigation | Inspect the page | `details.ignored-panel` exists with `open === false` on fresh load; opening it (click its summary) does not navigate away from `index.html` |
| TC11.2 | Lists every ignored item, grouped by list | Ignore one item on each of the 3 lists (via S10), open the panel | All 3 appear, each under its own `.ignored-group h3` heading, in `.ignored-items li` entries |
| TC11.3 | Reflects current state accurately, live | With the panel open, ignore one more item elsewhere | The panel includes the newly-ignored item without a reload |
| TC11.4 | Shows ignored items regardless of S5 visibility | Hide a list via S5 that has an ignored item on it; open the panel | Item still appears (confirmed behavior, not just recommended) |
| TC11.5 | Empty state: `.ignored-empty-state`, distinct from S5's `.empty-state` | With zero items ignored anywhere, open the panel | `.ignored-empty-state` shows text "No ignored items."; confirm this is a different element from S5's `.empty-state` (both can coexist on the page) |
| TC11.6 | No console/pageerror | Open/close the panel repeatedly, with and without ignored items present | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC11.1 | `node vacking-tests-s8-s12-formal.js` (see below) | Panel exists, collapsed by default, no navigation | count 1, `open` false->true on click, URL unchanged | Pass |
| 1 | TC11.2 | same run | Lists every ignored item, grouped by list | 3 items across 3 correct `.ignored-group h3` headings (Clothes/Toiletries/Electronics) | Pass |
| 3 | TC11.3 | same run | Reflects current state live, no reload | Count 3->4 immediately after ignoring one more, panel already open | Pass |
| 2 | TC11.4 | same run | Shows ignored items regardless of S5 visibility | Item still listed after its list is hidden via S5 | Pass |
| 4 | TC11.5 | same run | `.ignored-empty-state` "No ignored items.", distinct from `.empty-state` | Text exact match; both classes coexist as 2 distinct DOM elements | Pass |
| - | TC11.6 | same run | Zero console/pageerror opening/closing repeatedly | `[]` | Pass |

**Overall verdict: PASS (6/6 test cases).** Executed 2026-08-26 via
Playwright (Edge, channel `msedge`, headless) against the actual
`index.html`/`script.js` on disk. Zero defects found. Full regression
baseline re-run clean: S1-S4 25/25, S13 12/12, S6/S7 v2 24/24, S14 8/8.
Notably confirmed the exact same-page coexistence of `.empty-state` (S5) and
`.ignored-empty-state` (S11) that motivated giving S11 its own class during
developer's regression pass — no selector collision, both independently
present and correctly toggled.

## Commands run and output

Script: `c:\tmp\pw-test\vacking-tests-s8-s12-formal.js` (covers S8-S12 in one
run), executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s8-s12-formal.js
```

Raw output (S11 portion):

```
[PASS] TC11.1 - details.ignored-panel count=1 (expect 1); open on fresh load=false (expect false); after clicking summary, open=true (expect true); URL unchanged: true (before="file:///C:/Users/d-david.m.sheldon/OneDrive%20-%20afs.com/Documents/vibeCode/vacking/index.html", after="file:///C:/Users/d-david.m.sheldon/OneDrive%20-%20afs.com/Documents/vibeCode/vacking/index.html")
[PASS] TC11.2 - .ignored-group h3 headings: ["Clothes","Electronics","Toiletries"] (expect Clothes/Toiletries/Electronics); .ignored-items li count=3 (expect 3); entries text: "socksUnignore | soapUnignore | steam deckUnignore"
[PASS] TC11.3 - after ignoring one more item ("pants") with panel already open, no reload: .ignored-items li count=4 (expect 4); text includes "pants": true
[PASS] TC11.4 - Electronics list hidden via S5=true (expect true); ignored panel still lists "steam deck" despite its list being hidden: true
[PASS] TC11.5 - .ignored-empty-state text="No ignored items." (expect "No ignored items."); .ignored-empty-state count=1, .empty-state count=1 (both expect 1, coexisting); confirmed distinct DOM elements: true
[PASS] TC11.6 - console/pageerror across all S11 scenarios: [] (expect none)
```

Full regression baseline re-run (unmodified prior scripts), all clean:

```
cd /c/tmp/pw-test && node vacking-tests.js        -> 25/25 passed
cd /c/tmp/pw-test && node vacking-tests-s13.js    -> 12/12 passed
cd /c/tmp/pw-test && node vacking-tests-s6-s7-v2.js -> 24/24 passed
cd /c/tmp/pw-test && node vacking-tests-s14.js    -> 8/8 passed (own TCs)
```

Screenshot evidence: `c:\tmp\pw-test\s8-s12-formal-01-full-state.png` (shows
the ignored panel open with a grouped entry).
