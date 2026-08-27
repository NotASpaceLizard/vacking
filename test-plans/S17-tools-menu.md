# Test Plan — S17: Tools menu (header dropdown; relocates S5 + S11, reserves slots for S15/S16)

**STATUS: FORMALLY EXECUTED, 2026-08-26 — 14/14 PASS, zero defects.**
Developer implemented S17 (self-verified 19/19 against this locked plan) while
Tester's TC8.5/S10 re-verification was in flight; both landed on the same
session. Formal pass below is tester's own independent script, written fresh
against the actual on-disk markup rather than reusing developer's. Both
AC-level clarifications this review originally surfaced (double-disclosure on
"Show/hide lists"; objective "not a modal" check) were resolved by main ahead
of implementation — see "Resolved by main's direct decision" below and
QUESTIONS.md — and confirmed correctly built in TC17.5/TC17.12 below.

**Story:** As a user, I want a "Tools" menu near the top of the page that gathers
secondary/settings-style features (show/hide lists, ignored items, and — once
built — trip length and weather), so that the main packing-list UI stays clean and
these features are easy to find instead of buried at the bottom of the page.

**Acceptance criteria:** see BACKLOG.md S17 row (2026-08-26 rewrite) for the full
verbatim text — not duplicated here in full given its length; key clauses are
quoted inline below where relevant to a specific finding.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Implemented and formally tested 2026-08-26 (see Results below).

**Tooling:** Playwright, same setup as S1-S16. Reuses S13's already-locked exact
computed-style assertions for palette reuse (no new contrast/color work needed,
same shortcut S13 itself took advantage of for its border/muted-text values).
New dedicated script: `c:\tmp\pw-test\vacking-tests-s17.js`.

## Testability review summary (for scrum-master / developer)

### Clear enough to test as-is

- **Button existence, placement, always-visible.** A "Tools" button exists,
  shares the same `<header>` container as the `<h1>` (concrete structural
  reading of "near the `<h1>` title," proposed below since the AC's own wording
  is spatial, not structural), and stays visible/interactable across every
  list-collapse state (S2) and every S5 visibility combination, including S5's
  zero-lists-selected empty state — the button lives outside `#lists` entirely,
  so this should hold structurally, but worth a dedicated TC rather than an
  assumption (same discipline as S13's TC13.10 "no toggle exists" check).
- **Click toggles panel open/closed.** Testable behaviorally regardless of
  final markup: before click, sub-section content not visible/interactable;
  after click, visible; second click closes it again. (Exact markup — whether
  Tools itself is a `<details>`/`<summary>`, matching S5/S11's own established
  pattern, or a button + conditionally-shown panel — is an implementation
  detail the AC already delegates to developer; either is testable the same
  way via visibility/interactability checks rather than a markup-specific
  selector.)
- **Exactly two sub-sections at launch.** Count of sub-section container
  elements inside the Tools panel === 2, labeled "Show/hide lists" and
  "Ignored items." This one assertion also covers the AC's "no placeholder/stub
  UI required now" clause for S15/S16 — a stub third sub-section would fail
  the count-of-2 check, so there's no separate ambiguity about whether a stub
  is secretly allowed.
- **Single-home guarantee.** Neither S5's list-picker nor S11's ignored panel
  renders anywhere outside the Tools container — i.e., searching the DOM
  outside Tools for another `.list-picker`/`.ignored-panel`-equivalent element
  (exact class names TBD if markup changes, but the *absence* check itself is
  objective) returns none. Directly testable, same "verify the old thing is
  really gone" discipline used when S9 promotion removes temp-item markup
  outright rather than hiding it.
- **Persistence keys unaffected.** `packing-visible-lists-v1` and
  `packing-ignored-items-v1` keep their existing name/shape/values —
  straightforward regression re-check via the same localStorage read pattern
  already used in S5's/S11's own test plans (TC5.5, TC11.*).
- **Palette reuse.** Button/panel computed `background-color`/`color`/
  `border-color` match the values S13 already locked and TC13.2/TC13.5/TC13.7
  already proved for `.list-picker` (`#2a2a2a` / `#ddd` or `#4da6ff` / `#555`)
  — no new color math needed, this is a direct reuse of existing assertions
  against a relocated element.
- **Plain text button, no icon asset.** `Tools` button's text content is
  exactly `"Tools"`; no `<img>`/`<svg>`/icon-font child — a simple DOM check.
- **Ignored-items auto-expand — first-time functional check, not a
  regression carry-forward.** **Framing correction, 2026-08-26 (scrum-master,
  after checking S11's own finalized test plan directly; independently
  confirmed here against test-plans/S11-view-ignored-items.md's TC11.1, which
  tested and passed `open === false` on fresh load requiring a manual click on
  the summary — no auto-expand exists in S11's shipped/tested behavior).**
  Auto-expand-when-non-empty (`anyIgnored` -> `.open`) is net-new code landing
  for the first time as part of S17, not a relocation of already-shipped S11
  behavior (also independently caught by Developer's own S17 sanity check,
  same root finding) — BACKLOG.md's S17 row now says so explicitly. Still
  fully testable, just categorized correctly below (TC17.7) as new
  functionality rather than "re-verify an existing pattern at a new location."
- **Regression guarantees (S2/S5/S6/S7/S10/S12 mechanics unaffected).**
  Testable by re-running the existing S1-S14 suites' *assertions* (not
  necessarily their literal scripts unmodified — see the open item below on
  selector risk) against the new build: exact-position/no-DOM-move guarantee
  for ignore/unignore, checked/customization state untouched by hide/show,
  bulk-action label recompute triggers, S2 collapse independence.

### Resolved by main's direct decision (2026-08-26)

1. **Double-disclosure risk on "Show/hide lists" — resolved to reading (b).**
   S5's list-picker is not just a `<ul>` of checkboxes; per its own finalized
   test plan (test-plans/S5-list-visibility-multiselect.md), it is itself a
   `<details>` element with its own `<summary>Show lists</summary>` trigger —
   a complete, self-contained disclosure widget. S17's AC said this gets
   "relocated here verbatim (same markup/behavior/persistence...)" under a
   "Show/hide lists" *heading*, which read literally could have meant that
   entire nested `<details>`/`<summary>` widget moves as-is (a double-click
   flow: open Tools, then click a redundant "Show lists" trigger sitting
   right under a "Show/hide lists" heading, just to see checkboxes). **Main
   decided directly (implementation/UX-detail authority, no PO escalation):
   drop S5's nested trigger.** Only the checkbox content relocates under the
   "Show/hide lists" heading; Tools' own open/close state is the only
   collapse layer now — one click (open Tools) reveals the checkboxes
   directly, no second nested toggle. See QUESTIONS.md (Answered).
2. **"Not a new modal-overlay pattern" — objective criterion approved
   verbatim.** No full-viewport backdrop/overlay element; page content
   outside the panel remains clickable/scrollable while the panel is open (no
   focus trap); panel sits in normal document flow near the header, not
   `position: fixed` centered on the viewport. Approved by main as-is, use
   directly as TC17.12's expected value. See QUESTIONS.md (Answered).

### Still open — implementation-level, non-blocking (not escalated)

These don't need a product decision; flagging so developer's own
implementation pass makes an explicit choice rather than an accidental one,
same tier as S14's "exact `icons[].sizes` convention" gap, which didn't block
that story's lock either.

1. **"Near the `<h1>` title" has no structural definition.** Proposed concrete
   reading (mirrors how S13 turned "may require a lighter shade" into an exact
   hex): Tools button and `<h1>` share the same `<header>` parent element.
   Flagging only so the *actual* test assertion (a DOM-containment check) is
   agreed rather than assumed — low risk either way, but cheap to confirm now.
2. **Sub-section heading element unspecified.** AC says "a heading plus that
   sub-section's existing content" but doesn't say what tag/element renders the
   heading. S11's own panel already uses `<h3>` for its per-list groupings
   (`.ignored-group h3`) — worth confirming whether Tools' two sub-section
   labels use a *different* heading level (e.g. `<h2>`, one level up, since
   they're now a level higher in the hierarchy than S11's internal per-list
   `<h3>` groups) to keep heading levels semantically consistent, or whether
   that distinction wasn't considered.
3. **Regression-selector risk on relocation (test-tooling note, not an AC
   gap — flagging for the record the same way TC13.12's tooling note flagged a
   stale selector).** The existing Playwright suites for S5
   (`vacking-tests-s5-s7.js`) and S8-S12 click straight into `.list-picker`'s
   and `.ignored-panel`'s own `<summary>` elements, which currently sit at
   top-level/bottom-of-page positions with no other disclosure wrapping them.
   Once nested inside Tools' own (closed-by-default) panel, those scripts will
   need an added "click Tools open first" step before the existing
   selectors become interactable — otherwise clicks land on hidden elements
   and fail, not because of an app defect but because the test scripts predate
   the relocation. This needs to happen alongside implementation (new/updated
   regression scripts), not a blocker to locking the AC itself.

## Draft test cases (finalized against the resolved decisions above — still placeholders pending implementation, same convention as every prior sprint's draft phase, e.g. S15/S16)

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC17.1 | Tools button exists, structurally "near" `<h1>` | Inspect the page header | Exactly one "Tools" button exists, sharing the same `<header>` parent as `<h1>` |
| TC17.2 | Button always visible regardless of list state | Collapse all 3 lists (S2); deselect all lists via S5 (empty state); re-select | Tools button remains visible/interactable in every state |
| TC17.3 | Click toggles panel open/closed | Click Tools; inspect panel visibility; click again | Panel visible after first click, not visible/interactable after second |
| TC17.4 | Exactly two sub-sections, correctly labeled | Open Tools panel | Exactly 2 sub-section containers exist, labeled "Show/hide lists" and "Ignored items" |
| TC17.5 | "Show/hide lists" sub-section reveals checkboxes with a single click (resolved: content-only relocation, S5's own trigger dropped) | Click Tools once; inspect the "Show/hide lists" sub-section | Checkboxes for all 3 lists are visible immediately after that one click — no second nested "Show lists" trigger/summary exists anywhere inside the sub-section |
| TC17.6 | "Show/hide lists" behavior/persistence unchanged (regression on S5) | From inside the now one-click-deep sub-section, toggle a list's visibility, reload | Same behavior as S5's existing TC5.2-TC5.8: only that list's visibility changes, persists via `packing-visible-lists-v1` unchanged, checked state untouched |
| TC17.7 | "Ignored items" sub-section auto-expands when non-empty (**new functionality, not a regression check** — S11's shipped/tested behavior per its own TC11.1 has no auto-expand; this is the first time it's built) | Ignore >=1 item (S10), open Tools | Ignored item(s) visible without any extra click beyond opening Tools itself (`anyIgnored` correctly drives `.open` on the ignored sub-section's own disclosure state) |
| TC17.8 | "Ignored items" behavior/persistence/positional guarantee unchanged (regression on S10-S12) | Ignore, unignore an item from inside the relocated panel | Same as S10-S12's existing TCs: no DOM move, `packing-ignored-items-v1` unaffected in shape, item returns to exact original position on unignore |
| TC17.9 | Single-home guarantee | Inspect DOM outside the Tools container after relocation | No second `.list-picker`-equivalent or `.ignored-panel`-equivalent element exists anywhere outside Tools |
| TC17.10 | Plain text button, no icon asset | Inspect the Tools button | `textContent` is exactly `"Tools"`; no `<img>`/`<svg>`/icon-font descendant |
| TC17.11 | Palette reuse (no new colors) | Read computed `background-color`/`color`/`border-color` of Tools button and panel | All match S13's already-established `.list-picker` values (`rgb(42,42,42)` bg, `rgb(85,85,85)` border, `rgb(221,221,221)` or `rgb(77,166,255)` text depending on element) |
| TC17.12 | Dropdown, not modal (objective criterion approved by main, 2026-08-26) | Open Tools panel; attempt to interact with page content outside it | No full-viewport backdrop/overlay element exists; page content outside the panel remains clickable/scrollable (no focus trap); panel sits in normal document flow near the header, not `position: fixed` centered on the viewport |
| TC17.13 | No placeholder/stub UI for S15/S16 | Inspect Tools panel | Exactly 2 sub-sections (same count as TC17.4) — no empty "Trip length"/"Location & weather" stub sections exist yet |
| TC17.14 | Full regression re-run | Re-run S1-S14 suites' assertions (with the Tools-open step added per the selector-risk note above) against the new build | All prior assertions still pass, zero console/pageerror |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC17.1 | `node vacking-tests-s17.js` (see below) | Tools button exists once, shares `<header>` with `<h1>` | `details.tools-panel` count=1; shares `<header>` parent with `<h1>`=true | Pass |
| 1 | TC17.2 | same run | Tools summary visible with all lists collapsed AND with all lists deselected (empty state) | True in both states | Pass |
| 1 | TC17.3 | same run | Click toggles open/closed | fresh=false, after 1st click=true, after 2nd click=false | Pass |
| 1 | TC17.4 | same run | Exactly 2 sub-sections, labeled "Show/hide lists" and "Ignored items" | count=2; `<h2>Show/hide lists</h2>` found; ignored sub-section's own `<summary>Ignored items</summary>` found | Pass |
| 1 (resolved) | TC17.5 | same run | Single click reveals checkboxes, no redundant nested "Show lists" trigger | 3 checkboxes visible after exactly 1 click; redundant-trigger count=0 | Pass |
| 1 | TC17.6 | same run | Hide-a-list behavior/persistence unchanged, checked-state independence held | Electronics hidden, persists via `packing-visible-lists-v1` across reload, unrelated checked item ("socks") untouched | Pass |
| 1 | TC17.7 | same run | Auto-expand fires on ignore (new functionality), not merely on Tools-open | `ignored-panel.open`=true immediately while Tools itself still closed; item visible with zero extra clicks once Tools opens | Pass |
| 1 | TC17.8 | same run | Ignore/unignore round-trip through relocated panel: no DOM move, storage shape unaffected | Index unchanged (3→3), hidden flips false, `packing-ignored-items-v1` entry set then cleared correctly | Pass |
| 1 | TC17.9 | same run | Single-home guarantee | Legacy `.list-picker` count=0 anywhere; `.ignored-panel` count=1, nested inside `.tools-panel`; `#lists` has no stray copy | Pass |
| 1 | TC17.10 | same run | Plain text "Tools", no icon | textContent exactly "Tools"; no img/svg/icon-class descendant | Pass |
| 1 (resolved) | TC17.11 | same run | Palette reuse, including the deliberate nested-background distinction | `.tools-panel` bg/border match old `.list-picker` values exactly; nested `.ignored-panel` bg = `--bg-page` (different from before relocation, but still one of the 6 approved hexes) | Pass |
| 1 (resolved) | TC17.12 | same run | Objective "not a modal" criteria (approved verbatim by main) | No full-viewport backdrop; unrelated item outside the panel stayed checkable while Tools was open; `position: static`, not `fixed` | Pass |
| 1 | TC17.13 | same run | No S15/S16 placeholder sub-sections | `.tools-subsection` count=2 (same as TC17.4), not 3 | Pass |
| - | TC17.14 | `vacking-tests-s17.js`'s own zero-error check, plus a full separate re-run of every prior suite (see below) | Zero console/pageerror in this script; all other suites still pass | `[]` errors in this script; S1-S4 25/25, S13 12/12, S6/S7-v2 24/24, S14 8/8, S8-S12 formal 38/38 — all clean after folding in the 3 stale-`.list-picker`-selector fixes | Pass |

**Overall verdict: PASS (14/14 test cases).** Executed 2026-08-26 via
Playwright (Edge, channel `msedge`, headless) against the actual `index.html`/
`script.js`/`style.css` on disk, written independently against S17's real
implementation rather than reused from developer's own self-verification
script. Zero defects found. Both AC-level clarifications this review
originally surfaced (double-disclosure on "Show/hide lists"; objective "not a
modal" check) were confirmed correctly built exactly as main resolved them.
Of the three implementation-level items left open (non-blocking) earlier in
this file: the sub-section heading tag question was resolved by developer to
`<h2>` (confirmed in TC17.4, keeps the page's heading hierarchy consistent
per script.js's own comment); the "near the `<h1>`" structural reading landed
on the proposed same-`<header>`-parent definition (confirmed in TC17.1); the
regression-selector risk materialized exactly as flagged and is now fixed
(see below) — nothing left open on this story.

**Regression-selector fallout, fixed as part of this pass (not a product
defect):** as anticipated in this file's own "still open" section, S17's
relocation broke the `.list-picker` selector used by three existing scripts.
Updated all three in place (documented inline in each script) rather than
leaving them stale, same "fix it where the story that broke it lands"
handling as S6/S7's CR invalidating its own predecessor scripts:
- `vacking-tests-s13.js` — `.list-picker`/`details.list-picker > summary` →
  `.tools-panel`/`details.tools-panel > summary` (TC13.2, TC13.6, TC13.7,
  TC13.9, TC13.11). Re-ran clean: **12/12**.
- `vacking-tests-s6-s7-v2.js` — `openPicker()`'s `details.list-picker` →
  `details.tools-panel`, with a `> summary` direct-child fix (an unscoped
  `summary` search now also matches the nested ignored-panel's own
  `<summary>`, tripping a Playwright strict-mode violation). Re-ran clean:
  **24/24**.
- `vacking-tests-s8-s12-formal.js` — `openPicker()`/new `openTools()` helper
  updated the same way; `openIgnoredPanel()` and three inline blocks (TC11.1,
  TC11.6, the evidence screenshot) now open Tools before reaching the
  ignored-panel's own (now-nested) `<summary>`, which is otherwise not
  visible/clickable until Tools itself is open. Re-ran clean: **38/38**
  (includes TC8.5/S10's already-confirmed fix from the earlier
  re-verification pass this same session).

Full regression baseline is re-established across the whole suite: S1-S4
(25/25), S13 (12/12), S6/S7-v2 (24/24), S14 (8/8), S8-S12 formal (38/38), and
S17's own new script (14/14) — 121/121 total, zero collateral regression from
S17's implementation.

## Commands run and output

Script: `c:\tmp\pw-test\vacking-tests-s17.js`, executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s17.js
```

Raw output:

```
[PASS] TC17.1 - details.tools-panel count: 1 (expect 1); shares <header> parent element with <h1>: true (expect true)
[PASS] TC17.2 - Tools summary visible with all 3 lists collapsed: true (expect true); after deselecting all lists (empty state shown=true), Tools summary still visible: true (expect true)
[PASS] TC17.3 - tools-panel.open: fresh=false (expect false), after 1st click=true (expect true), after 2nd click=false (expect false)
[PASS] TC17.4 - .tools-subsection count: 2 (expect 2); "Show/hide lists" <h2>: ["Show/hide lists"]; "Ignored items" sub-section's own <summary>: "Ignored items" (expect both labels present, exactly 2 sub-sections)
[PASS] TC17.13 - no placeholder/stub sub-sections for S15 (Trip length) / S16 (Location & weather) yet: .tools-subsection count = 2 (expect 2, not 3)
[PASS] TC17.5 - after exactly one click on "Tools": 3 list-picker checkboxes visible: true (expect true); redundant nested "Show lists" trigger found: 0 (expect 0)
[PASS] TC17.6 - hid Electronics from inside Tools: hidden=true (expect true); packing-visible-lists-v1 after reload=["clothes","toiletries"] (expect array without "electronics"); still hidden after reload=true (expect true); unrelated checked item ("socks") untouched by the hide=true (expect true, regression on S4/S5's independence guarantee)
[PASS] TC17.7 - after ignoring "socks": nested ignored-panel.open=true (expect true) while Tools itself was still closed=true (expect true, proves auto-expand fires on ignore, not on Tools-open); after the one click needed to open Tools, ignored item immediately visible with no further click: true (expect true)
[PASS] TC17.8 - ignore+reload+unignore from the relocated panel: packing-ignored-items-v1 set correctly ({"clothes":{"pants":true}}); "pants" original index=3, index after unignore=3 (expect identical, no DOM move); hidden after unignore=false (expect false); ignored-state after unignore={"clothes":{"pants":false}} (expect pants:false)
[PASS] TC17.9 - legacy .list-picker elements found anywhere: 0 (expect 0); .ignored-panel count: 1 (expect 1), nested inside .tools-panel: true (expect true); #lists contains a stray copy of either widget: false (expect false)
[PASS] TC17.10 - Tools trigger textContent: "Tools" (expect exactly "Tools"); icon/image descendant found: false (expect false)
[PASS] TC17.11 - .tools-panel background=rgb(42, 42, 42) (expect rgb(42, 42, 42)), border=rgb(85, 85, 85) (expect rgb(85, 85, 85)); Tools <summary> color=rgb(221, 221, 221) (expect rgb(221, 221, 221), not accent); nested .ignored-panel background=rgb(26, 26, 26) (expect rgb(26, 26, 26) - deliberate sub-panel distinction, still an approved palette value)
[PASS] TC17.12 - no full-viewport backdrop element found: true (expect true); page content outside the panel remained clickable while Tools was open (checked an unrelated item successfully): true (expect true); .tools-panel computed position=static (expect not "fixed", i.e. normal document flow)
[PASS] TC17.14-errors - console/pageerror across all S17 scenarios in this script: [] (expect none) - see accompanying full-suite re-run for S1-S4/S13/S6-S7-v2/S14/S8-S12

=== S17 SUMMARY ===
14/14 passed
```

Regression suites (TC17.14), after the three selector fixes described above:

```
cd /c/tmp/pw-test && node vacking-tests.js          -> 25/25 passed
cd /c/tmp/pw-test && node vacking-tests-s13.js      -> 12/12 passed
cd /c/tmp/pw-test && node vacking-tests-s6-s7-v2.js -> 24/24 passed
cd /c/tmp/pw-test && node vacking-tests-s14.js      -> 8/8 passed
cd /c/tmp/pw-test && node vacking-tests-s8-s12-formal.js -> 38/38 passed
```

Screenshot evidence: `c:\tmp\pw-test\s17-01-tools-open-full-state.png` (Tools
open, both sub-sections visible, an ignored item present in the auto-expanded
"Ignored items" sub-section).
