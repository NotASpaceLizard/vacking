# Test Plan — S3: Check/uncheck individual items

**Story:** As a user, I want to check or uncheck an item, so that I can mark it as
accounted for (or not).

**Acceptance criteria (verbatim, BACKLOG.md):** Each item has a click target that
toggles checked/unchecked; checked items are visually distinct (e.g.
strikethrough/dim); toggle is immediate, no reload.

**Testability agreement (scrum-master, 2026-08-24):** "Visually distinct" is
intentionally loose — verifying that *some* clear distinguishing style change applies
when checked is sufficient; not pinning to a specific style (strikethrough vs. dim vs.
other) unless developer wants to nail one down.

**Deliverable under test:** `index.html`, opened via `file://` URL. Per code review,
click target = a real `<input type="checkbox">` inside a `<label>` wrapping the item
name (`.item-name` span); checked styling is CSS `li:has(input:checked) .item-name`
(strikethrough + reduced opacity).

**Tooling:** Playwright.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC3.1 | Click target toggles | Click the checkbox for one item in each of the 3 lists (3 items total, one per list) | Each becomes checked immediately; no navigation/reload occurs (URL unchanged, no `load` event refired) |
| TC3.2 | Visual distinction on check | After TC3.1, read computed style / class of each checked item's name element | A clear distinguishing style is present (e.g. `text-decoration: line-through` and/or reduced `opacity`) vs. an unchecked sibling item |
| TC3.3 | Toggle back | Click the same 3 checkboxes again | Checkbox unchecked; distinguishing style removed; item renders identically to other unchecked items |
| TC3.4 | Immediate, no reload | Instrument a page-load counter (e.g. `performance.navigation` / a global marker set on script init) before and after each click in TC3.1/TC3.3 | Marker unchanged across clicks — confirms no reload occurred |
| TC3.5 | Independence of items | Check one item in Clothes; verify sibling items in Clothes and all items in Toiletries/Electronics are unaffected | Only the clicked item's state changes |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 (toggle) | TC3.1 | `node vacking-tests.js` (see below) | Checkbox toggles on click | Clicked 1st item in each of the 3 lists; `checkbox.checked` = `[true,true,true]` | Pass |
| 2 (visual distinct) | TC3.2 | same run | Distinguishing style present when checked | Computed style on all 3: `text-decoration-line: line-through`, `opacity: 0.55` | Pass |
| 1 (toggle back) | TC3.3 | same run | Reverts cleanly | Clicked same 3 again; checkbox states `[false,false,false]`; style back to `none`/`opacity:1` | Pass |
| 3 (no reload) | TC3.4 | same run | No reload on toggle | JS marker `window.__noReloadMarker` set before clicks still present (`set-before-clicks`) after all 3 clicks — a reload would have wiped it | Pass |
| 1 (per-item) | TC3.5 | same run | Other items unaffected | Checked only Clothes item #2; Clothes item #1, Toiletries item #1, Electronics item #1 all remained unchecked | Pass |

**Overall verdict: PASS (5/5 test cases).** Executed 2026-08-24 via Playwright (Edge, channel `msedge`, headless).

## Commands run and output

Ran as part of the combined script `c:\tmp\pw-test\vacking-tests.js` (`cd /c/tmp/pw-test && node vacking-tests.js`). Relevant raw output for S3:

```
[PASS] TC3.1 - checkbox.checked after click, per list: [true,true,true]
[PASS] TC3.2 - computed styles on checked items: [{"textDecorationLine":"line-through","opacity":"0.55"},{"textDecorationLine":"line-through","opacity":"0.55"},{"textDecorationLine":"line-through","opacity":"0.55"}]
[PASS] TC3.4 - window marker after clicks: set-before-clicks (reload would have wiped it)
[PASS] TC3.3 - checkbox states after 2nd click: [false,false,false], style: {"textDecorationLine":"none","opacity":"1"}
[PASS] TC3.5 - after checking Clothes item#2 only, other items checked=[clothesItem1:false, toiletriesItem1:false, electronicsItem1:false] (expect all false)
```

Screenshot evidence: `c:\tmp\pw-test\s3-01-first-item-each-list-checked.png` (first item of each list checked, showing strikethrough+dim styling).

Note: styling assertion checked for *either* `line-through` text-decoration *or* reduced opacity (per the agreed loose interpretation of "visually distinct"); actual implementation applies both simultaneously via a single CSS `:has()` rule.
