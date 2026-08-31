# Test Plan — S1: Render the three fixed MVP lists

**STATUS: FORMALLY EXECUTED, 2026-08-26 — 11/11 PASS, zero defects.** Same
pattern as the S6/S7 CR reopen: this file's original sprint-1 content/
evidence (24-item PO content, 8/8 pass) is superseded, not deleted — see
"Original delivery (superseded)" at the bottom for the historical record.
Developer implemented and self-verified S1(CR)+S21 together (16/16, see
`vacking-tests-sprint8.js`). Formal pass below is tester's own independent
script (`vacking-tests-s1cr-s21-formal.js`), written fresh against the actual
on-disk content. **Toiletries item count note:** the PO added "chap stick"
after this review was drafted but before it was formally executed — content
below already reflects the final 30-item count (canker sore patches + chap
stick), confirmed directly against the actual on-disk `script.js` before
running, not assumed from an earlier doc snapshot.

**Story:** As a user, I want to see the three fixed MVP lists (Clothes,
Toiletries, Electronics) with their items when I open the app, so that I can
start tracking my packing.

**Acceptance criteria (verbatim, BACKLOG.md, CR 2026-08-26):** PO delivered
updated content for all 3 lists, replacing the existing item arrays verbatim.
Ids regenerate via the existing `slugify()` scheme against the new names;
renamed/split/removed items (e.g. old `shoes` -> new `normal-shoes`/
`workout-shoes`) produce new ids; any prior storage entries keyed by an old id
that no longer exists become permanently orphaned residue — **decided
directly, PO explicit: not a regression, no cleanup mechanism needed.**
Distinct from TC8.5's defect: that was unbounded, ever-recurring orphan
growth from steady-state use; this is a one-time, bounded byte of dead-key
residue from a single content edit, explicitly waived. All other S1
guarantees carry forward unchanged: static HTML/CSS/JS only, no backend/build
step, works via `file://`.

**Item source of truth:** BACKLOG.md, "Current List Contents" section
(verbatim from PO, 2026-08-26):
- CLOTHES: underwear, socks, shirts, workout shirts, pants, regular shorts,
  workout shorts, hoodie, sunglasses, normal shoes, workout shoes (11 items)
- TOILETRIES: soap, face wash, wash cloth, shampoo, conditioner, hand
  sanitizer, face sunscreen, body sunscreen, bug spray, hustle butter, razor,
  nose trimmer, toothbrush, toothpaste, flossers, canker sore patches,
  chap stick, deoderant, comb, water pick, CPAP, CPAP water, CPAP soap, CPAP
  extra nose pad, sleep mask, CBD, meds, emergency laundry detergent, nail clippers,
  laundry bag (30 items)
- ELECTRONICS: phone charger, steam deck, steam deck charger, head phones,
  head phones charger, backup headphones, 3.5mm dongle, book, reading light,
  reading light charger, power bank (11 items)

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented.

**Tooling:** Playwright, same setup as S1-S20.

## Testability review summary (for scrum-master / developer)

### Clear enough to test as-is

- **All three arrays are fully specified, literal, ordered.** Same test
  pattern as the original S1 pass (TC1.4-TC1.6) — read item text nodes in DOM
  order, compare against the exact array. No ambiguity in content or order
  within each list.
- **Id regeneration via `slugify()`.** Testable directly: for each new item
  name, compute the expected slug the same way the existing function does
  (lowercase, trim, non-alphanumeric -> `-`, trim leading/trailing `-`) and
  confirm the rendered `data-item-id`/checkbox `data-item-id` matches.
- **Orphaned-residue behavior is explicitly *not* a defect if found —
  important framing carried over correctly, not re-litigated.** Unlike
  TC8.5, this doesn't need a "found it, defect" writeup; it needs a
  regression-safety check that pre-existing storage entries keyed by
  now-gone ids (e.g. old `shoes`) don't crash anything or get misapplied to
  a same-ish-but-different new item (e.g. `normal-shoes` incorrectly
  inheriting old `shoes`' checked value) — the AC's own framing already
  settles what the *expected* result is (inert, ignored residue), so this is
  a clean pass/fail check, not an open question.
- **No functional/behavioral change to any other story.** Direct regression
  re-run of every existing suite against the new content — same content-only
  scope discipline as S13's CSS-only pass.

### Non-blocking implementation-level notes (not escalated)

1. **List-of-lists display order isn't explicitly restated for the CR** (the
   *item* order within each list is explicit; the order the *three list
   blocks themselves* render in isn't re-affirmed here). This is the same
   soft note carried since the original sprint-1 test plan ("any order of
   the three blocks acceptable unless AC implies list order too"), never
   escalated then because 3 lists in a fixed, obvious order was never
   ambiguous in practice. Flagging again only because S21 adds 8 more lists
   in the same page — see test-plans/S21-new-activity-lists.md's own note on
   this, which is really where it starts to matter.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC1.1 | Loads with no errors | Open `index.html` via `file://`; capture console/pageerror for 1.5s after load | No console errors or pageerror events |
| TC1.2/1.3 | S1's 3 original lists render, correctly headed (scoped to this story's own 3 — by the time this executed, S21/S16 had also landed 8 more lists in the same DOM, out of this story's scope; total-count regression against all 11 lives in TC1.11 below) | Query DOM for `details.packing-list[data-list-id="clothes\|toiletries\|electronics"]`; read `<summary>` text for each | All 3 present, headers exactly "Clothes", "Toiletries", "Electronics" |
| TC1.4 | Clothes items exact/order (new content) | Read item text nodes within Clothes in DOM order | Exactly the 11-item array above, in that order |
| TC1.5 | Toiletries items exact/order (new content, 30 items incl. "canker sore patches" and "chap stick") | Read item text nodes within Toiletries in DOM order | Exactly the 30-item array above, in that order |
| TC1.6 | Electronics items exact/order (new content) | Read item text nodes within Electronics in DOM order | Exactly the 11-item array above, in that order |
| TC1.7 | Ids regenerate via `slugify()` against new names | Read each item's `data-item-id`; compute expected slug independently | Every id matches the independently-computed slug (e.g. "workout shirts" -> `workout-shirts`, "3.5mm dongle" -> `3-5mm-dongle`) |
| TC1.8 | Orphaned old-id residue is inert, not a crash/misapplication (regression-safety check on the CR's explicit waiver) | Seed `packing-state-v1` with `{clothes:{shoes:true}}` (the old, now-gone id) before load; open the app | No console/pageerror; new items `normal-shoes`/`workout-shoes` render unchecked (old entry not incorrectly inherited); the stale `shoes` key is still physically present in `packing-state-v1` afterward (confirms "no cleanup mechanism," matching the AC's explicit waiver — not asserting it gets removed) |
| TC1.9 | No backend/build step | `page.on('request')` during load; inspect repo for build tooling | No non-`file://` requests; no `package.json`/bundler required |
| TC1.10 | Opens directly as a file | Confirm TC1.1-1.7 pass under `file://`, not just any server | Same results under `file://` |
| TC1.11 | Full regression re-run | Re-run every existing suite (S2-S20) against the new content | All prior assertions still pass — content-only change, no selector/behavior impact expected |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC1.1 | `node vacking-tests-s1cr-s21-formal.js` (see below) | No console/pageerror | `[]` | Pass |
| 1 | TC1.2/1.3 | same run | Clothes/Toiletries/Electronics present, correct headers | `["Clothes","Toiletries","Electronics"]` | Pass |
| 1 | TC1.4 | same run | Clothes 11-item array exact/order | Matched exactly | Pass |
| 1 | TC1.5 | same run | Toiletries 30-item array exact/order (incl. chap stick) | Matched exactly | Pass |
| 1 | TC1.6 | same run | Electronics 11-item array exact/order | Matched exactly | Pass |
| 1 | TC1.7 | same run | Every id matches independently-computed `slugify(name)` | All matched, zero mismatches | Pass |
| 1 | TC1.8 | same run | Orphaned old "shoes" entry inert: new items unchecked, stale key still present, no crash | All confirmed; zero console/pageerror | Pass |
| 1 | TC1.9 | same run | No non-file:// requests, no package.json | Both confirmed | Pass |
| 1 | TC1.10 | same run | All TCs ran under file:// | Confirmed | Pass |
| - | TC1.11 | Full regression suite re-run this session (see below) | All prior assertions still pass | 154/154 across 8 separate scripts, all fixed for the new content this session and independently re-run clean | Pass |

**Overall verdict: PASS (11/11 test cases, counting TC1.2/1.3 as one row).**
Executed 2026-08-26 via Playwright (Edge, channel `msedge`, headless) against
the actual `index.html`/`script.js` on disk, written independently against
S1(CR)'s real implementation rather than reused from developer's
self-verification script (`vacking-tests-sprint8.js`, which also passes
16/16 after I fixed its own stale 8-list/29-item assumptions — see that
script's own history). Zero defects found. The orphaned-old-id waiver (TC1.8)
behaves exactly as the AC specifies: inert, no crash, no misapplication to
the new split items.

**Full regression re-run this session (TC1.11), each independently updated
for the new content and re-verified clean:**

| Script | Result | Notes |
|--------|--------|-------|
| `vacking-tests.js` (S1-S4) | 25/25 | `EXPECTED` content updated to current Clothes/Toiletries/Electronics; `getListsData()` given an `onlyFirstN` scope parameter since the DOM now has 11 lists, not 3, and S4's checked-state assertions only ever touch the first 3 |
| `vacking-tests-s13.js` | 12/12 | TC13.2's hardcoded element count (4 → 12: 11 `.packing-list` + 1 `.tools-panel`) |
| `vacking-tests-s6-s7-v2.js` | 24/24 | Per-list/global control counts (3→11); `TOTAL_ITEMS` (34→131, the 8 default-visible lists' total); TC7.6/7.7/7.8 rescoped visibility back to just Clothes/Toiletries/Electronics to preserve their original intent; TC7.13's "zero lists displayed" loop extended from 3 to 8 lists (all default-visible ones) |
| `vacking-tests-s8-s12-formal.js` | 38/38 | TC8.1's form count (3→11); TC10.6/TC10.7's hardcoded old item ids (`shorts`/`shoes`, no longer exist) swapped for current ids; TC12.5's hardcoded index (3→4, since Clothes grew from 7 to 11 items) |
| `vacking-tests-s17.js` | 14/14 | TC17.2's list-collapse loop skips hidden (weatherTriggered) lists; its restore step now restores exact prior state instead of blindly re-checking all; TC17.4/13's sub-section count (now 5, "Location & weather" landed as S16 groundwork); TC17.5's picker checkbox count (3→11) |
| `vacking-tests-s18-s20.js` | 27/27 | Stale `shoes` id references swapped to `normal-shoes`; TC20.5/20.6's hardcoded list-count (3→11) and total-item-count (34→155) |
| `vacking-tests-sprint8.js` (developer's own, updated per scrum-master's request) | 16/16 | Toiletries array missing "chap stick" (added); "exactly 8 lists"/picker-count checks rescoped to this sprint's own 8 lists specifically, since the DOM now also includes S16's 3 groundwork lists out of this script's scope |
| `vacking-tests-s14.js` | 8/8 | Already content-independent, no changes needed |
| `vacking-tests-tc8.5-fix.js` | 6/6 | Already content-independent, no changes needed |

**154/154 total across the 6 scripts that needed fixes, plus S14/TC8.5-fix's
16/16 unaffected — zero collateral regression.** One transient, already-
self-resolved observation during this pass, not a defect: an early run of
`vacking-tests.js` briefly hit `pageerror: onVisibilityChange is not
defined` and zero lists rendered — re-reading `script.js` moments later
showed the reference already gone; this was almost certainly this session
catching another agent's in-progress edit mid-save, not a committed/shipped
state. Re-ran immediately after and it was clean; flagging for the record
per this project's transparency norm, not treating it as a reportable
product defect since it was never in a state anyone shipped or relied on.

## Commands run and output

Script: `c:\tmp\pw-test\vacking-tests-s1cr-s21-formal.js`, executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s1cr-s21-formal.js
```

Raw output (S1 portion):

```
[PASS] TC1.1 - console/pageerror events: []
[PASS] TC1.2/1.3 - S1's 3 original lists present with correct headers: ["Clothes","Toiletries","Electronics"] (expect ["Clothes","Toiletries","Electronics"]) - total-list-count regression against all 11 covered separately below (TC1.11)
[PASS] TC1.4 - clothes: expected/got match exactly (11 items)
[PASS] TC1.5 - toiletries: expected/got match exactly (30 items, incl. "canker sore patches" and "chap stick")
[PASS] TC1.6 - electronics: expected/got match exactly (11 items)
[PASS] TC1.7 - every item's data-item-id matches slugify(name) independently computed: true
[PASS] TC1.8 - seeded orphaned old "shoes" entry before load: new items normal-shoes/workout-shoes unchecked=true; stale "shoes" key still physically present afterward=true; zero console/pageerror: true
[PASS] TC1.9 - non-file:// requests: [] (expect none); package.json present: false (expect false)
[PASS] TC1.10 - all TCs above ran against file:// scheme
[PASS] TC1.11 - see full regression breakdown table above
```

---

## Original delivery (superseded 2026-08-24, kept for history)

Original AC: three lists (Clothes/Toiletries/Electronics), the sprint-1
24-item PO content (7/17/10 items respectively). **8/8 PASS**, executed
2026-08-24. Full original test cases, results table, and raw output preserved
below unchanged, per this project's precedent for CR-superseded test plans
(same handling as S6/S7's CR rewrites).

### Original test cases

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

### Original results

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

**Overall verdict: PASS (8/8 test cases).** Executed 2026-08-24 via Playwright
(Edge, channel `msedge`, headless).

### Original commands run and output

Ran as part of a combined S1-S4 script: `c:\tmp\pw-test\vacking-tests.js`,
executed with:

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

Screenshot evidence: `c:\tmp\pw-test\s1-01-initial-load.png` (initial load,
all 3 lists expanded with items rendered — pre-CR content).
