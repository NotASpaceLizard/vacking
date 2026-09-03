# QA Findings

Ruthless-sweep log for the QA role. One dated section per sweep. Findings are triaged by
severity (Critical / Real / Minor / Nitpick) but not filtered — false positives and trivial
nitpicks are an accepted cost of not missing real problems, per the PO's own explicit mandate.

QA does not edit BACKLOG.md/SPRINT_LOG.md/TEAM_LOG.md/QUESTIONS.md — findings are routed to the
Orchestrator, who decides what gets relayed to Scrum Master/Developer/Tester/PO.

---

## Sweep 1 — 2026-09-03 (first-ever QA pass, full sweep)

**Scope:** BACKLOG.md, SPRINT_LOG.md, TEAM_LOG.md, QUESTIONS.md, every file in test-plans/,
script.js (full), index.html, style.css, status.html/status.js (situational). Plus a dispatched
doc-consistency audit (all 29 test-plan files + BACKLOG.md's status table) and a live,
adversarial Playwright session against the running app (`c:\tmp\pw-test\vacking-tests-qa-adversarial.js`,
22 scenarios across groups A-I).

**Process note, stated plainly rather than glossed over:** mid-sweep, `script.js` was updated
concurrently by Developer (implementing S15's already-decided display-model redraft) while this
sweep was in progress. An early version of this report flagged "the live app still ships the
PO-rejected N-rows model" as a Real finding — that was accurate at the moment it was written, and
became stale minutes later. Caught and corrected before this sweep's own adversarial script ran
into it too (a locator query returned mysterious zero-counts, which is what surfaced the
staleness). Left as a visible, dated correction below rather than silently rewritten, per this
project's own transparency precedent for exactly this situation.

---

### CRITICAL

None. Nothing found this sweep rises to "the app is broken/unusable for ordinary use right now" —
the closest candidates (below) either require an unusual trigger or have a working recovery path.

---

### REAL

**R1. Three of the app's storage-loader functions crash the entire page on a plausible class of
corrupted localStorage value — confirmed live via adversarial Playwright testing (`vacking-tests-qa-adversarial.js`,
scenarios A1/A2/A3).**

Setting `packing-ignored-items-v1`, `packing-deleted-items-v1`, or `packing-state-v1` to the
literal string `"null"` (valid JSON, parses to the JS value `null`) and reloading throws an
uncaught exception during `init()` and leaves the **entire main list area blank** — 0 of the
normal `details.packing-list` sections render, no empty-state message, nothing. Root cause,
confirmed directly against `script.js`: every one of these loaders does `return raw ? JSON.parse(raw) : {}`
with no check that the *parsed* value is actually an object — `JSON.parse("null")` succeeds and
returns `null`, so e.g. `ignoredState` becomes `null`. The very first call to `isIgnored()` /
`isDeleted()` / `isChecked()` (from `buildGlobalControls()` → `isScopeFullyChecked()` →
`isRowHidden()`) then throws `Cannot read properties of null (reading 'clothes')`, which happens
*before* the list-section-building loop ever runs. Confirmed as a systemic pattern (same root
cause, same symptom, three different keys), not a one-off.

**Mitigating factor, worth stating precisely:** `buildToolsPanel()` runs and successfully appends
into `<header>` *before* the crashing `buildGlobalControls()` call, so the "Tools" dropdown
(including Factory Reset, which doesn't read any of the corrupted state before clearing it) is
still present and clickable — a user who knows to open Tools and click "Factory reset" can
self-recover without needing devtools. But from the user's point of view, they're looking at what
appears to be a totally broken, near-empty page with one unlabeled "Tools" button as the only
visible control — not an obvious recovery path, similar in spirit to the earlier real
discoverability issue that motivated building the Tools menu in the first place.

*How this could actually happen to a real user:* the app itself never writes literal `"null"` to
these keys in normal operation, so this specific exact trigger likely requires either manual
localStorage editing (devtools) or a browser extension/sync mechanism writing an unexpected
value — not something an ordinary user hits by clicking around the UI. Flagging as Real rather
than Critical for that reason, but it's a genuine, easily-demonstrated robustness gap in a
frequently-repeated code pattern (every `raw ? JSON.parse(raw) : {}` loader in the file is
vulnerable the same way), and a trivial one-line fix (`typeof parsed === 'object' && parsed`
instead of just checking truthiness of `raw`) would close all three at once.

**R2. The same root cause, but worse in a different way: `packing-purged-items-v1 = "null"` doesn't
blank the initial page, but silently breaks nearly every subsequent interactive action for the
rest of the session (adversarial scenario A4).**

`isPurged()` is only reached later, inside `refreshDeletedPanel()`, by which point the main
list-rendering loop has already succeeded — so the page looks completely fine on load. But
**every** mutating action that ends with the app's own standard `refreshDeletedPanel()` call
(Delete, Restore, Ignore, Unignore, list-delete, list-restore, rename, trip-length change — i.e.
nearly everything) throws `Cannot read properties of null` on that trailing call, every single
time, for the rest of the session. Confirmed concretely: clicking "Delete" on an ordinary item
still correctly sets its deleted flag and hides the row (that part runs before the throwing call),
so the app's data keeps mutating correctly even while an exception fires on almost every click —
a confusing, silently-degrading state where the app *looks* like it's working (the row disappears
as expected) while quietly throwing an unhandled exception underneath every single time.

**R3. Seeding `packing-custom-lists-v1` with an entry whose id collides with a hardcoded PO list
id produces a genuine duplicate-DOM-id / orphaned-section corruption — the reload path lacks a
guard the UI-driven create path already has (adversarial scenario A5).**

`loadCustomLists()`'s merge does `LISTS.push({id: entry.id, ...})` with **no collision check**
against existing `LISTS` ids — contrast with `buildCreateListForm`'s own create-list handler,
which explicitly does check `LISTS.some(l => l.id === id)` before pushing. That guard only exists
on the UI-driven creation path, not on the startup reload-from-storage path. Concretely: seeding
`packing-custom-lists-v1` with `[{id:'clothes', name:'Evil Clothes'}]` and reloading produces
**two** `<details data-list-id="clothes">` sections in the DOM — the real 9-item Clothes list and
an empty "Evil Clothes" list both sharing the same id — and `sectionsByListId['clothes']`/
`itemRowsByListId['clothes']` end up silently pointing at whichever was built last, leaving the
other as a visible-but-orphaned, untracked duplicate that no longer receives checked-state
updates, panel refreshes, or bulk actions correctly.

*Plausibility:* this exact trigger requires the stored custom-lists key to already contain a
colliding id, which the normal "Create list" UI already blocks — so it's not reachable through
ordinary use *today*. It's flagged as Real rather than a nitpick because the underlying
inconsistency (one code path validates, a structurally-parallel one doesn't) is exactly the kind
of asymmetry that tends to resurface — e.g. if a future PO content update ever adds a new
hardcoded list whose slugified id happens to match an existing user's already-created custom
list's id (this app has already done three PO content updates that changed/added list ids), the
exact same collision would occur with zero external tampering needed.

**R4. Purge confirmation text overpromises recoverability for promoted/permanent and custom-list
items — independently confirmed twice (manual code trace AND live adversarial testing, scenario
B1).**

The "Delete permanently" (purge) button's `window.confirm()` text reads verbatim: *"This will
permanently delete the item. This can only be undone using one of the reset options below."* This
text is shown identically regardless of the item's `source`. Traced and empirically confirmed live:

- `restoreOriginalItems()` ("Restore original items") only clears the deleted/purged flags for
  items whose **current** `source === 'po'`. A promoted item (`source:'permanent'`, e.g. anything
  ever "Saved" via S9) or any item inside a custom list (which can never be `source:'po'`, since
  custom lists always start empty) is completely untouched by this button.
- `factoryReset()` clears `packing-permanent-items-v1`/`packing-custom-lists-v1` entirely rather
  than restoring anything — a purged permanent item's record is erased outright, not reconstructed
  on the next load, and a purged custom-list item disappears along with its entire list.

**Live-confirmed, both branches:** purged a promoted ("Saved") item, clicked "Restore original
items," and it stayed purged (`packing-purged-items-v1` entry still `true`, still absent from the
Deleted panel) — the dialog's own promised undo path is a dead end for this mainstream usage
pattern (anything ever promoted via "Save," a first-class feature). Same result, same root cause,
for a custom-list item. The only thing that "works" is Factory Reset, which doesn't restore the
item either — it erases its record along with every other customization. This fell through a real
gap in the review process: the reasoning that justified this confirmation text (in QUESTIONS.md)
was explicitly scoped to "PO items," but the text itself is shown unconditionally for every
source, and nobody revisited whether it still held once S29 (purge) started reusing S20's
already-documented, already-tested "permanent items stay deleted" limitation.

**R5. Custom list names composed entirely of non-Latin-script characters or emoji silently collapse
to an empty-string id.** (Manual code trace — not yet re-verified live this pass, but the code path
is unambiguous.)

`slugify()` strips everything outside `[a-z0-9]` after lowercasing. A list named entirely in a
non-Latin script or entirely in emoji (no ASCII letters/digits at all) produces `id: ''`. The
**first** such list is created successfully with an empty id and no visible problem (the
collision guard `LISTS.some(l => l.id === id)` finds nothing matching `''`). Creating a **second**
list whose name also collapses to `''` (any other all-symbol/non-Latin name, sharing no visible
characters with the first) then silently collides and is rejected as a no-op with **no error
message** — "Create list" appears to mysteriously stop working for reasons invisible to the user.
Same risk applies to S25 rename. Scoped narrowly to list names (S24/S25) — item names never go
through `slugify()` for user-entered text.

**R6. Weather destination race condition: quickly correcting/changing a destination before the
first geocode resolves leaves the NWS forecast link (S27) pointing at the stale, wrong city —
confirmed live (adversarial scenario E1).**

`geocodeDestination()`'s `lastGeocodedCoords = results[0]` write has no request-identity/ordering
check — it unconditionally overwrites with whichever geocode call happens to resolve *last in wall-clock
time*, not whichever was *issued* last. Live-confirmed: typing "Seattle, WA" (mocked 800ms-delayed
geocode) then immediately retyping "Miami, FL" (mocked instant geocode) before Seattle's request
resolves — the destination input, `packing-destination-v1`, and the visible weather-list auto-show
all correctly reflect Miami, but the "View NWS forecast for this destination" link ends up
pointing at **Seattle's** coordinates, because Seattle's slower-but-later-resolving write clobbers
Miami's. A plausible real scenario (typing a destination, noticing a typo or changing your mind,
retyping quickly) silently hands the user a working-looking link to the wrong city's forecast —
exactly the kind of cross-check S27 exists to support. No console errors either way — this is a
data-correctness bug, not a crash.

**R7. Whole-list delete has no confirmation, and its button sits immediately next to the list's own
visibility checkbox.** (Manual code trace, unchanged from earlier in this sweep — see script.js's
`buildListPickerOption()`.) The individual-item "no confirmation" policy (deliberate, PO-scoped to
the two reset actions only) was extended uniformly to whole-*list* delete without re-examining the
much larger blast radius (e.g. one click hides all 30 Toiletries items) or the fact that the
Delete button sits directly adjacent to the checkbox a user is already actively clicking while
managing list visibility. Recoverable via "Restore list" in the Deleted panel, so not data loss —
just a plausible, unconfirmed, no-warning surprise in a high-traffic area of the UI.

**R8. BACKLOG.md's S1 and S21 rows still say `In Review` despite both having fully evidenced formal
passes cited as clean canonical regression suites in nearly every sprint since 2026-08-26.**
(Confirmed by the dispatched doc-audit; independently spot-checked.) `test-plans/S21-new-activity-lists.md`'s
own internal self-contradiction (STATUS line said "9/9 PASS" while its Results table said "Pending
— not yet implemented") was fixed by Tester *during* this very sweep — but BACKLOG.md's own status
column for both S1 and S21 (lines 271/291) was never flipped. A real, currently-open doc-sync gap,
separate from the file-internal contradiction that's already resolved.

**R9. Systemic stale STATUS banners — found across roughly a dozen test-plan files, not just the
single S21 case this sweep set out to check.** (Dispatched doc-audit's own independent discovery,
beyond its original brief.) The same shape of bug — a top-of-file STATUS line frozen at an earlier
lifecycle stage while the Results table beneath it shows a completed, passing, Done-ready
execution — currently exists, unfixed, in at least: **S6, S7** (STATUS says "awaiting
implementation," bodies show PASS 10/10 and 13/13); **S8, S9, S10, S11, S12** (STATUS says
"execution not yet run," bodies show full executed passes, S8 including its TC8.5 defect-and-fix
cycle); **S14** (STATUS says "testability review in progress, NOT finalized," body shows "PASS
8/8, Executed"); **S23, S25** (STATUS says "Tester's formal pass in progress," bodies say "Ready
for Done" and BACKLOG.md already shows both `Done`); **S24** (STATUS says "no build exists to
execute against yet," body shows "13/13 executable PASS," BACKLOG.md shows `Done`); **S26, S27**
(STATUS says "pending developer sanity check + implementation," bodies show fully executed,
re-verified passes); **S28, S29** (STATUS says "pending implementation," bodies show 22/22 and
11/11 PASS with a post-Done addendum). Roughly half the test-plan corpus has a top banner directly
contradicted by its own body. This is a real, currently-live documentation-hygiene gap at scale —
not a single missed edit.

**R10. A "41/41 (1 N/A)" arithmetic error for `vacking-tests-tester-s24-s26-s27-formal.js`,
propagated uncaught through at least 8 separate citations.** (Dispatched doc-audit's own
independent discovery — the same category as the already-resolved "149 vs 160" slip, but this one
had not been caught anywhere before this sweep.) That combined script has 41 total test cases, one
of which (TC24.13) is N/A — meaning at most 40 can have PASSED, not 41; "41/41 PASS (1 N/A)" is
self-contradictory on its face. Traced the arithmetic through every downstream total: S23's stated
"193/193" total only reconciles if the 40-figure is used (25+12+19+19+14+27+6+**40**+31=193; using
41 gives 194); same pattern for S25's "213/213" and S28/S29's "162/162." S22's own file is
internally split on this — its pre-sum breakdown correctly uses "40/40 (1 N/A)" (the figure that
actually makes its own 261/261 total add up), but the raw-output section of the same file, 40
lines later, reverts to "41/41 (1 N/A)" for the identical script run. The "41/41" phrasing appears
to originate in S26's own file and gets copied forward into S23, S25, S28, S29, SPRINT_LOG.md
(two places), and TEAM_LOG.md — 8 separate citations, all internally self-contradictory, all
inconsistent with the sums actually used everywhere they matter.

**Correction, 2026-09-03 (Orchestrator, relaying Tester's fix) — appended, not silently rewritten,
same convention as every other correction in this file:** the write-up above itself cited "41/41
(1 N/A)" as the figure being flagged as wrong, which was accurate to what was on disk at the time
but is now doubly stale: (1) even at the moment this was written, "41/41 (1 N/A)" was already the
self-contradictory figure under discussion, not a separately-still-correct one — the point stands,
just worth being explicit that this file's own citation shared the error it was reporting, not a
second instance of it; (2) Tester has since fixed R11 (TC24.13) directly, which changes the
script's own true current total — TC24.13 is no longer N/A, so the combined script's real,
reconciled total as of the fix is **42/42 (0 N/A)**, not the 40/40 (1 N/A) that would have been
correct pre-fix. Tester has already corrected all 8 propagated citations (test-plan files,
TEAM_LOG.md, SPRINT_LOG.md) to this figure — this file's own citation above is left as-written
(historically accurate to what it was reporting at the time) with this note superseding it for
anyone using this file as a current reference.

**R11. TC24.13 (S24) is a fourth, apparently-overlooked instance of the "stale N/A pending S23"
pattern** — distinct from the TC28.17/TC28.18/TC29.7 trio that already got an explicit
Scrum-Master ruling. S24's test plan still marks TC24.13 `N/A — re-run once S23 ships` even though
S23 shipped `Done` on 2026-09-02, same as the other three. Unlike those three, TC24.13 is never
mentioned in the ruling that resolved them — it's only ever cited elsewhere as the *precedent*
("same handling as TC24.13") for how to treat the later three, but nobody closed the loop on the
original itself.

---

### MINOR

**M1. "Restore all" vs. "Restore original items" naming collision, from an end-user angle.** The
team already flagged (dev-facing) that these two similarly-named, differently-scoped buttons
shouldn't be conflated by whoever implements/tests them — the same ambiguity exists in the actual
shipped UI for an end user: "Restore original items" silently excludes anything promoted or
custom, "Restore all" doesn't. Compounds R4 above (the same narrowing is what breaks the
purge-undo promise). Not a bug, a copy/IA clarity question.

**M2. Weather feature fires 3 sequential third-party network requests automatically on every page
load whenever a destination is already saved**, with no visible "why" in the UI and no opt-out
short of clearing the destination. Not a bug — this is how the auto-show feature is designed to
work, and both APIs are free/keyless/no-PII-beyond-a-city-name — just a product-sense note that a
packing-list app quietly phoning two external services on every open is worth being deliberate
about.

**M3. "Restore list" doesn't explain why one specific item stays behind.** By design (correct,
already-tested, deliberately narrow-restore behavior): a list-restore only brings back items *that
specific list-delete swept in*, not ones already independently deleted beforehand. No UI copy
anywhere explains this nuance — a user could restore a list and be confused that exactly one item
stubbornly doesn't reappear, with nothing telling them why.

**M4. TC29.7's stale-looking `[N/A pending S23]` marker is a deliberate, cross-referenced
leave-behind, not a silent oversight** (confirmed by the doc-audit). S28's own file explicitly
notes Scrum Master's ruling named only TC28.17/18, and TC29.7 was consciously left open for the
same kind of deliberate call. Worth a quick ruling to close it out (same as TC28.17/18 got), but
not a new discovery — downgraded from this sweep's original "verify" lead to informational.

### NITPICK

**N1. Trailing orphaned template boilerplate** ("(To be filled in at execution time — no build
exists yet.)") dangling at the very end of S18, S19, and S20's test-plan files, after each file's
own fully-filled, fully-passed Results sections. Cosmetic only — doesn't contradict the (correct)
STATUS/Results content in these three files.

---

### Confirmed clean (tried, held up fine — listed so nobody re-checks these unnecessarily)

From the adversarial Playwright pass: rapid triple-clicking the lists bulk-visibility button
(F1); double-clicking "Unignore all" with nothing left to unignore (F2); firing both Reset-options
buttons' `window.confirm()`s back-to-back with zero await gap — genuinely synchronous, no dropped/
concurrent dialogs (G1); spamming Enter 8x on the trip-length input — only the first press does
anything, the rest are harmless no-ops on an unfocused input (H1); browser back/forward after a
Factory Reset reload — no corruption, no console errors (I1); renaming a custom list to an
existing PO list's exact name — correctly blocked, collision check considers the whole `LISTS`
array not just other custom lists (C1); whitespace-only rename + Escape — correctly reverts, no
confusion from dirty input content (C2); Enter-then-immediate-blur on a rename commit — the
commit's own `exitRenameEditMode()` beats the blur handler's guard, no clobbered commit (C3);
force-clicking a hidden Delete button on a list mid-rename — the app's own UI-level hiding already
prevents normal reach, and a forced click still resolves cleanly with no corruption (C4); trip
length "0"/negative/decimal via real fill+blur — all correctly guarded, though a decimal is
silently floored with no user-facing notice (D1); trip length 99999 under the now-shipped
single-row model — confirmed a non-issue, zero new DOM nodes, just a longer label string (D2);
non-numeric keyboard input into the number field — browser-level sanitization already handles it
(D3); chained ignore→delete→purge→list-delete→list-restore on the same item — the purged item
correctly never resurfaces via the list-restore path (B3).

---

### Convergence note

R1/R2/R3/R4/R6 above were independently reproduced twice: once via this report's own direct
execution of `vacking-tests-qa-adversarial.js`, and separately by the originally-dispatched
Playwright sub-agent (resumed by the Orchestrator after an infra stall, reporting back through the
Orchestrator since it couldn't address this role by name — the project's standing
name-resolution issue). Both runs against the same script/app landed on the identical 5 bugs with
matching root causes and line numbers. Treat these five as doubly-confirmed, not merely reported
once.

### Doc-audit sub-investigation — methodology note

Dispatched as a background sub-agent with a scoped brief (verify specific known leads + a general
staleness sweep). It went beyond that brief on its own initiative and surfaced R9/R10/R11 above,
none of which were on its original checklist — flagging this because it's exactly the kind of
"ruthless, not just literal" behavior this role is supposed to model, including in what it
delegates.

## Sweep 2 — 2026-09-03 (mobile-viewport audit, PO-requested)

**Trigger:** direct PO request, relayed by the Orchestrator — the PO uses this app primarily on
their phone, and `style.css` was confirmed to have zero `@media` queries, meaning no narrow-screen
behavior has ever been deliberately considered. Scope: `index.html`/`script.js`/`style.css` (the
packing app itself, not the status console), audited via Playwright viewport emulation at four
widths — 375x667 (iPhone SE/8), 390x844 (iPhone 12/13), 360x800 (common Android), 320x568 (iPhone
SE 1st-gen, the narrowest realistic width still in use). Script:
`c:\tmp\pw-test\vacking-tests-qa-mobile-viewport.js`. Real flows exercised at each width (not just
static screenshots): opening lists, checking items, Ignore→Delete(via panel)→Restore→Unignore,
opening Tools, creating a custom list and renaming it, entering a weather destination (mocked
fetch). Screenshots saved as `c:\tmp\pw-test\qa-mobile-<viewport>-0N-<step>.png`.

**Methodology note, stated plainly:** the first run of this script produced a much noisier, partly
wrong result — several "overflow" findings that looked like four independent per-feature bugs
turned out, on closer diagnostic inspection, to be the *same single* overflow (from opening Tools)
persisting uncorrected because the script never closed Tools between steps. Also caught: an
incorrect flow assertion (expected a restored item to reappear in the main list when it should
correctly reappear in the Ignored panel first, per S19's own already-tested dual-state guarantee)
that would have been a false "bug" report. Corrected via targeted diagnostics before writing
anything up — the numbers and root causes below are from the corrected, re-verified run.

### REAL

**MV-1. The Tools dropdown itself causes horizontal page overflow on every viewport narrower than
~450 CSS pixels — which is every phone in portrait mode, including large ones (an iPhone 14 Pro Max
is 430px). This is the PO's own stated primary use case (opening Tools on their phone) failing
100% of the time, not a narrow edge case.**

Confirmed via a dedicated breakpoint sweep: `document.documentElement.scrollWidth` pegs at exactly
**450px** for every tested viewport from 320px up through 440px, and only stops overflowing at
450px and above (460, 480, 500, 600, 800 — all clean). The overflow amount at each of the four
required widths is simply `450 - viewport width`: 75px (375px), 60px (390px), 90px (360px), 130px
(320px). Root cause traced to a specific computed style, not guessed: `<header>` is
`display:flex; justify-content:space-between`, and its second child, `<details class="tools-panel">`,
has a **computed `min-width` of `auto`** (never overridden to `0` anywhere in `style.css`) — as a
flex item, that lets its own content's minimum width (~321-329px once Tools' content renders)
override any attempt to shrink it to fit a narrower header. Confirmed the deeper content (the list-
picker rows) already has `min-width:0` set correctly and *can* shrink — the missing override is
specifically on `.tools-panel` itself (or `header`'s children generally). A single CSS fix (e.g.
`header > * { min-width: 0; }` or `.tools-panel { min-width: 0; }`) is a plausible one-line
candidate, though the actual fix is Developer's call.

*User impact:* every time the PO opens Tools on their phone — which is where "Show/hide lists,"
"Location & weather," "Trip length," "Ignored items," "Deleted items," and "Reset options" all
live — the page gains horizontal scroll and some content sits off-screen to the right. Screenshots:
`qa-mobile-<viewport>-02-tools-open.png` for all 4 widths.

**MV-2. Checkboxes throughout the app render at roughly 13x13 CSS pixels — well under both the
WCAG 2.5.8 AA floor (24x24) and the commonly-cited comfortable minimum (44x44, Apple HIG / WCAG
2.5.5 AAA) — universally, on every item in every list, at every width tested.**

Confirmed via direct measurement: 142-144 of ~449-456 interactive elements on the page are under
24x24px at every tested viewport, and every single one of them is a checkbox measured at
13x13px (`.items input[type="checkbox"]`/list-picker checkboxes both affected — the CSS rule
`.items input[type="checkbox"] { width: 1.1rem; height: 1.1rem; }` computes smaller than its own
`1.1rem` (~17.6px at a 16px root) suggests, likely native checkbox rendering on top of the sizing).
This isn't width-dependent (identical 13x13 measurement at all 4 viewports — checkbox size is a
fixed CSS value, not something that responds to available space) but it's a mobile-specific
*severity* multiplier: a 13px target is a easy target with a precise mouse cursor, and a real,
literal reach-and-miss risk with a fingertip, especially on lists with many closely-spaced items
(Toiletries has 30, Milly has 29).

**MV-3. Entering rename-edit-mode on a custom list adds a further, separate ~129px of horizontal
overflow on top of MV-1's baseline — the app's single most crowded row (checkbox + text input +
Save + Cancel + Delete, five interactive elements, all in one `display:flex` row with no
`flex-wrap` anywhere in `style.css`'s `.list-picker-options li` rule).**

Isolated via a delta measurement (baseline Tools-open overflow vs. overflow after clicking
"Rename"): confirmed genuinely additional, not just re-counting MV-1 — at 320px, baseline is 450px
scrollWidth, after entering rename mode it jumps to 579px. Total overflow while renaming a custom
list on a phone: up to 251px at the narrowest tested width — over three-quarters of the entire
screen width lost to off-screen content. Screenshots: `qa-mobile-<viewport>-03-rename-edit-mode.png`.

### Confirmed clean (tried, held up fine — genuinely, not just "didn't measure overflow")

- **No overflow on first load, any width** (MV1) — the base page layout is fine before Tools is
  ever touched.
- **List-picker rows' own internal layout** (checkbox + label + Delete, no Rename) is sound in
  isolation (MV4) — the crowding is specifically a Tools-container problem (MV-1) plus a rename-
  mode-specific problem (MV-3), not something wrong with ordinary picker rows.
- **Long item names correctly wrap/shrink instead of causing overflow**, confirmed in isolation
  with Tools closed (MV6) — Toiletries' longest name ("emergency laundry detergent") renders fine
  at every width via the existing `min-width:0` flex label; the app's very-long-name handling is
  actually fine on its own. (The first, uncorrected run of this script had wrongly flagged this as
  a 4th bug — it was just MV-1's overflow carrying over from an earlier step.)
- **The full real-world flow — check an item, Ignore it, Delete it from the Ignored panel, Restore
  it from the Deleted panel, Unignore it — works correctly at every width**, including correctly
  exercising S19's own already-tested dual-state guarantee (a restored-but-still-ignored item
  reappears in the Ignored panel, not the main list, until explicitly unignored) (MV7).
- **The trip-length number input** is usable and updates its scaling label correctly at every
  width (MV8).
- **The weather destination input and NWS forecast link add zero additional overflow** beyond
  MV-1's already-present baseline, confirmed via the same delta-measurement approach as MV-3 (MV9)
  — this feature is fine on its own; the first, uncorrected run had also wrongly flagged this as a
  5th bug for the same "didn't isolate from MV-1" reason as the item-name case above.
- **Deleted-items panel row layout** (name + Restore + Delete-permanently) — no problems in the
  sample checked (MV10).

---

### Adversarial Playwright sub-investigation — methodology note

**Corrected, 2026-09-03 (original version of this note was wrong, left below crossed out rather
than silently deleted, per this project's own transparency precedent):** originally dispatched as
a separate background sub-agent, which produced a substantial, well-written script
(`c:\tmp\pw-test\vacking-tests-qa-adversarial.js`). A relayed status update characterized it as
having "stalled mid-writing" the script, which this note took at face value — the sub-agent itself
corrected that directly afterward: it hit an infra-level stream stall, resumed in the same turn,
and went on to **independently execute the full script itself**, hitting and fixing the same four
script-level bugs described below (Playwright-version incompatibility on `type="number"` fill; a
route-mocking race in the weather test; a `JSON.parse` on a plain-string storage key; a missing
`openTools()` before a hidden-button click), catching the concurrent S15 mid-sweep script.js edit
via `git diff --stat`, and delivering a full report before this role's own status-check message
arrived. So: two genuinely independent full executions of the same script landed on the identical
5 findings — not one stalled attempt plus one real run. Corrected here because the distinction
matters for how much weight the "doubly-confirmed" framing above actually carries (it carries
full weight — two real runs, not one-and-a-half).

~~Original note: "...stalled before executing it (infra-level issue, not a content problem).
Rather than continue managing that sub-agent chain, took the coordinator's suggestion and ran the
work directly: executed the existing script, found and fixed several script-level bugs along the
way..."~~ — superseded by the correction above; this role's own direct execution (detailed run log
in this session) still stands as one of the two independent runs, just not the *only* completed
one as originally implied.
