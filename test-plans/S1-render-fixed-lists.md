# Test Plan — S1: Render the three fixed MVP lists

**Story:** As a user, I want to see the three fixed MVP lists (Clothes, Toiletries,
Electronics) with their items when I open the app, so that I can start tracking my
packing.

**Acceptance criteria (verbatim, BACKLOG.md):** All 3 lists render on page load with
exact items/order from PO spec; static HTML/CSS/JS only, no backend/build step; works
by opening the HTML file directly in a browser.

**Item source of truth:** BACKLOG.md, "MVP List Contents" section (verbatim from PO,
2026-08-24):
- CLOTHES: underwear, socks, shirts, pants, shorts, hoodie, shoes
- TOILETRIES: soap, face wash, shampoo, conditioner, wash cloth, hustle butter,
  sunscreen, bug spray, razor, nose trimmer, toothbrush, toothpaste, flossers,
  deoderant, water pick, cpap, laundry bag
- ELECTRONICS: steam deck, steam deck charger, head phones, head phones charger,
  back up head phones, 3.5mm dongle, phone charger, reading light, reading light
  charger, power bank

**Deliverable under test:** `index.html` (+ `script.js`, `style.css`), repo root,
opened via `file://` URL.

**Tooling:** Playwright (`playwright-core`, headless Chromium/Edge), driving the real
DOM. `page.on('console'|'pageerror')` listeners active for every run.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC1.1 | Loads with no errors | Open `index.html` via `file://` path in Playwright; capture console/pageerror events for 1.5s after load | Page loads; no console errors or pageerror events |
| TC1.2 | 3 lists render | Query DOM for list containers (`.packing-list` / `<details>` per implementation); count | Exactly 3 list blocks present |
| TC1.3 | List headers correct | Read each list's `<summary>` (or heading) text | Text is exactly "Clothes", "Toiletries", "Electronics" (one each, any order of the three blocks acceptable unless AC implies list order too — flag if list-of-lists order differs from PO list-content order) |
| TC1.4 | Clothes items exact/order | Read item text nodes within Clothes list in DOM order | Exactly `["underwear","socks","shirts","pants","shorts","hoodie","shoes"]`, no extras/omissions |
| TC1.5 | Toiletries items exact/order | Read item text nodes within Toiletries list in DOM order | Exactly the 17 items listed above, in that order |
| TC1.6 | Electronics items exact/order | Read item text nodes within Electronics list in DOM order | Exactly the 10 items listed above, in that order, including "3.5mm dongle" spelled as given |
| TC1.7 | No backend/build step | `page.on('request')` during load; also inspect repo for absence of `package.json`/bundler config required to run the app | No non-`file://` network requests fired; app runs from static files with no build artifacts required |
| TC1.8 | Opens directly as a file | Confirm TC1.1-1.6 all pass when navigated via `file:///.../index.html` (not `http://localhost`) | Same results under `file://` as under any server — this is the AC's literal requirement |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC1.1 | `node vacking-tests.js` (see below) | No console/page errors | `console/pageerror events: []` | Pass |
| 1 | TC1.2 | same run | 3 list blocks | `found 3 list blocks` | Pass |
| 1 | TC1.3 | same run | Headers = Clothes/Toiletries/Electronics | `["Clothes","Toiletries","Electronics"]` | Pass |
| 1 | TC1.4 | same run | Clothes items exact/order | Matched expected array exactly (7 items) | Pass |
| 1 | TC1.5 | same run | Toiletries items exact/order | Matched expected array exactly (17 items) | Pass |
| 1 | TC1.6 | same run | Electronics items exact/order | Matched expected array exactly (10 items), incl. "3.5mm dongle" | Pass |
| 1 | TC1.7 | same run | No backend calls, no build step required | `non-file:// requests: []`; app runs from static `index.html/script.js/style.css` with no `package.json`/bundler present in repo | Pass |
| 1 | TC1.8 | same run | Works via file:// | Navigated via `file:///c:/Users/.../vacking/index.html`; TC1.1-1.7 all executed against this file:// load | Pass |

**Overall verdict: PASS (8/8 test cases).** Executed 2026-08-24 via Playwright (Edge, channel `msedge`, headless).

## Commands run and output

Ran as part of a combined S1-S4 script: `c:\tmp\pw-test\vacking-tests.js`, executed with:

```
cd /c/tmp/pw-test && node vacking-tests.js
```

Relevant raw output for S1:

```
[PASS] TC1.1 - console/pageerror events: []
[PASS] TC1.2 - found 3 list blocks
[PASS] TC1.3 - expected ["Clothes","Toiletries","Electronics"], got ["Clothes","Toiletries","Electronics"]
[PASS] TC1.4 - Clothes: expected ["underwear","socks","shirts","pants","shorts","hoodie","shoes"], got ["underwear","socks","shirts","pants","shorts","hoodie","shoes"]
[PASS] TC1.5 - Toiletries: expected ["soap","face wash","shampoo","conditioner","wash cloth","hustle butter","sunscreen","bug spray","razor","nose trimmer","toothbrush","toothpaste","flossers","deoderant","water pick","cpap","laundry bag"], got ["soap","face wash","shampoo","conditioner","wash cloth","hustle butter","sunscreen","bug spray","razor","nose trimmer","toothbrush","toothpaste","flossers","deoderant","water pick","cpap","laundry bag"]
[PASS] TC1.6 - Electronics: expected ["steam deck","steam deck charger","head phones","head phones charger","back up head phones","3.5mm dongle","phone charger","reading light","reading light charger","power bank"], got ["steam deck","steam deck charger","head phones","head phones charger","back up head phones","3.5mm dongle","phone charger","reading light","reading light charger","power bank"]
[PASS] TC1.7 - non-file:// requests: []
[PASS] TC1.8 - navigated via file:///c:/Users/d-david.m.sheldon/OneDrive%20-%20afs.com/Documents/vibeCode/vacking/index.html (file:// scheme) - all above ran against this load
```

Screenshot evidence: `c:\tmp\pw-test\s1-01-initial-load.png` (initial load, all 3 lists expanded with items rendered).
