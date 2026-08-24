# Test Plan — S2: Collapsible list sections

**Story:** As a user, I want to collapse/expand each list, so that I can focus on one
list at a time.

**Acceptance criteria (verbatim, BACKLOG.md):** Each list has a visible collapse/expand
control; clicking toggles that list's items shown/hidden; default state on first load
is expanded; collapsing one list doesn't affect others.

**Deliverable under test:** `index.html`, opened via `file://` URL. Per developer's
technical note (BACKLOG.md), collapsibility is implemented with native
`<details>/<summary>`, so "collapse control" = the `<summary>` element and
shown/hidden = the `open` attribute on `<details>`.

**Tooling:** Playwright, same setup as S1 (fresh `localStorage` per test unless a case
specifically tests persistence carryover from S4).

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC2.1 | Visible control | On fresh load, locate each list's `<summary>` element | All 3 lists have a visible, clickable summary/header control |
| TC2.2 | Default expanded | On fresh load (cleared localStorage), check `open` attribute / item visibility for all 3 lists before any interaction | All 3 lists start expanded (items visible) |
| TC2.3 | Toggle hides items | Click Clothes list's summary | Clothes `<details>` loses `open` (or items become hidden); item text no longer visible/rendered as open |
| TC2.4 | Toggle shows items again | Click Clothes summary a second time | Clothes list returns to expanded, items visible again |
| TC2.5 | Independence between lists | Collapse Clothes only; inspect Toiletries and Electronics | Toiletries and Electronics remain expanded/unaffected |
| TC2.6 | Independence, reverse | Expand-collapse each of the 3 lists independently in turn | Each list's own toggle only ever affects that list, never the other two |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 (control exists) | TC2.1 | `node vacking-tests.js` (see below) | Visible control per list | `3 <summary> controls present (count=3)` | Pass |
| 3 (default expanded) | TC2.2 | same run | All expanded on fresh load | `all 3 lists open on fresh load: true` | Pass |
| 2 (toggle hides) | TC2.3 | same run | Items hidden after click | Clicked Clothes `<summary>`; `Clothes open=false after 1 click` | Pass |
| 2 (toggle shows) | TC2.4 | same run | Items visible after second click | Clicked again; `Clothes open=true after 2nd click` | Pass |
| 4 (independence) | TC2.5 | same run | Other lists unaffected | With Clothes collapsed, `Toiletries/Electronics open=[true,true]` | Pass |
| 4 (independence) | TC2.6 | same run | No cross-list interference | Collapsed Toiletries instead; `Toiletries open=false`, `Clothes/Electronics open=[true,true]` | Pass |

**Overall verdict: PASS (6/6 test cases).** Executed 2026-08-24 via Playwright (Edge, channel `msedge`, headless).

## Commands run and output

Ran as part of the combined script `c:\tmp\pw-test\vacking-tests.js` (`cd /c/tmp/pw-test && node vacking-tests.js`). Relevant raw output for S2:

```
[PASS] TC2.1 - 3 <summary> controls present (count=3)
[PASS] TC2.2 - all 3 lists open on fresh load: true
[PASS] TC2.3 - Clothes open=false after 1 click (expect false)
[PASS] TC2.5 - Toiletries/Electronics open=[true,true] while Clothes collapsed
[PASS] TC2.4 - Clothes open=true after 2nd click (expect true)
[PASS] TC2.6 - Toiletries open=false (expect false), Clothes/Electronics open=[true,true] (expect [true,true])
```

Screenshot evidence: `c:\tmp\pw-test\s2-01-clothes-collapsed.png` (Clothes collapsed, Toiletries/Electronics still expanded).
