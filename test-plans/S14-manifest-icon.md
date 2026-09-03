# Test Plan — S14: Home-screen manifest + suitcase icon

**STATUS: DONE — formally executed 2026-08-26, PASS (8/8 test cases), zero
defects.** [Doc-sync correction, 2026-09-03, QA finding R9: frozen at
"testability review in progress, NOT finalized" despite a completed,
passing Results table below — fixed to match the real state.] New story,
sprint 4. AC below is already concrete on the values that matter (exact emoji,
exact `#1a1a1a` color, which link tags are required), so most test cases are
fully specified from the AC alone; a couple of schema-level details are marked
`[OPEN]` pending developer's implementation (adapting `veather/manifest.json`'s
technique), same pattern as S13.

**Story:** As a user, I want the app to have a proper home-screen icon (a
suitcase emoji), so that it looks like a real app when I save it to my phone's
home screen instead of showing a generic browser icon.

**Acceptance criteria (verbatim, BACKLOG.md, 2026-08-26):** A `manifest.json` is
created and linked from `index.html` via `<link rel="manifest">`; its icon is an
SVG containing the 🧳 emoji as centered text (no build step/image tooling
required — SVG icons are natively supported by manifest.json on Android/Chrome);
an `apple-touch-icon` `<link>` tag is also added in `index.html` for iOS "Add to
Home Screen" reliability; manifest's `theme_color` and `background_color` are set
to `#1a1a1a` to match S13's dark palette; a PNG fallback (in case SVG doesn't
render well on older iOS) is explicitly a follow-up, not required for MVP; no
change to existing app functionality — purely additive.

**Technical notes (BACKLOG.md, relayed 2026-08-26):** sibling project
`veather/manifest.json` has a confirmed-working technique — icon embedded as an
inline SVG data-URI (emoji rendered as centered SVG `<text>` over a solid
`<rect>` background), no build step/image tooling needed; same technique adapted
for 🧳; veather's example already uses `#1a1a1a`, matching S13, so no color
translation needed.

**Deliverable under test:** new `manifest.json` at repo root + additive changes
to `index.html`'s `<head>`. Not yet implemented as of this draft. Independent of
S6/S7's reopen (per BACKLOG.md sequencing note: "straightforward, low-risk,
independent of everything else") — can land and be tested in either order within
sprint 4.

**Tooling:** Playwright for DOM/regression checks, plus direct Node `fs` reads
for `manifest.json`'s own content (see note below) — same setup as S1-S13
otherwise.

**Note on file:// fetch reliability:** S1's test plan flagged that ES module
scripts can hit CORS-like restrictions under `file://`; the same family of
restriction can affect an in-page `fetch('manifest.json')` call under `file://`
depending on browser/flags. To avoid that flakiness entirely, `manifest.json`'s
*content* is verified by reading the file directly from disk with Node's `fs`
module (same process already used to drive Playwright), not by asking the loaded
page to fetch it. The `<link>` tags in `index.html` are still verified via the
live DOM (`document.querySelector`), since that's just static markup parsing and
not subject to the same fetch restriction.

## Testability review summary (for scrum-master)

**Fully specified, testable as written:** `manifest.json` exists and is valid
JSON; `theme_color`/`background_color` exactly `#1a1a1a`; the emoji in the SVG
icon is exactly 🧳 (not a placeholder or wrong character); the required `<link>`
tags exist in `index.html`'s `<head>`; no new build step or binary image asset
introduced; the change is purely additive (zero functional/console regression
across the full existing suite).

**Still open — 2 schema-level details, pending developer's `veather`-derived
implementation (not blocking test-plan drafting, same as S13's pattern):**
1. **Exact `icons[]` entry schema** — `sizes` value convention (e.g. `"any"` vs.
   an explicit `WxH`) isn't specified by the AC. TC14.4 checks for *a* `sizes`
   value being present and non-empty rather than a specific string, until
   developer's concrete `veather`-adapted entry exists to compare against.
2. **Exact `apple-touch-icon` href target** — likely the same inline SVG data-URI
   reused from the manifest, but could be a separate reference. TC14.6 checks for
   a non-empty, well-formed href rather than a specific value. Note: the AC
   itself acknowledges this tag is "for iOS reliability" with imperfect coverage
   until a PNG fallback (explicitly out of scope) exists — so an iOS version that
   doesn't render the SVG icon well is a known/accepted limitation per the AC,
   not something to fail a test case over; TC14.6 only checks the tag and a
   plausible href exist, not actual on-device iOS rendering (out of reach for
   Playwright/Chromium anyway).

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC14.1 | `manifest.json` exists and is valid | Read `manifest.json` from disk via Node `fs`; `JSON.parse` it | File exists at repo root; parses with no exception |
| TC14.2 | Linked from `index.html` via `<link rel="manifest">` | Query the loaded page's DOM for `link[rel="manifest"]` | Exactly one such tag exists, `href` resolves to `manifest.json` |
| TC14.3 | Icon is an SVG containing exactly the 🧳 emoji, centered text | From the parsed manifest, find an `icons[]` entry whose `src` is a `data:image/svg+xml` URI; decode it | The decoded SVG contains a `<text>` element (or equivalent) whose content is exactly the 🧳 codepoint — not a different emoji, not missing/garbled |
| TC14.4 `[OPEN: sizes convention]` | Icon entry has required manifest fields | Same `icons[]` entry | `type` is `image/svg+xml`; a `sizes` value is present and non-empty (exact convention TBD, see Open items) |
| TC14.5 | `theme_color`/`background_color` match S13's palette | From the parsed manifest | Both resolve to exactly `#1a1a1a` |
| TC14.6 `[OPEN: href target]` | `apple-touch-icon` link tag present | Query the loaded page's DOM for `link[rel="apple-touch-icon"]` | Exactly one such tag exists with a non-empty, well-formed `href` (exact target TBD, see Open items) |
| TC14.7 | No new build step / image tooling | Inspect repo for any newly-added binary image files (`.png`/`.ico`/etc.) alongside this change; confirm the icon is fully inline (data-URI) or otherwise text-based | No new binary image asset committed; icon technique matches the "no build step/image tooling" AC clause |
| TC14.8 | Purely additive — no functional/console regression | Load `index.html` after the change; capture console/pageerror for the same duration as prior sprints' TC1.1-style checks; re-run the full existing regression suite (S1-S4, S5, S6/S7 in whatever form has landed by execution time this sprint, S13) unmodified | Zero console/pageerror on load; all prior assertions still pass — confirms nothing outside `<head>` additions and the new `manifest.json` file changed |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC14.1 | `node vacking-tests-s14.js` (see below) | `manifest.json` exists, valid JSON | Read + `JSON.parse`'d with no exception | Pass |
| 1 | TC14.2 | same run | `<link rel="manifest">` present, correct href | Exactly 1 tag, `href="manifest.json"` | Pass |
| 1 | TC14.3 | same run | Icon SVG contains exactly 🧳 as centered text | Decoded SVG's `<text>` content is exactly U+1F9F3 | Pass |
| 1 | TC14.4 | same run | Icon entries have `type=image/svg+xml` + non-empty `sizes` | `[{"type":"image/svg+xml","sizes":"192x192"},{"type":"image/svg+xml","sizes":"512x512"}]` | Pass |
| 1 | TC14.5 | same run | `theme_color`/`background_color` = `#1a1a1a` | Both exactly `"#1a1a1a"` | Pass |
| 1 | TC14.6 | same run | `apple-touch-icon` link present, well-formed href | Exactly 1 tag, non-empty `data:image/svg+xml` href | Pass |
| 1 | TC14.7 | same run | No new build step / binary image asset | No `.png`/`.ico`/etc. in repo root; no `package.json` | Pass |
| 2 | TC14.8 | same run + full regression re-run (see below) | Purely additive — zero console/pageerror, zero functional regression | Zero console/pageerror on load; full regression suite (S1-S4: 25/25, S13: 12/12, S6/S7 v2: 24/24) all pass | Pass |

**Overall verdict: PASS (8/8 test cases).** Executed 2026-08-26 via Playwright
(Edge, channel `msedge`, headless) + direct Node `fs` reads for `manifest.json`
content. Zero console/pageerror events. Zero defects found. Both `[OPEN]` schema
details from the draft resolved exactly per developer's stated plan (`sizes`
"192x192"/"512x512"; `apple-touch-icon` reuses the same inline SVG data-URI as
the manifest icons) — verified against the actual `index.html`/`manifest.json`
on disk before writing the test script, no surprises.

**Note on TC14.8's regression baseline:** by the time S14 executed, S6/S7's
rework had already landed in the same sprint, so the *current* regression
baseline is `vacking-tests.js` (S1-S4) + `vacking-tests-s13.js` (S13) +
`vacking-tests-s6-s7-v2.js` (S6/S7, current AC) — not the older
`vacking-tests-s5-s7.js`, which asserts the now-superseded two-button design and
is expected to fail if run (that's not a TC14.8 regression, it's a test asserting
an AC that no longer exists, same as the old test-plan evidence preserved in
`SPRINT_LOG.md`'s sprint 2 entry).

## Commands run and output

Script: `c:\tmp\pw-test\vacking-tests-s14.js`, executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s14.js
```

Raw output:

```
[PASS] TC14.1 - manifest.json read+parsed: true
[PASS] TC14.2 - <link rel="manifest"> tags found: [{"href":"manifest.json"}] (expect exactly 1, href="manifest.json")
[PASS] TC14.3 - decoded SVG icon contains the exact 🧳 (U+1F9F3) codepoint inside a <text> element: true
[PASS] TC14.4 - icons[] entries: [{"type":"image/svg+xml","sizes":"192x192"},{"type":"image/svg+xml","sizes":"512x512"}] (expect every entry type="image/svg+xml" with a non-empty sizes string)
[PASS] TC14.5 - manifest theme_color="#1a1a1a", background_color="#1a1a1a" (expect both "#1a1a1a")
[PASS] TC14.6 - <link rel="apple-touch-icon"> tags found: [{"href":"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'..."}] (expect exactly 1, non-empty data:image/svg+xml href)
[PASS] TC14.7 - repo root binary image files: [] (expect none); package.json present: false (expect false) - icon is fully inline SVG data-URI, no build step introduced
[PASS] TC14.8-load - console/pageerror on load with manifest+apple-touch-icon links present: []

=== S14 SUMMARY (own TCs) ===
8/8 passed
```

Regression suites (part of TC14.8), after fixing one stale selector in
`vacking-tests-s13.js` (TC13.5 was filtering per-list/global buttons by their old
static label text `"Check all"`, which no longer exists post-S6/S7-rework — same
category of staleness as the `#lists > details` fix during S13's own execution;
selecting the lone button directly instead, since there's only one per control
now):

```
cd /c/tmp/pw-test && node vacking-tests.js
=== SUMMARY ===
25/25 passed

cd /c/tmp/pw-test && node vacking-tests-s13.js
=== S13 SUMMARY ===
12/12 passed

cd /c/tmp/pw-test && node vacking-tests-s6-s7-v2.js
=== S6/S7 v2 SUMMARY ===
24/24 passed
```

Screenshot evidence: `c:\tmp\pw-test\s14-01-load-with-manifest.png` (full page
load with the manifest + apple-touch-icon `<link>` tags present, dark theme
intact, zero console errors).
