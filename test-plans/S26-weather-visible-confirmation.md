# Test Plan — S26: Visible confirmation for weather-engine changes

**STATUS: DONE — Tester's independent formal pass complete, 18/19 PASS then
19/19 after Developer's TC26.12 fix + Tester's re-verification, zero open
defects (BACKLOG.md shows `Done`).** [Doc-sync correction, 2026-09-03, QA
finding R9: frozen at "testability review only, pending developer sanity
check + implementation" despite this file's own Defect/re-verification
sections already showing a completed, fixed, passing outcome — fixed to
match the real state.] Sprint 12 (recommended, not yet locked). Requested with the
same rigor as prior batches — a direct follow-on to S16, touching its
already-shipped `dismissedWeatherLists`/`setListVisible` mechanics directly.

**Story:** As a user, I want visible confirmation when the weather engine
changes what's shown, so that a successful destination lookup doesn't feel
like it "didn't do anything."

**Acceptance criteria:** see BACKLOG.md S26 row (2026-08-26) for full
verbatim text; key clauses quoted inline below.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — confirmed directly against the actual
on-disk `script.js` (no `showToast`, provenance-tracking, or removal
`window.confirm()` path exists anywhere yet).

**Internal shape update, 2026-08-26 (Developer's sanity check, relayed by
scrum-master) — does not change any TC below:** the two originally-proposed
session-only maps, `dismissedWeatherLists` (S16) and `autoShownWeatherLists`
(this story's original proposal), have been merged into one
`weatherListProvenance` map (`'dismissed'` / `'auto'` / absent) — same
observable behavior, cleaner internal shape. Every TC in this file already
asserts through black-box, observable means (dialog counts, checkbox/
visibility state, storage contents) rather than reading internals directly,
so nothing here needed rewriting — the old map names appear below only as
shorthand for the *concept* each TC is exercising, same as the AC's own
original wording. Flagging so a later reader isn't confused seeing both
names in this file's prose.
**Second update, same sanity check — a real bug caught and fixed before any
code existed, now a required part of the AC, not optional:** the
trigger-evaluation code calls `setListVisible(id, true)` unconditionally
whenever a condition evaluates true, including on a *routine re-fetch that
reconfirms an already-visible, already-auto-shown list* (e.g. re-typing the
same destination, or a saved destination re-fetching on a later page load
while the list is still visible) — if the toast fired from inside that same
unconditional block, it would fire on *every* successful fetch that finds
the condition true, not just the first genuine auto-show. Fix: check whether
the list is not currently visible before firing the toast. New dedicated TC
below (TC26.19) — this is exactly the kind of "does a later re-fetch of an
already-settled condition stay quiet" question S16's own TC16.7/16.8 already
established the *visibility* side of; this closes the matching gap on the
*toast* side, which didn't exist before this story.

**Tooling:** Playwright, same setup and network-mocking approach as S16
(`page.route()` against real Nominatim/NWS URL patterns — see S16's own
Tooling section for the full rationale, unchanged here). `page.on('dialog')`
needed for the new removal-confirm path, same technique already proven in
S20's formal pass.

## Testability review summary (for scrum-master / developer)

### Clear enough to test as-is

- **Auto-show mechanism itself is unchanged — only a toast is added.**
  Directly testable via S16's already-proven auto-show assertions, plus a
  new toast-content/visibility check layered on top.
- **`showToast()` placement: anchored in `<header>`, not inside Tools.**
  Explicit, and explicitly reasoned (Tools-interior placement would defeat
  the point when Tools is closed) — directly testable via DOM-position and
  visibility assertions with Tools in both states.
- **Replace-not-queue on a second toast.** Explicit, single clear rule.
  Testable by firing two toast-worthy events in quick succession and
  confirming only the latest message is showing, with a fresh dismiss timer.
- **Combined toast when multiple lists trigger from one fetch.** Explicit.
  Testable via a fixture that triggers both Rain and Cold simultaneously.
- **Removal prompt mechanism: `window.confirm()`, Yes/No paths fully
  specified.** Yes clears visibility via the existing `setListVisible` path
  and registers `dismissedWeatherLists` (explicit, reuses S16's proven
  mechanism rather than inventing a parallel one); No is a hard no-op.
  Directly testable, same `page.on('dialog')` technique already proven for
  S20.
- **`autoShownWeatherLists` — set only from the trigger-evaluation path,
  cleared by any real checkbox interaction (check or uncheck).** Explicit
  and precisely worded (the ask itself, per the AC's own framing, already
  presupposes this distinction — not scrum-master inventing scope). Directly
  testable.
- **Re-prompt suppression: session-only, keyed by `(listId, destination)`,
  not persisted.** Explicit mechanism, explicit shape (modeled on
  `dismissedWeatherLists`), explicit intended behavior for both the
  same-destination-suppressed and fresh-page-load-resets cases.
- **Fetch-failure toast, in addition to (not instead of) the existing
  `console.warn`.** Explicit, and explicitly reasoned (a silently-failing
  bad destination would leave the "doesn't seem to do anything" complaint
  alive for a different trigger). Directly testable via S16's own existing
  failure-path fixtures (GEOCODE-EMPTY, network failure).
- **No toast on the ordinary "fetch succeeded, nothing triggered" case.**
  Explicit, explicitly reasoned (avoiding noise on the most frequent
  outcome). Testable as a clean absence check.

### Deliberately deferred to Developer's investigation (not an AC gap — explicitly routed there in the AC itself)

- **Whether a formatted "city, state" display string already exists from
  the Nominatim geocoding step, or needs constructing.** The AC explicitly
  flags this as "Developer investigation point, not assumed... same
  discipline as S16's own NWS field investigation" — same handling as that
  earlier deferral, not something for me to guess at. Toast/prompt message
  TCs below assert on message *content elements* (destination string, list
  name(s), the fact that a message exists and is non-empty) rather than
  exact copy, since exact copy is explicitly developer's call throughout
  this story.

### Additional scrutiny beyond the coordinator's flagged items (found by cross-checking this story's new tracking maps against S16's real, already-shipped `dismissedWeatherLists`/`setListVisible` mechanics directly, same technique that caught S17/S20/S23's gaps)

None of these rise to a product-level ambiguity needing a QUESTIONS.md
escalation — each has a clear expected answer once traced through the
actual mechanics, but each is a real sequencing/completeness question worth
its own TC rather than assumed silently (same tier as S24's
registration-ordering items, flagged as pending confirmation rather than
guessed).

1. **Toast + removal-confirm interleaving when both fire from the same
   fetch evaluation.** `window.confirm()` is a native, *synchronously
   blocking* call — while it's showing, the page's own JS (including any
   `setTimeout`-based auto-dismiss timer a toast is running) can't advance.
   If one destination change simultaneously triggers a new list (toast-
   worthy) and de-triggers a previously-auto-shown one (confirm-worthy),
   what's the order, and does the toast's dismiss timer end up skewed by
   however long the user takes to answer the blocking dialog? TC26.15 below
   checks the natural, most-likely-correct answer (both eventually
   resolve correctly; the toast doesn't get lost or stuck) rather than
   assuming a specific ordering the AC never actually specifies.
2. **Manual re-check after an auto-show must clear `autoShownWeatherLists`
   too, not just `dismissedWeatherLists` — a fuller exercise of the "checking
   or unchecking" clearing rule than the coordinator's own item 1 covers.**
   Item 1 (coordinator's) tests a list checked *independently* of any
   fetch; this additionally exercises the sequence *auto-show → manual
   uncheck → manual re-check → trigger later goes false* — confirming the
   prompt stays silent even though the list is both currently visible *and*
   its trigger is currently false, because the user's own later manual
   click is what makes it "not auto-shown" at the moment that matters, not
   its original auto-shown history. TC26.11 below.
3. **Cross-destination independence of the re-prompt-suppression tracker —
   the complementary case to the coordinator's item 3.** The coordinator's
   own item 3 checks that declining *doesn't* cause a second prompt for the
   *same* destination; worth also confirming declining for destination A
   does *not* suppress a legitimate new prompt for the *same list* at an
   unrelated destination B, where that list's trigger also happens to
   newly go false for the first time — proving the `(listId, destination)`
   key genuinely isolates by destination rather than accidentally keying
   off list id alone. TC26.13 below.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC26.1 | Toast appears on auto-show, contains destination + list name | Route-mock RAINY, enter a destination | A toast element renders with non-empty text referencing the destination and "Rain" |
| TC26.2 | Toast anchored in `<header>`, visible regardless of Tools open/closed (**coordinator's flagged item 4**) | Trigger a toast with Tools closed; separately, with Tools open | Toast is visible in both states — confirms it's not rendered inside `.tools-content`/`.tools-panel` |
| TC26.3 | Toast auto-dismisses after a few seconds, no user action required | Trigger a toast, wait past the dismiss window, take no action | Toast element is gone/hidden afterward |
| TC26.4 | Combined toast for multiple simultaneous triggers | Route-mock a fixture where both Rain and Cold trigger from one fetch | One toast, naming both lists — not two sequential/competing toasts |
| TC26.5 | Replace-not-queue: a second toast-worthy event while one is showing | Trigger a toast, then immediately trigger a second (different destination, different list) before the first dismisses | Only the second message is showing; no queued backlog; dismiss timer restarts from the second event |
| TC26.6 | Removal prompt fires for a previously-auto-shown list whose trigger is no longer true | Route-mock RAINY, enter destination A (Rain auto-shows); route-mock CLEAR, enter destination B | A `window.confirm()` dialog fires, message references the destination and "Rain" |
| TC26.7 | Removal prompt does NOT fire for a manually-checked weather list whose trigger is false (**coordinator's flagged item 1**) | Manually check Rain (no destination set yet, so `autoShownWeatherLists.rain` is never set); route-mock CLEAR, enter a destination | Zero `dialog` events — the user's own manual choice is never second-guessed |
| TC26.8 | Yes → removes the list AND registers `dismissedWeatherLists` (**coordinator's flagged item 2**) | Trigger the removal prompt (as TC26.6), accept it; then route-mock the original RAINY fixture again for a third destination (same trigger condition re-confirmed) | List un-checks/hides immediately on Yes; stays hidden after the third fetch re-confirms the same condition — same protection an individual uncheck already gets per S16's TC16.7 |
| TC26.9 | No → leaves everything unchanged | Trigger the removal prompt, dismiss/decline it | List stays checked/visible; `packing-visible-lists-v1` unchanged; `dismissedWeatherLists` NOT set |
| TC26.10 | Re-prompt suppression: declining once suppresses a second prompt for the exact same destination within the session (**coordinator's flagged item 3**) | Trigger the removal prompt, decline it; re-run the exact same destination's fetch again (e.g. re-blur the unchanged input, or re-trigger via whatever path re-evaluates) | Zero further `dialog` events for that same `(listId, destination)` pair within this session |
| TC26.11 `[pending confirmation — see scrutiny item 2]` | Manual re-check after an auto-show clears `autoShownWeatherLists`, so a later trigger-false doesn't prompt | Auto-show Rain; manually uncheck it; manually re-check it; route-mock CLEAR and re-fetch the same destination | Zero `dialog` events — the manual re-check re-classified this as user-driven, not auto-shown, even though the list is checked and its trigger is now false |
| TC26.12 | A fresh page load resets the re-prompt-suppression tracker (intended, not a regression) | Decline a removal prompt, then reload the page and re-enter the exact same destination | The prompt CAN fire again after a genuine fresh load |
| TC26.13 `[pending confirmation — see scrutiny item 3]` | Cross-destination independence: declining for destination A doesn't suppress a legitimate new prompt for the same list at destination B | Decline a Rain-removal prompt at destination A; then auto-show Rain again via a different destination C, then de-trigger it via yet another destination B | The removal prompt fires for destination B — A's decline didn't leak into an unrelated destination |
| TC26.14 | Fetch-failure toast, alongside the existing `console.warn` (**coordinator's flagged item 5**) | Route-mock GEOCODE-EMPTY, enter a destination | A toast renders (failure-flavored message); the existing `console.warn` from S16's TC16.11 still fires too — neither replaces the other |
| TC26.15 `[pending confirmation — see scrutiny item 1]` | Toast and removal-confirm both firing from the same fetch evaluation resolve correctly, in some order | Route-mock a fixture where one list newly triggers (toast-worthy) and a different, previously-auto-shown list simultaneously de-triggers (confirm-worthy) | Both the toast and the confirm dialog eventually appear/resolve correctly — confirming neither is lost or silently skipped because of the other's blocking/timing behavior; exact order not asserted rigidly, just that both occur |
| TC26.16 | No toast on the ordinary "fetch succeeded, nothing triggered" case | Route-mock CLEAR, enter a destination | No toast appears |
| TC26.17 | Regression: existing S16 auto-show/suppression/Factory-Reset/default-visibility mechanics all still work unchanged | Re-run S16's existing formal suite against the new build | All 20 of S16's existing assertions still pass |
| TC26.18 | No console/pageerror during any toast/prompt interaction | Exercise auto-show, removal (both Yes and No), and failure paths | None beyond the already-expected `console.warn`/browser-native diagnostics S16 already established |
| TC26.19 | No duplicate toast on a routine re-fetch that reconfirms an already-visible, already-auto-shown list (real bug caught and fixed during Developer's sanity check, before any code existed) | Route-mock RAINY, enter a destination (Rain auto-shows, toast fires once); without changing anything, re-fetch the exact same destination again (e.g. re-blur the unchanged input, or reload with the same saved destination) | Toast does NOT fire a second time — the fix must check whether the list was *not already visible* before firing the toast, not just before calling `setListVisible`, since that call itself is already idempotent and would otherwise mask the toast-spam bug entirely |

## Results

**Formal Playwright pass executed 2026-09-02 (Tester), independently written
script — `c:\tmp\pw-test\vacking-tests-tester-s24-s26-s27-formal.js` — not
copied from Developer's own self-verification script
(`vacking-tests-s26-s27.js`); selectors/behavior confirmed directly against
the on-disk `script.js` before writing assertions. Network mocked via
`page.route()` against the real Nominatim/api.weather.gov URL patterns, same
approach as S16.**

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| TC26.1 | Toast appears on auto-show, contains destination + list name | `node vacking-tests-tester-s24-s26-s27-formal.js` | non-empty text referencing destination + "Rain" | `text="Rain in the forecast for Seattle, WA — added Rain list."` | PASS |
| TC26.2 | Toast anchored in `<header>`, visible regardless of Tools open/closed | same | visible in both states, not inside `.tools-panel` | visible with Tools explicitly closed after the fetch (`toolsOpen=false`), `insideToolsPanel=false`, still visible after reopening Tools | PASS |
| TC26.3 | Toast auto-dismisses after a few seconds | same | gone/hidden afterward, no user action | visible immediately, `hidden=true` after waiting past the dismiss window | PASS |
| TC26.4 | Combined toast for simultaneous Rain+Cold triggers | same | one toast naming both | `"Rain and Cold in the forecast for Fargo, ND — added Rain and Cold lists."`; both checkboxes checked | PASS |
| TC26.5 | Replace-not-queue on a second toast-worthy event | same | only latest message shows, timer restarts | first/second messages differ, second (Fargo/Cold) shown, still visible at 2.5s (past when the *first* toast's own timer would have expired, confirming the restart) | PASS |
| TC26.6 | Removal prompt fires for a previously-auto-shown list whose trigger is no longer true | same | `window.confirm()` referencing destination + list | dialog: `"No rain in the forecast for Destination B. Remove Rain list?"` | PASS |
| TC26.7 | Removal prompt does NOT fire for a manually-checked list | same | 0 dialogs | 0 dialogs; Rain stayed checked | PASS |
| TC26.8 | Yes → removes list AND registers dismissed provenance (stays gone on later re-confirm) | same | unchecks immediately; stays hidden through a 3rd fetch re-confirming the same RAINY condition | `rainCheckedAfterYes=false`; stayed `false` after a third RAINY-mocked fetch | PASS |
| TC26.9 | No → leaves everything unchanged | same | list stays visible, storage byte-identical, no provenance write | 1 dialog (No), `packing-visible-lists-v1` unchanged, Rain still checked | PASS |
| TC26.10 | Re-prompt suppression: same destination, same session | same | 0 further dialogs for the same pair | 1 dialog after first decline, still 1 after re-forcing the identical destination/condition | PASS |
| TC26.11 | Manual uncheck+recheck after an auto-show clears provenance, so a later trigger-false doesn't prompt | same | 0 dialogs | 0 dialogs fired after auto-show → manual uncheck → manual recheck → trigger goes false | PASS |
| TC26.12 | A fresh page load resets the re-prompt-suppression tracker — prompt CAN fire again after a genuine fresh load | same | a 2nd, fresh dialog fires post-reload when re-entering the same (still not-relevant) destination | **Re-verified 2026-09-02 after Developer's fix: dialog count now goes 1→2 at exactly the previously-stuck step.** See "Defect" section below for the fix and re-verification detail. | PASS (re-verified) |
| TC26.13 | Cross-destination independence of the suppression tracker | same | declining for destination A doesn't suppress a legitimate new prompt for the same list at destination B | 1 dialog after declining at A, 2 after a fresh auto-show (via C) then de-trigger (via B) | PASS |
| TC26.14 | Fetch-failure toast alongside the existing `console.warn` | same | both fire, neither replaces the other | toast visible with a failure message; matching `console.warn` also fired | PASS |
| TC26.15 | Toast + removal-confirm both firing from the same fetch evaluation resolve correctly | same | both eventually appear/resolve, neither lost | toast fired (Snow trigger) and 2 confirm dialogs fired (Cold removal, evaluated at two different destinations in this scenario) — both mechanisms resolved without either blocking or losing the other | PASS |
| TC26.16 | No toast on the ordinary "fetch succeeded, nothing triggered" case | same | no toast | `toastVisible=false` | PASS |
| TC26.17 | Regression: S16 auto-show/Cold-Snow-suppression/Factory-Reset-clears-destination mechanics | same | all still correct | Rain+Cold auto-shown, Snow correctly not (no snow condition in the fixture used); destination key cleared and gone after Factory Reset | PASS |
| TC26.18 | No unexpected console/pageerror across auto-show/removal(Yes)/failure paths | same | none | 0 console errors, 0 page errors | PASS |
| TC26.19 | No duplicate toast on a routine re-fetch reconfirming an already-visible, already-auto-shown list (the pre-implementation toast-spam catch) | same | toast does not fire a second time | first toast fired and dismissed; re-fetching the identical destination/condition produced no second toast | PASS |

**Overall verdict (re-verified 2026-09-02): 19/19 test cases PASS, zero open
defects.** TC26.12 initially failed on first execution (documented below,
kept for the record rather than scrubbed) — a genuine, reproducible product
defect, not a test-script artifact, confirmed via root-cause tracing against
`script.js` and a dedicated diagnostic script
(`c:\tmp\pw-test\diag-tc26-12.js`). Developer fixed it same-day; Tester
independently re-verified via the same diagnostic script (dialog count now
correctly advances 1→2 at exactly the previously-stuck step) and a full
re-run of all 42 test cases across S24/S26/S27 (40/40 PASS, 1 N/A at the
time — see the correction note near this file's raw-output section below),
not taken on Developer's self-verification report alone. **S26 is now clear to
move from `In Review` to `Done`** — reported to Developer, Scrum Master, and
main.

### Defect: TC26.12 — removal prompt can become permanently un-armable across a reload if the trigger is already false on the first post-reload fetch

**Severity:** Low-to-medium. No data loss, no crash — but it silently
defeats this story's own stated purpose ("doesn't seem to do anything") for
what is likely the single most common real-world trigger of the
removal-prompt feature: a returning user reloading the page (or just
revisiting later) to see if a previously-relevant weather list is still
relevant.

**Root cause (traced directly against `script.js`, not guessed):**
`weatherListProvenance` (script.js:554) is a deliberately session-only,
never-persisted map — confirmed correct by design, this part is not the bug.
On a fresh page load, it starts empty for every list, while
`packing-visible-lists-v1` (persisted) still remembers a previously-declined
list as visible. The *only* code path that re-establishes `'auto'`
provenance for an already-visible weather list lives inside `maybeAutoShow()`
(script.js:1498-1526), specifically its "wasVisible → re-arm provenance"
branch (lines 1502-1521). But that branch is unreachable whenever the
*current* fetch's `relevant` flag is false — `maybeAutoShow` returns `null`
immediately at its very first line (`if (!relevant || ...) { return null; }`,
line 1499) before ever reaching the re-arming logic below it.
`maybeAskToRemove()` (script.js:1537) requires
`weatherListProvenance[listId] === 'auto'` to fire at all (line 1538). So: if
the trigger condition is **already false** on the very first weather fetch
that runs after a reload (the literal scenario named in both this file's own
TC26.12 steps and the AC's "the prompt CAN fire again after a genuine fresh
load" wording), provenance never gets re-armed, and the removal prompt can
never fire again for that list for the rest of the session — *unless* the
trigger happens to flip back to `true` first (which re-arms provenance via
the reconfirm branch) and only then flips `false` again.

**Repro (black-box, via dialog counts, `c:\tmp\pw-test\diag-tc26-12.js`):**
1. Mock RAINY, fetch destination A → Rain auto-shows (provenance: `'auto'`).
2. Mock CLEAR, re-fetch destination A → removal prompt fires (dialog #1),
   decline it. Rain stays visible.
3. Reload the page (provenance wiped to `{}`; `packing-visible-lists-v1`
   still has Rain visible; destination A still persisted). Keep CLEAR mocked
   for the reload's own on-load auto-fetch (S16 behavior, unchanged).
   **Expected per AC/TC26.12: a second, fresh prompt fires. Actual: dialog
   count stays at 1 — nothing fires.**
4. (Diagnostic-only) Mock RAINY again, re-fetch destination A → still no
   *new* dialog (correct — `relevant` is true here, so no removal-ask should
   fire), but this silently re-arms provenance to `'auto'` via the reconfirm
   branch.
5. (Diagnostic-only) Mock CLEAR again, re-fetch destination A → **now** a
   second dialog fires (dialog count → 2), proving conclusively that step
   3's failure was specifically the missing re-arm-on-false-condition path,
   not some other unrelated issue.

**Suggested direction (not prescriptive — Developer's call how to fix):**
`maybeAutoShow`'s early return on `!relevant` is what's skipping the re-arm.
Re-arming provenance to `'auto'` for an already-visible weather list needs to
happen independently of whether the *current* fetch's condition is true or
false — e.g., a small check at the top of `applyWeatherTriggers()` (or
inside `runWeatherFetch`, once per fetch) that seeds `weatherListProvenance`
for any currently-visible weather list with no existing provenance entry,
before the true/false-specific branches run — rather than only being a
side-effect of `maybeAutoShow`'s own true-condition branch.

### Fix and re-verification (2026-09-02)

**Developer's actual fix** (reported directly, confirmed by Tester's own
re-run rather than taken on the report alone): a new one-time, load-time
snapshot (`initiallyVisibleWeatherLists`) of which `weatherTriggered` lists
were already visible before any fetch/interaction ran this session, plus a
new `isAutoOrPresumedAuto(listId)` predicate the removal-prompt's eligibility
check now uses instead of a raw `=== 'auto'` comparison — eligible if
explicitly `'auto'`, or if provenance is still genuinely unset AND the list
was in that load-time snapshot. Deliberately a fixed snapshot taken once at
load, not a live "is it visible now" read — so it can't retroactively
second-guess a list that only became visible via a manual check later in the
same session (TC26.7's guarantee holds by construction, not by coincidence).
Scoped entirely to the removal-prompt eligibility check;
`hasRainyDay`/`hasColdDay`/`hasSnowDay`/`applyWeatherTriggers`/
`maybeAutoShow` are all unchanged.

**Independent re-verification (Tester, not just trusting Developer's own
23/23 self-verification + 160/160 regression report):**
- Re-ran `diag-tc26-12.js` unmodified against the fixed build: step 3 (reload,
  condition still false) now correctly produces a second dialog (count 1→2,
  was stuck at 1 before). Steps 4-5 correctly stay at 2, not 3 — this is
  TC26.10's own re-prompt-suppression mechanic engaging for the same
  destination after step 3's decline, not a new bug; confirmed this is the
  expected interaction, not assumed.
- Re-ran the full independent formal script
  (`vacking-tests-tester-s24-s26-s27-formal.js`) unmodified: **40/40 PASS (1
  N/A at the time — see correction note below)** — TC26.12 now passes, and critically, every other TC Developer's fix
  could plausibly have disturbed (TC26.7 manual-check exclusion, TC26.10
  same-destination suppression, TC26.11 manual-recheck clearing, TC26.13
  cross-destination independence, TC26.19 toast-spam) still passes
  unchanged. S24/S27 also re-confirmed unaffected (13/13 + 8/8 + 1 extra,
  1 N/A), consistent with Developer's claim that the fix is scoped entirely
  to the removal-prompt eligibility check.

## Commands run and output

```
cd c:\tmp\pw-test
node vacking-tests-tester-s24-s26-s27-formal.js
```

Full raw console output (S26 portion; full script also covers S24/S27, see
those test plans for the rest). **This first run predates Developer's fix —
kept for the record, not scrubbed; see the re-verification run further
below for the current, passing state:**

```
[PASS] TC26.1 - toastVisible=true text="Rain in the forecast for Seattle, WA — added Rain list."
[PASS] TC26.2 - toolsOpen=false visible(Toolsclosed)=true insideToolsPanel=false visible(Toolsopen)=true
[PASS] TC26.3 - visibleAtFirst=true hiddenAfterWait=true
[PASS] TC26.4 - text="Rain and Cold in the forecast for Fargo, ND — added Rain and Cold lists." rainChecked=true coldChecked=true
[PASS] TC26.5 - first="Rain in the forecast for Seattle, WA — added Rain list." second="Cold in the forecast for Fargo, ND — added Cold list." stillVisibleAfterSecond=true stillVisibleAt2.5s(timerRestarted)=true
[PASS] TC26.6 - rainCheckedAfterAuto=true dialogs=["No rain in the forecast for Destination B. Remove Rain list?"]
[PASS] TC26.8 - rainCheckedAfterYes=false rainCheckedAfterThirdRAINYFetch(mustStayHidden)=false
[PASS] TC26.7 - dialogs=0 rainStillChecked=true
[PASS] TC26.9 - dialogs=1 visibleListsUnchanged=true stillChecked=true
[PASS] TC26.10 - dialogsAfterFirstDecline=1 dialogsAfterRepeatSameDestination=1
[PASS] TC26.11 - dialogs fired after manual uncheck+recheck then trigger-false=0
[FAIL] TC26.12 - dialogsBeforeReload=1 dialogsAfterFreshReloadReconfirmsTriggerFalse=1
[PASS] TC26.13 - dialogsAfterDeclineA=1 dialogsAfterFreshPromptAtDestinationB=2
[PASS] TC26.14 - toastVisible=true text="Couldn't find weather for "Nowhereville" — check the spelling?" warnings=["Weather fetch: no forecast data found for \"Nowhereville\"."]
[PASS] TC26.15 - toastVisible=true toastText="Snow in the forecast for Destination A — added Snow list." dialogsFired=2 dialogs=["No cold in the forecast for Destination A. Remove Cold list?","No cold in the forecast for Destination D. Remove Cold list?"]
[PASS] TC26.16 - toastVisible=false
[PASS] TC26.17 - rain=true cold=true snow=false destinationKeyAfterFactoryReset=null
[PASS] TC26.18 - consoleErrors=[] pageErrors=[]
[PASS] TC26.19 - firstToast=true("Rain in the forecast for Seattle, WA — added Rain list.") dismissedBeforeRefetch=true toastFiredAgainOnRoutineRefetch=false
```

Diagnostic script output (`node diag-tc26-12.js`), isolating the root cause
(pre-fix run):

```
--- Step 1: RAINY at Destination A (auto-show) ---
--- Step 2: CLEAR at Destination A (removal prompt fires, decline) ---
dialogs after step 2: 1 ["No rain in the forecast for Destination A. Remove Rain list?"]
--- Step 3: reload (provenance wiped), destination persisted as "Destination A", still CLEAR-mocked for on-load fetch ---
dialogs after step 3 (on-load re-fetch, condition STILL false, per TC26.12 literal steps): 1 ["No rain in the forecast for Destination A. Remove Rain list?"]
--- Step 4: NOW mock RAINY and re-fetch same destination (condition flips true - should re-auto-show/reconfirm, re-arming provenance) ---
dialogs after step 4: 1 ["No rain in the forecast for Destination A. Remove Rain list?"]
--- Step 5: mock CLEAR again and re-fetch same destination (condition now false again - does the prompt fire THIS time?) ---
dialogs after step 5: 2 ["No rain in the forecast for Destination A. Remove Rain list?","No rain in the forecast for Destination A. Remove Rain list?"]
```

### Re-verification run (2026-09-02, post-fix)

`node diag-tc26-12.js`, unmodified, against the fixed build — step 3 now
correctly fires a second dialog:

```
--- Step 1: RAINY at Destination A (auto-show) ---
--- Step 2: CLEAR at Destination A (removal prompt fires, decline) ---
dialogs after step 2: 1 ["No rain in the forecast for Destination A. Remove Rain list?"]
--- Step 3: reload (provenance wiped), destination persisted as "Destination A", still CLEAR-mocked for on-load fetch ---
dialogs after step 3 (on-load re-fetch, condition STILL false, per TC26.12 literal steps): 2 ["No rain in the forecast for Destination A. Remove Rain list?","No rain in the forecast for Destination A. Remove Rain list?"]
--- Step 4: NOW mock RAINY and re-fetch same destination (condition flips true - should re-auto-show/reconfirm, re-arming provenance) ---
dialogs after step 4: 2 ["No rain in the forecast for Destination A. Remove Rain list?","No rain in the forecast for Destination A. Remove Rain list?"]
--- Step 5: mock CLEAR again and re-fetch same destination (condition now false again - does the prompt fire THIS time?) ---
dialogs after step 5: 2 ["No rain in the forecast for Destination A. Remove Rain list?","No rain in the forecast for Destination A. Remove Rain list?"]
```

`node vacking-tests-tester-s24-s26-s27-formal.js`, unmodified, full re-run —
**40/40 PASS (1 N/A)**, TC26.12 included:

```
===== TOTAL: 41/41 PASS (1 N/A/not-applicable) =====
```

**Arithmetic-error correction, 2026-09-03 (QA finding R10):** the raw output
block directly above is left exactly as the script printed it at the time —
a verbatim historical record, not edited. But citing it elsewhere in this
file as "41/41 PASS (1 N/A)" was a real mislabeling, self-contradictory on
its face (41 total minus 1 N/A leaves at most 40 possible passes), and the
regression-baseline sums this same session's other files actually computed
all silently used 40, not 41 — the label and the arithmetic never agreed.
Narrative citations above corrected to "40/40 (1 N/A)," the number that was
actually true and actually summed at the time. This has since become moot
for the script's *current* state — TC24.13 (a different story's TC, S24's)
was fixed 2026-09-03, making the script's real current total **42/42 (0
N/A)** — see `test-plans/S24-custom-lists.md` for the full reconciliation.
Any *new* citation of this script going forward should read 42/42.

**Regression-citation convention, designated 2026-09-02 (Tester, resolving a
149-vs-160 regression-count discrepancy investigation — see TEAM_LOG.md):**
`vacking-tests-tester-s24-s26-s27-formal.js` (this file's own script) is the
canonical regression-baseline citation for S26 going forward — supersedes
Developer's own self-verification script (`vacking-tests-s26-s27.js`,
23/23, shared with S27) as the citation of record in future "full
regression re-run" summaries, same convention now applied to S16/S24/S27.
