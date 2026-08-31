# Test Plan — S26: Visible confirmation for weather-engine changes

**STATUS: DRAFT — testability review only, pending developer sanity check +
implementation.** Sprint 12 (recommended, not yet locked). Requested with the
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

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC26.1-TC26.19 | Pending — not yet implemented | | | |

**Overall verdict:** Not yet executed — testability review only. No AC-level
ambiguities found requiring a product/design decision — this AC is
unusually well-specified for a story this structurally involved, mirroring
S18/S19's own clean reviews rather than S16/S17/S20/S23/S24's pattern of
finding a genuine gap each time. All five items the coordinator flagged are
covered with dedicated TCs (TC26.7/26.2/26.10/26.14 map directly to their
items 1/4/5, and TC26.8/26.6 together cover item 2). Three additional
implementation-sequencing questions found by my own cross-check against
S16's real mechanics (toast/confirm interleaving; manual-recheck clearing;
cross-destination independence) are each given a dedicated TC flagged as
pending confirmation, not escalated to QUESTIONS.md, since none require
PO/main arbitration — each has a clear, natural expected answer once traced
through the mechanics. One genuine, pre-implementation correctness catch
from Developer's own sanity check — TC26.19, the toast-spam bug on routine
re-fetches of an already-visible auto-shown list — is folded in as a
required TC, same category as every other real correctness catch this
project has made *before* implementation rather than after (S16's day/night
filter, S17's double-disclosure). No changes needed elsewhere in this file —
the `weatherListProvenance` merge is internals-only and every existing TC
was already written black-box.
through the mechanics, same tier as S24's registration-ordering items. The
one genuinely open point (the formatted-destination-string investigation) is
correctly routed to Developer already, per the AC's own text. No blockers to
starting developer sanity check.

## Commands run and output

(To be filled in at execution time — no build exists yet.)
