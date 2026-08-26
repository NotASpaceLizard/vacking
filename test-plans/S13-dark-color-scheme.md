# Test Plan — S13: Dark color scheme

**STATUS: FINALIZED.** All 3 remaining ambiguities were resolved by developer
(2026-08-26, post-implementation report) with concrete selectors/values — see
"Testability review summary" below. Verified against the actual `style.css` on
disk before finalizing (developer's reported values matched the CSS custom
properties and rules exactly). Same pattern as S5: main/PO steer the requirement,
developer confirms concrete selectors/values, tester finalizes exact assertions.

**Story:** As a user, I want the app to use a dark color scheme, so that it's
easier on the eyes and matches the look of the PO's other projects.

**Acceptance criteria (verbatim, BACKLOG.md, as amended 2026-08-26 per developer
sanity check):** Entire app (`index.html`/`style.css`) uses the PO's established
dark palette, reusing these exact values verbatim (no new colors invented): page
background `#1a1a1a`; card/list-section background `#2a2a2a`; border `#555`
(single confirmed value, not a range); body text `#ddd`; links/headers/buttons
accent `#4da6ff`; muted/secondary text `#999`. Applies across all existing UI,
including S5-S7 controls (visibility panel, per-list and global check-all/uncheck-all
buttons) and S3's checked-item treatment — the old `opacity: 0.55` dim is replaced
with an exact `#999` text color (combined with the existing line-through), giving
an objective computed-style assertion instead of a visual judgment call. `:root`'s
`color-scheme` changes from `light dark` to `dark`. Dark-only by default; no
light/dark toggle. No functional/behavioral change to any existing story — CSS-only;
`index.html` unchanged, so all existing S1-S12 selectors still apply.

**Deliverable under test:** `index.html`/`style.css` (no `script.js` behavior
change expected), opened via `file://` URL.

**Tooling:** Playwright, same setup as S1-S7. Color assertions via
`getComputedStyle()` read through `page.evaluate()`, comparing resolved
`rgb(...)` values against the palette's hex values (converted once, e.g.
`#1a1a1a` = `rgb(26, 26, 26)`). The originally-qualitative dim-treatment clause
was resolved by developer as an exact `#999` color (see TC13.8), so no
contrast-ratio math is needed — every TC below is a straight exact-match
assertion. Regression: re-run the existing S1-S4 (`vacking-tests.js`) and S5-S7
(`vacking-tests-s5-s7.js`) suites unmodified against the themed build.

## Testability review summary (for scrum-master)

**Resolved by developer's 2026-08-26 sanity check (no longer open):**
- Border: single confirmed value `#555` (was an ambiguous range) — now a
  straight exact-match assertion (TC13.7).
- Checked-item dim treatment: exact `#999` text color replacing `opacity: 0.55`
  (was a qualitative "must remain legible" clause with no threshold) — now a
  straight exact-match assertion (TC13.8), no contrast-ratio math needed.
  QUESTIONS.md's S13 testability-gap entry updated to Answered accordingly.
- `color-scheme`: confirmed changing from `light dark` to `dark` — now a hard
  requirement (TC13.10), not just a flagged loose end.
- Scope: CSS-only, `index.html` unchanged — no new selectors, all S1-S12
  selectors still apply. Confirms TC13.12's regression approach (rerun existing
  suites unmodified) is sufficient.

**Clear enough to test as-is:** page background, card/list-section background,
body text color, `<h1>` accent color, border color, checked-item dim color,
`color-scheme` value, "no new colors invented," "dark-only / no toggle," and the
full functional-regression requirement.

**Resolved by developer's post-implementation report (2026-08-26), confirmed
against actual `style.css`:**
1. **"Buttons" accent — TEXT color.** All `button` elements (`.list-controls
   button` per-list check/uncheck-all AND `.global-controls button` global
   check/uncheck-all) get `color: var(--accent)` = `#4da6ff`; `background` stays
   `transparent`; `border-color` is `var(--border)` = `#555`. Confirmed in
   `style.css`'s `button { ... }` rule.
2. **"Headers" scope — `<summary>` elements do NOT count.** `.packing-list
   summary` (list names) and `.list-picker summary` ("Show lists") have no color
   rule of their own, so they inherit body text `#ddd`. Only `header h1` gets the
   accent. Confirmed: no `color` property on either summary rule in `style.css`,
   and an explicit `color: var(--accent)` on `header h1`.
3. **"Muted/secondary text" — also applies to `.empty-state`.** `.empty-state`'s
   old `opacity: 0.75` was replaced with `color: var(--text-muted)` = `#999`
   directly, making "muted text = `#999`" one consistent computed-style-testable
   rule app-wide (checked items and the empty-state message both use it) rather
   than opacity in one place and color in another. Confirmed in `style.css`.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC13.1 | Page background exact hex | Read computed `background-color` of `<body>` (or `<html>`, whichever ends up styled) | Resolves to `#1a1a1a` (`rgb(26, 26, 26)`) |
| TC13.2 | Card/list-section background exact hex | Read computed `background-color` of each `.packing-list` section and the `.list-picker` | All resolve to `#2a2a2a` (`rgb(42, 42, 42)`) |
| TC13.3 | Body text exact hex | Read computed `color` of an unchecked item's `.item-name` and general body text | Resolves to `#ddd` (`rgb(221, 221, 221)`) |
| TC13.4 | Accent color on `<h1>` | Read computed `color` of the `<h1>` | Resolves to `#4da6ff` (`rgb(77, 166, 255)`) |
| TC13.5 | Accent color on buttons (text, not background/border) | Read computed `color`, `background-color`, `border-color` of a per-list `Check all`/`Uncheck all` button and a global-controls button | `color` resolves to `#4da6ff` (`rgb(77, 166, 255)`); `background-color` stays `transparent`/`rgba(0, 0, 0, 0)`; `border-color` resolves to `#555` (`rgb(85, 85, 85)`) |
| TC13.6 | Header-accent scope excludes `<summary>` elements | Read computed `color` of `.packing-list summary` (a list name) and `.list-picker summary` ("Show lists"); compare against `<h1>` | Both `<summary>` elements resolve to `#ddd` (`rgb(221, 221, 221)`, body text) — NOT the accent; `<h1>` alone resolves to `#4da6ff` |
| TC13.7 | Border color exact hex | Read computed `border-color` of `.packing-list`, `.list-picker`, and `button` | All resolve to `#555` (`rgb(85, 85, 85)`) |
| TC13.8 | Checked-item dim treatment exact hex | Check an item; read computed `color` and `text-decoration-line` of its `.item-name` | `color` resolves to `#999` (`rgb(153, 153, 153)`); `text-decoration-line` still includes `line-through` (regression check on S3's AC, now via exact color instead of opacity) |
| TC13.9 | Muted/secondary text exact hex, non-checked-item usage | Read computed `color` of `.empty-state` (with all lists deselected so it's visible) | Resolves to `#999` (`rgb(153, 153, 153)`) — same value/rule as the checked-item treatment (TC13.8), confirming one consistent muted-text pattern app-wide |
| TC13.10 | Dark-only, no toggle, color-scheme | Inspect DOM for any theme-toggle control; read `:root`'s `color-scheme` value | No toggle control exists anywhere in the DOM; `color-scheme` resolves to `dark` (not `light dark`) |
| TC13.11 | No new colors invented | Enumerate computed `background-color`/`color`/`border-color` across every themed element (body, cards, buttons, text, borders) | Every distinct value maps to one of the 6 approved hexes (or a documented derived value, e.g. a hover-state alpha overlay) — nothing outside the approved palette |
| TC13.12 | No functional/behavioral regression | Re-run `node vacking-tests.js` (S1-S4) and `node vacking-tests-s5-s7.js` (S5-S7) unmodified against the themed build | All 50 prior assertions (25 + 25) still pass, zero console/pageerror events — proves this was a CSS-only change; `index.html` unchanged means no selector updates needed in either script |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC13.1 | `node vacking-tests-s13.js` (see below) | Page bg = `#1a1a1a` | `body background-color: rgb(26, 26, 26)` | Pass |
| 1 | TC13.2 | same run | Card bg = `#2a2a2a` (3 lists + picker) | All 4 resolve to `rgb(42, 42, 42)` | Pass |
| 1 | TC13.3 | same run | Body text = `#ddd` | body + unchecked item-name both `rgb(221, 221, 221)` | Pass |
| 1 | TC13.4 | same run | `<h1>` accent = `#4da6ff` | `rgb(77, 166, 255)` | Pass |
| 1 | TC13.5 | same run | Button text = accent; bg transparent; border = `#555` | per-list + global buttons both `{color: rgb(77,166,255), backgroundColor: rgba(0,0,0,0), borderColor: rgb(85,85,85)}` | Pass |
| 1 | TC13.6 | same run | `<summary>` elements NOT accent, stay `#ddd` | list `<summary>` and picker `<summary>` both `rgb(221, 221, 221)`; `<h1>` confirmed still `rgb(77, 166, 255)` for contrast | Pass |
| 1 | TC13.7 | same run | Border = `#555` | all 12 sampled elements (3 lists + picker + 8 buttons) = `rgb(85, 85, 85)` | Pass |
| 1 | TC13.8 | same run | Checked-item color = `#999`, line-through retained | `{color: "rgb(153, 153, 153)", textDecorationLine: "line-through"}` | Pass |
| 1 | TC13.9 | same run | `.empty-state` color = `#999` | `rgb(153, 153, 153)` | Pass |
| 1 | TC13.10 | same run | No toggle control; `color-scheme` = `dark` | `theme-toggle-like controls: []`; `color-scheme: "dark"` | Pass |
| 1 | TC13.11 | same run | No colors outside approved palette | Distinct values found: `["rgb(221,221,221)","rgb(26,26,26)","rgb(77,166,255)","rgba(0,0,0,0)","rgb(42,42,42)","rgb(85,85,85)","rgb(153,153,153)"]`; unapproved: `[]` | Pass |
| 2 | TC13.12 | `node vacking-tests.js` + `node vacking-tests-s5-s7.js` against the themed build | All 50 prior assertions still pass, zero console/pageerror | S1-S4: 25/25 pass. S5-S7: 26/26 pass (25 official TCs + 1 auxiliary error-check). Zero console/pageerror in either run. See tooling note below. | Pass |

**Overall verdict: PASS (12/12 test cases).** Executed 2026-08-26 via Playwright (Edge, channel `msedge`, headless). Zero console/pageerror events across all S13 scenarios. Zero product defects found.

**Tooling note on TC13.12 (transparency, not a defect):** the first regression run of `vacking-tests.js` crashed with `TypeError: Cannot read properties of null (reading 'textContent')` and later a click timeout. Root cause: that script's DOM queries used the unscoped selector `#lists > details`, written during sprint 1 before S5 existed. Since S5, `#lists > details` also matches the `.list-picker` `<details>` (a sibling under `#lists`), whose `<li>` markup has no `.item-name` span and whose checkbox has no `data-item-id` — the script's own bug, not the app's. This selector was never re-run against a post-S5 build until now. Fixed by scoping all four occurrences to `#lists > details.packing-list` (matching the pattern already used correctly in `vacking-tests-s5-s7.js`/`vacking-tests-s13.js`). Re-ran clean: 25/25. No index.html/script.js/style.css change involved — pure test-tooling maintenance, flagged to scrum-master for visibility since the sprint 1 evidence in test-plans/S1-S4*.md predates this fix (that evidence was accurate for its own point in time, before S5's structural change).

## Commands run and output

Script: `c:\tmp\pw-test\vacking-tests-s13.js`, executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s13.js
```

Raw output:

```
[PASS] TC13.1 - body background-color: rgb(26, 26, 26) (expect rgb(26, 26, 26))
[PASS] TC13.2 - background-color of 3x .packing-list + .list-picker: ["rgb(42, 42, 42)","rgb(42, 42, 42)","rgb(42, 42, 42)","rgb(42, 42, 42)"] (expect all rgb(42, 42, 42))
[PASS] TC13.3 - body color: rgb(221, 221, 221), unchecked item-name color: rgb(221, 221, 221) (expect both rgb(221, 221, 221))
[PASS] TC13.4 - h1 color: rgb(77, 166, 255) (expect rgb(77, 166, 255))
[PASS] TC13.5 - per-list button style: {"color":"rgb(77, 166, 255)","backgroundColor":"rgba(0, 0, 0, 0)","borderColor":"rgb(85, 85, 85)"}, global button style: {"color":"rgb(77, 166, 255)","backgroundColor":"rgba(0, 0, 0, 0)","borderColor":"rgb(85, 85, 85)"} (expect color=rgb(77, 166, 255), borderColor=rgb(85, 85, 85), backgroundColor=transparent)
[PASS] TC13.6 - list <summary> color: rgb(221, 221, 221), picker <summary> color: rgb(221, 221, 221) (expect both rgb(221, 221, 221), NOT accent); h1 (for contrast) = rgb(77, 166, 255)
[PASS] TC13.7 - border-color across .packing-list/.list-picker/button (n=12): all rgb(85, 85, 85)? true - sample: ["rgb(85, 85, 85)","rgb(85, 85, 85)","rgb(85, 85, 85)"]
[PASS] TC13.8 - checked item-name style: {"color":"rgb(153, 153, 153)","textDecorationLine":"line-through"} (expect color=rgb(153, 153, 153), text-decoration-line includes line-through)
[PASS] TC13.9 - .empty-state color: rgb(153, 153, 153) (expect rgb(153, 153, 153), same as checked-item treatment)
[PASS] TC13.10 - theme-toggle-like controls found: [] (expect none); :root color-scheme: "dark" (expect "dark")
[PASS] TC13.11 - distinct color/background/border values found: ["rgb(221, 221, 221)","rgb(26, 26, 26)","rgb(77, 166, 255)","rgba(0, 0, 0, 0)","rgb(42, 42, 42)","rgb(85, 85, 85)","rgb(153, 153, 153)"]; unapproved (outside the 6-hex palette + transparent/hover-overlay): [] (expect empty)
[PASS] TC13.errors - console/pageerror across full S13 run: []

=== S13 SUMMARY ===
12/12 passed
```

Regression suites (TC13.12), after the tooling fix described above:

```
cd /c/tmp/pw-test && node vacking-tests.js
=== SUMMARY ===
25/25 passed

cd /c/tmp/pw-test && node vacking-tests-s5-s7.js
=== SUMMARY ===
26/26 passed
```

Screenshot evidence: `c:\tmp\pw-test\s13-01-empty-state-dark.png` (empty state, dark theme, `#999` text — TC13.9), `c:\tmp\pw-test\s13-02-full-page-dark.png` (full page, all 3 lists, dark theme applied throughout — general visual sanity check alongside TC13.10).
